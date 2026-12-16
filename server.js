const http = require("http");
const fs = require("fs");
const path = require("path");
const { explainPrompt, getHealthPayload, parseJsonBody, sendJson, setCorsHeaders } = require("./lib/nvidia-explain");
const dnsQueryHandler = require("./api/dns-query");
const dnsProfileHandler = require("./api/dns-profile");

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
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".mobileconfig": "application/x-apple-aspen-config; charset=utf-8",
};

async function handleExplain(req, res) {
  let body;
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    sendJson(res, 400, { ok: false, error: err instanceof Error ? err.message : "Invalid JSON body" });
    return;
  }
  const result = await explainPrompt(body);
  sendJson(res, result.status, result.payload);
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
  if (req.method === "OPTIONS" && pathOnly.startsWith("/api/")) {
    setCorsHeaders(res);
    res.writeHead(204);
    res.end();
    return;
  }

  if (pathOnly === "/dns-query" || pathOnly.startsWith("/dns-query/") || pathOnly === "/api/dns-query") {
    dnsQueryHandler(req, res);
    return;
  }

  if (pathOnly === "/tabscan-dns.mobileconfig" || pathOnly === "/api/dns-profile") {
    dnsProfileHandler(req, res);
    return;
  }

  if (req.method === "GET" && pathOnly === "/api/health") {
    sendJson(res, 200, getHealthPayload());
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
