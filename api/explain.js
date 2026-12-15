const { explainPrompt, parseJsonBody, sendJson, setCorsHeaders } = require("../lib/nvidia-explain");

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    setCorsHeaders(res);
    res.writeHead(204);
    res.end();
    return;
  }
  if (req.method !== "POST") {
    sendJson(res, 405, { ok: false, error: "Method Not Allowed" });
    return;
  }

  let body;
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    sendJson(res, 400, { ok: false, error: err instanceof Error ? err.message : "Invalid JSON body" });
    return;
  }

  const result = await explainPrompt(body);
  sendJson(res, result.status, result.payload);
};
