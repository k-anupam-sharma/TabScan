const http = require("http");
const fs = require("fs");
const path = require("path");

function loadDotEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadDotEnv();

const PORT = Number(process.env.PORT || 4173);
const DOCS_DIR = path.join(__dirname, "docs");
const NVIDIA_ENDPOINT = "https://integrate.api.nvidia.com/v1/chat/completions";
const DEFAULT_MODEL = process.env.NVIDIA_MODEL || "nvidia/nemotron-3.5-lightning-30b-a3b";

const LINKED_MODELS = new Set([
  "nvidia/nemotron-3.5-lightning-30b-a3b",
  "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
  "qwen/qwen4-35b-a3b",
]);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".zip": "application/zip",
  ".txt": "text/plain; charset=utf-8",
};

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function readJsonBody(req, limitBytes = 32768) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limitBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

async function handleExplain(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    sendJson(res, 400, { ok: false, error: err.message });
    return;
  }

  const apiKey = (typeof body.apiKey === "string" && body.apiKey.trim()) || process.env.NVIDIA_API_KEY || "";
  if (!apiKey) {
    sendJson(res, 503, { ok: false, error: "NVIDIA_API_KEY is not configured." });
    return;
  }

  const requestedModel = typeof body.model === "string" ? body.model.trim() : "";
  const model = LINKED_MODELS.has(requestedModel) ? requestedModel : DEFAULT_MODEL;
  const prompt = typeof body.prompt === "string" ? body.prompt.trim().slice(0, 2000) : "";
  if (!prompt) {
    sendJson(res, 400, { ok: false, error: "Missing scan summary prompt." });
    return;
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 14000);

  try {
    const upstream = await fetch(NVIDIA_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "You are TabScan, a friendly security helper. Explain what this QR code or link does and whether it is safe, suspicious, or unsafe in 1 to 2 short, plain everyday sentences (max 45 words). No markdown bullets.",
          },
          { role: "user", content: prompt },
        ],
        temperature: 0.2,
        max_tokens: 140,
        chat_template_kwargs: { enable_thinking: false },
      }),
      signal: ctrl.signal,
    });

    if (!upstream.ok) {
      const errText = await upstream.text().catch(() => "");
      sendJson(res, upstream.status, {
        ok: false,
        error: `NVIDIA API returned ${upstream.status}${errText ? `: ${errText.slice(0, 140)}` : ""}`,
      });
      return;
    }

    const data = await upstream.json();
    const msg = data?.choices?.[0]?.message || {};
    const text = (msg.content || msg.reasoning_content || "").replace(/\s+/g, " ").trim();
    if (!text) {
      sendJson(res, 502, { ok: false, error: "NVIDIA API returned an empty response." });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      summary: text,
      model,
      provider: "nvidia_ai",
    });
  } catch (err) {
    sendJson(res, 502, {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    });
  } finally {
    clearTimeout(timer);
  }
}

function serveStatic(req, res) {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const cleanRel = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  let fullPath = path.resolve(DOCS_DIR, cleanRel);

  const isInsideDocs = fullPath === DOCS_DIR || fullPath.startsWith(DOCS_DIR + path.sep);
  if (!isInsideDocs) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }

  if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
    const trimmed = cleanRel.replace(/\/+$/, "");
    const htmlCandidate = trimmed ? path.resolve(DOCS_DIR, `${trimmed}.html`) : "";
    if (
      htmlCandidate &&
      htmlCandidate.startsWith(DOCS_DIR + path.sep) &&
      fs.existsSync(htmlCandidate) &&
      fs.statSync(htmlCandidate).isFile()
    ) {
      fullPath = htmlCandidate;
    } else {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
  }

  const ext = path.extname(fullPath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  fs.createReadStream(fullPath).pipe(res);
}

const server = http.createServer((req, res) => {
  const pathOnly = (req.url || "/").split("?")[0];
  if (req.method === "GET" && pathOnly === "/api/health") {
    sendJson(res, 200, {
      ok: true,
      nvidiaConfigured: Boolean(process.env.NVIDIA_API_KEY),
      defaultModel: DEFAULT_MODEL,
      models: Array.from(LINKED_MODELS),
    });
    return;
  }

  if (req.method === "POST" && pathOnly === "/api/explain") {
    handleExplain(req, res);
    return;
  }

  if (req.method === "GET" || req.method === "HEAD") {
    serveStatic(req, res);
    return;
  }

  res.writeHead(405);
  res.end("Method Not Allowed");
});

server.listen(PORT, () => {
  console.log(`TabScan website server listening at http://localhost:${PORT} (NVIDIA key configured: ${Boolean(process.env.NVIDIA_API_KEY)})`);
});
