const { getHealthPayload, sendJson, setCorsHeaders } = require("../lib/nvidia-explain");

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    setCorsHeaders(res);
    res.writeHead(204);
    res.end();
    return;
  }
  if (req.method !== "GET" && req.method !== "HEAD") {
    sendJson(res, 405, { ok: false, error: "Method Not Allowed" });
    return;
  }
  sendJson(res, 200, getHealthPayload());
};
