const NVIDIA_ENDPOINT = "https://integrate.api.nvidia.com/v1/chat/completions";
const DEFAULT_MODEL = process.env.NVIDIA_MODEL || "nvidia/nemotron-3.5-lightning-30b-a3b";

const LINKED_MODELS = new Set([
  "nvidia/nemotron-3.5-lightning-30b-a3b",
  "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
  "qwen/qwen4-35b-a3b",
]);

function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  setCorsHeaders(res);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function parseJsonBody(req, limitBytes = 32768) {
  if (req.body && typeof req.body === "object") {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === "string") {
    try {
      return Promise.resolve(JSON.parse(req.body || "{}"));
    } catch {
      return Promise.reject(new Error("Invalid JSON body"));
    }
  }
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

function getHealthPayload() {
  return {
    ok: true,
    nvidiaConfigured: Boolean(process.env.NVIDIA_API_KEY),
    defaultModel: DEFAULT_MODEL,
    models: Array.from(LINKED_MODELS),
  };
}

async function explainPrompt(body) {
  const resolvedKey =
    (typeof body?.apiKey === "string" && body.apiKey.trim()) || process.env.NVIDIA_API_KEY || "";
  if (!resolvedKey) {
    return { status: 503, payload: { ok: false, error: "NVIDIA_API_KEY is not configured." } };
  }

  const requestedModel = typeof body?.model === "string" ? body.model.trim() : "";
  const model = LINKED_MODELS.has(requestedModel) ? requestedModel : DEFAULT_MODEL;
  const prompt = typeof body?.prompt === "string" ? body.prompt.trim().slice(0, 2000) : "";
  if (!prompt) {
    return { status: 400, payload: { ok: false, error: "Missing scan summary prompt." } };
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 14000);

  try {
    const upstream = await fetch(NVIDIA_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resolvedKey}`,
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
      return {
        status: upstream.status,
        payload: {
          ok: false,
          error: `NVIDIA API returned ${upstream.status}${errText ? `: ${errText.slice(0, 140)}` : ""}`,
        },
      };
    }

    const data = await upstream.json();
    const msg = data?.choices?.[0]?.message || {};
    const text = (msg.content || msg.reasoning_content || "").replace(/\s+/g, " ").trim();
    if (!text) {
      return { status: 502, payload: { ok: false, error: "NVIDIA API returned an empty response." } };
    }

    return {
      status: 200,
      payload: {
        ok: true,
        summary: text,
        model,
        provider: "nvidia_ai",
      },
    };
  } catch (err) {
    return {
      status: 502,
      payload: {
        ok: false,
        error: err instanceof Error ? err.message : String(err),
      },
    };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = {
  DEFAULT_MODEL,
  LINKED_MODELS,
  NVIDIA_ENDPOINT,
  setCorsHeaders,
  sendJson,
  parseJsonBody,
  getHealthPayload,
  explainPrompt,
};
