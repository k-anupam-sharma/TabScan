const {
  buildBlockedJsonResponse,
  buildBlockedWireResponse,
  evaluateDomainLocally,
  evaluateDomainWithFeed,
  forwardJsonQuery,
  forwardWireQuery,
  normalizeHostname,
  parseDnsWireQuery,
} = require("../lib/tabscan-dns");

function setDohHeaders(res, extra = {}) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
  for (const [k, v] of Object.entries(extra)) {
    res.setHeader(k, v);
  }
}

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  setDohHeaders(res, {
    "Content-Type": "application/dns-json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders,
  });
  res.writeHead(status);
  res.end(body);
}

function sendWire(res, status, buf, extraHeaders = {}) {
  setDohHeaders(res, {
    "Content-Type": "application/dns-message",
    "Content-Length": String(buf.length),
    "Cache-Control": "no-store",
    ...extraHeaders,
  });
  res.writeHead(status);
  res.end(buf);
}

function readRawBody(req, limitBytes = 16384) {
  if (Buffer.isBuffer(req.body)) return Promise.resolve(req.body);
  if (req.body instanceof Uint8Array) return Promise.resolve(Buffer.from(req.body));
  if (typeof req.body === "string") return Promise.resolve(Buffer.from(req.body, "binary"));

  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > limitBytes) {
        reject(new Error("DNS query payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function decodeBase64Url(str) {
  const b64 = String(str || "").replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
  return Buffer.from(b64 + pad, "base64");
}

function getRequestMode(req, urlObj) {
  const qMode = (urlObj.searchParams.get("mode") || "").toLowerCase();
  if (qMode === "strict") return "strict";
  if (/\/strict\/?$/i.test(urlObj.pathname)) return "strict";
  return "standard";
}

async function handleWireQuery(wireBuf, mode, res) {
  let parsed;
  try {
    parsed = parseDnsWireQuery(wireBuf);
  } catch (err) {
    sendJson(res, 400, { ok: false, error: err instanceof Error ? err.message : "Malformed DNS wire query" });
    return;
  }

  const localEval = evaluateDomainLocally(parsed.qname, mode);
  if (localEval.blocked) {
    const sinkhole = buildBlockedWireResponse(wireBuf, parsed);
    sendWire(res, 200, sinkhole, {
      "X-TabScan-DNS": `blocked; mode=${mode}; score=${localEval.score}; risk=${localEval.riskProbability}`,
    });
    return;
  }

  try {
    const [feedEval, upstream] = await Promise.all([
      evaluateDomainWithFeed(parsed.qname, mode),
      forwardWireQuery(wireBuf),
    ]);
    if (feedEval.blocked) {
      const sinkhole = buildBlockedWireResponse(wireBuf, parsed);
      sendWire(res, 200, sinkhole, {
        "X-TabScan-DNS": `blocked; mode=${mode}; feed=urlhaus; score=${feedEval.score}`,
      });
      return;
    }
    sendWire(res, 200, upstream.buffer, {
      "X-TabScan-DNS": `pass; mode=${mode}; verdict=${feedEval.verdict}; score=${feedEval.score}`,
    });
  } catch (err) {
    sendJson(res, 502, { ok: false, error: err instanceof Error ? err.message : "DNS upstream error" });
  }
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    setDohHeaders(res);
    res.writeHead(204);
    res.end();
    return;
  }

  const host = req.headers?.host || "tabscan-psi.vercel.app";
  const urlObj = new URL(req.url || "/dns-query", `https://${host}`);
  const mode = getRequestMode(req, urlObj);

  if (req.method === "POST") {
    let wireBuf;
    try {
      wireBuf = await readRawBody(req);
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err instanceof Error ? err.message : "Failed reading request" });
      return;
    }
    if (!wireBuf.length) {
      sendJson(res, 400, { ok: false, error: "Empty DNS wire message" });
      return;
    }
    await handleWireQuery(wireBuf, mode, res);
    return;
  }

  if (req.method === "GET") {
    const dnsParam = urlObj.searchParams.get("dns");
    if (dnsParam) {
      const wireBuf = decodeBase64Url(dnsParam);
      await handleWireQuery(wireBuf, mode, res);
      return;
    }

    const name = normalizeHostname(urlObj.searchParams.get("name"));
    const typeStr = (urlObj.searchParams.get("type") || "A").toUpperCase();
    if (name) {
      const evalResult = await evaluateDomainWithFeed(name, mode);
      if (evalResult.blocked) {
        sendJson(res, 200, buildBlockedJsonResponse(name, typeStr, evalResult), {
          "X-TabScan-DNS": `blocked; mode=${mode}; score=${evalResult.score}`,
        });
        return;
      }
      const upstream = await forwardJsonQuery(name, typeStr);
      sendJson(
        res,
        200,
        { ...upstream, TabScan: evalResult },
        { "X-TabScan-DNS": `pass; mode=${mode}; verdict=${evalResult.verdict}; score=${evalResult.score}` }
      );
      return;
    }

    // Helpful endpoint descriptor when visited in a browser without parameters
    sendJson(res, 200, {
      ok: true,
      service: "TabScan Safe DNS-over-HTTPS (RFC 8484)",
      endpoint: `https://${host}/dns-query`,
      strictEndpoint: `https://${host}/dns-query/strict`,
      iosProfileUrl: `https://${host}/tabscan-dns.mobileconfig`,
      modes: {
        standard: "Blocks dangerous phishing, brand-lookalike, homograph & URLhaus malware domains",
        strict: "Blocks dangerous AND elevated-risk suspicious domains",
      },
      usage: "Paste https://" + host + "/dns-query into Secure DNS settings or install the iOS .mobileconfig profile.",
    });
    return;
  }

  sendJson(res, 405, { ok: false, error: "Method Not Allowed" });
};
