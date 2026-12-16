const URLHAUS_HOST_ENDPOINT = "https://urlhaus-api.abuse.ch/v1/host/";
const UPSTREAM_DOH_ENDPOINTS = [
  "https://cloudflare-dns.com/dns-query",
  "https://dns.google/dns-query",
];
const UPSTREAM_JSON_ENDPOINTS = [
  "https://cloudflare-dns.com/dns-query",
  "https://dns.google/resolve",
];

const HIGH_ABUSE_TLDS = new Set([
  "top", "xyz", "click", "loan", "work", "gq", "tk", "ml", "cf", "ga",
  "zip", "mov", "country", "kim", "men", "stream", "icu", "buzz", "cam", "monster", "rest",
]);

const BRAND_TARGETS = [
  { brand: "paypal", official: ["paypal.com", "paypalobjects.com"] },
  { brand: "google", official: ["google.com", "googleapis.com", "gstatic.com", "youtube.com", "android.com"] },
  { brand: "microsoft", official: ["microsoft.com", "live.com", "outlook.com", "office.com", "windows.com", "azure.com"] },
  { brand: "apple", official: ["apple.com", "icloud.com", "mzstatic.com", "cdn-apple.com"] },
  { brand: "amazon", official: ["amazon.com", "amazon.in", "aws.amazon.com", "amazonaws.com"] },
  { brand: "paytm", official: ["paytm.com", "paytmbank.com", "paytmmall.com"] },
  { brand: "phonepe", official: ["phonepe.com"] },
  { brand: "gpay", official: ["pay.google.com", "google.com"] },
  { brand: "sbi", official: ["onlinesbi.sbi", "sbi.co.in", "sbilife.co.in"] },
  { brand: "hdfc", official: ["hdfcbank.com", "hdfc.com"] },
  { brand: "icici", official: ["icicibank.com"] },
  { brand: "axisbank", official: ["axisbank.com"] },
  { brand: "npci", official: ["npci.org.in"] },
  { brand: "netflix", official: ["netflix.com", "nflxso.net"] },
  { brand: "instagram", official: ["instagram.com", "cdninstagram.com"] },
  { brand: "whatsapp", official: ["whatsapp.com", "whatsapp.net"] },
  { brand: "facebook", official: ["facebook.com", "fb.com", "fbcdn.net"] },
  { brand: "binance", official: ["binance.com", "bnbstatic.com"] },
  { brand: "coinbase", official: ["coinbase.com"] },
  { brand: "metamask", official: ["metamask.io"] },
  { brand: "github", official: ["github.com", "githubusercontent.com", "githubassets.com"] },
];

const SAFE_APEX_DOMAINS = new Set([
  "google.com", "googleapis.com", "gstatic.com", "googlevideo.com", "googleusercontent.com",
  "youtube.com", "youtu.be", "ytimg.com", "android.com",
  "apple.com", "icloud.com", "mzstatic.com", "cdn-apple.com", "aaplimg.com",
  "microsoft.com", "msn.com", "live.com", "outlook.com", "office.com", "windows.com", "windowsupdate.com", "bing.com",
  "amazon.com", "amazon.in", "amazonaws.com", "media-amazon.com",
  "cloudflare.com", "cloudflare-dns.com", "dns.google", "quad9.net",
  "github.com", "githubusercontent.com", "githubassets.com",
  "vercel.app", "vercel.com", "nvidia.com",
  "paytm.com", "paytmbank.com", "phonepe.com", "npci.org.in", "hdfcbank.com", "icicibank.com", "axisbank.com", "sbi.co.in",
  "whatsapp.com", "whatsapp.net", "meta.com", "facebook.com", "fbcdn.net", "instagram.com", "cdninstagram.com",
  "openai.com", "chatgpt.com", "anthropic.com", "wikipedia.org", "wikimedia.org", "mozilla.org", "firefox.com",
]);

const MULTI_TENANT_SUFFIXES = [
  "github.io", "pages.dev", "workers.dev", "onrender.com", "netlify.app",
  "ngrok-free.app", "ngrok.io", "trycloudflare.com", "000webhostapp.com", "weebly.com",
];

const LURE_REGEX = /(login|signin|sign-in|verify|verification|kyc|update|billing|refund|wallet|otp|passcode|password|secure|unlock|suspended|reward|prize|winner|claim|airdrop|support|helpdesk|banking)/gi;
const CRITICAL_PHISH_REGEX = /(phish|phishing|credential-harvest|wallet-drain|seed-phrase|drainer|stealer|scam-check|fakelogin)/i;

const DNS_QTYPE_MAP = {
  A: 1,
  NS: 2,
  CNAME: 5,
  SOA: 6,
  PTR: 12,
  MX: 15,
  TXT: 16,
  AAAA: 28,
  SRV: 33,
  SVCB: 64,
  HTTPS: 65,
  ANY: 255,
};

const urlhausCache = new Map();
let urlhausFailStreak = 0;
let urlhausBackoffUntil = 0;

function normalizeHostname(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/\.+$/, "");
}

function getRegistrableDomain(hostname) {
  const parts = normalizeHostname(hostname).split(".").filter(Boolean);
  if (parts.length <= 2) return parts.join(".");
  const sldTwoPart = new Set(["co", "com", "org", "net", "gov", "ac", "edu", "in"]);
  if (parts.length >= 3 && parts[parts.length - 1].length === 2 && sldTwoPart.has(parts[parts.length - 2])) {
    return parts.slice(-3).join(".");
  }
  return parts.slice(-2).join(".");
}

function isLocalOrIpHost(hostname) {
  if (!hostname || !hostname.includes(".")) return true;
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname) || hostname.includes(":")) return true;
  return (
    hostname === "localhost" ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".internal") ||
    hostname.endsWith(".arpa") ||
    hostname.endsWith(".lan") ||
    hostname.endsWith(".home")
  );
}

function deLeet(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/0/g, "o")
    .replace(/1/g, "l")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/5/g, "s")
    .replace(/7/g, "t")
    .replace(/vv/g, "w")
    .replace(/rn/g, "m");
}

function shannonEntropy(str) {
  if (!str) return 0;
  const counts = {};
  for (const ch of str) counts[ch] = (counts[ch] || 0) + 1;
  let ent = 0;
  for (const c of Object.values(counts)) {
    const p = c / str.length;
    ent -= p * Math.log2(p);
  }
  return ent;
}

function isOfficialDomain(hostname, officialList) {
  return officialList.some((off) => hostname === off || hostname.endsWith(`.${off}`));
}

async function checkUrlhausHost(hostname) {
  if (isLocalOrIpHost(hostname)) return null;
  const apex = getRegistrableDomain(hostname);
  if (SAFE_APEX_DOMAINS.has(apex) && hostname !== "github.io") return null;
  if (MULTI_TENANT_SUFFIXES.includes(hostname)) return null;

  const now = Date.now();
  if (now < urlhausBackoffUntil) return null;

  const cached = urlhausCache.get(hostname);
  if (cached && cached.expiresAt > now) return cached.match;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 850);
  try {
    const res = await fetch(URLHAUS_HOST_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ host: hostname }).toString(),
      signal: ctrl.signal,
    });
    if (!res.ok) {
      urlhausFailStreak++;
      if (urlhausFailStreak >= 3) urlhausBackoffUntil = now + 20000;
      return null;
    }
    urlhausFailStreak = 0;
    const json = await res.json();
    const isHit =
      json?.query_status === "ok" &&
      ((Array.isArray(json.urls) && json.urls.length > 0) || Boolean(json.blacklists?.spamhaus_dbl) || Boolean(json.url_count > 0));
    const match = isHit
      ? {
          provider: "URLhaus (abuse.ch)",
          threatType: json.urls?.[0]?.threat || "malware_host",
          urlCount: json.url_count || json.urls?.length || 1,
        }
      : null;
    urlhausCache.set(hostname, { match, expiresAt: now + 900000 });
    return match;
  } catch {
    urlhausFailStreak++;
    if (urlhausFailStreak >= 3) urlhausBackoffUntil = now + 20000;
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function evaluateDomainLocally(rawHostname, mode = "standard") {
  const hostname = normalizeHostname(rawHostname);
  if (!hostname || isLocalOrIpHost(hostname)) {
    return {
      hostname,
      mode,
      verdict: "safe",
      blocked: false,
      score: 100,
      riskProbability: 2,
      headline: "Local or Infrastructure Query",
      reasons: [],
      trusted: true,
    };
  }

  const apex = getRegistrableDomain(hostname);
  if (SAFE_APEX_DOMAINS.has(apex)) {
    return {
      hostname,
      mode,
      verdict: "safe",
      blocked: false,
      score: 99,
      riskProbability: 2,
      headline: "Trusted Verified Domain",
      reasons: [],
      trusted: true,
    };
  }

  const labels = hostname.split(".").filter(Boolean);
  const tld = labels[labels.length - 1] || "";
  const isHighAbuseTld = HIGH_ABUSE_TLDS.has(tld);
  const isMultiTenantSub = MULTI_TENANT_SUFFIXES.some((sfx) => hostname.endsWith(`.${sfx}`));

  const reasons = [];
  let penalty = 0;
  let logit = -2.25;

  if (CRITICAL_PHISH_REGEX.test(hostname)) {
    reasons.push({
      code: "EXPLICIT_PHISHING_HOST",
      severity: "critical",
      title: "Explicit phishing/malicious domain indicator",
      detail: `Hostname "${hostname}" contains high-risk phishing or drainer wording.`,
    });
    penalty += 75;
    logit += 4.2;
  }

  const hasPunycode = labels.some((l) => l.startsWith("xn--"));
  if (hasPunycode) {
    reasons.push({
      code: "HOMOGRAPH_IDN",
      severity: isHighAbuseTld ? "critical" : "high",
      title: "Internationalized (Punycode) domain encoding",
      detail: `Uses "xn--" IDN encoding which attackers sometimes abuse for lookalike domains.`,
    });
    penalty += isHighAbuseTld ? 62 : 28;
    logit += isHighAbuseTld ? 3.2 : 1.6;
  }

  const deLeetedHost = deLeet(hostname);
  for (const target of BRAND_TARGETS) {
    if (isOfficialDomain(hostname, target.official)) continue;
    const brandRe = new RegExp(`(^|[^a-z])${target.brand}([^a-z]|$)`, "i");
    const fuzzyMatch = brandRe.test(deLeetedHost) || hostname.includes(target.brand);
    if (fuzzyMatch) {
      const lureMatches = Array.from(new Set((hostname.match(LURE_REGEX) || []).map((m) => m.toLowerCase())));
      const hasSubstitution = !hostname.includes(target.brand) && brandRe.test(deLeetedHost);
      if (hasSubstitution || lureMatches.length > 0 || isHighAbuseTld || isMultiTenantSub) {
        reasons.push({
          code: "BRAND_IMPERSONATION",
          severity: "critical",
          title: `Possible ${target.brand} brand lookalike domain`,
          detail: `References "${target.brand}" outside official domains${lureMatches.length ? ` alongside lure terms (${lureMatches.join(", ")})` : ""}.`,
        });
        penalty += 68;
        logit += 3.8;
        break;
      }
    }
  }

  const lureMatches = Array.from(new Set((hostname.match(LURE_REGEX) || []).map((m) => m.toLowerCase())));
  if (lureMatches.length > 0 && (isHighAbuseTld || isMultiTenantSub || lureMatches.length >= 2)) {
    const multiRisk = isHighAbuseTld && lureMatches.length >= 2;
    reasons.push({
      code: isHighAbuseTld ? "HIGH_ABUSE_TLD_LURE" : "LURE_DOMAIN_STACK",
      severity: multiRisk || (isHighAbuseTld && lureMatches.some((w) => /^(kyc|otp|login|signin|verify|wallet|refund|banking)$/.test(w))) ? "critical" : "high",
      title: "High-risk credential/payment lure hostname",
      detail: `Combines sensitive terms (${lureMatches.join(", ")}) on ${isHighAbuseTld ? `high-abuse .${tld} TLD` : isMultiTenantSub ? "shared third-party hosting" : "an unverified host"}.`,
    });
    penalty += multiRisk ? 64 : isHighAbuseTld ? 54 : 38;
    logit += multiRisk ? 3.4 : 2.3;
  } else if (isHighAbuseTld) {
    logit += 1.1;
    penalty += 28;
    reasons.push({
      code: "HIGH_ABUSE_TLD",
      severity: "medium",
      title: `Elevated-risk .${tld} top-level domain`,
      detail: `Frequently abused for disposable scam infrastructure.`,
    });
  }

  const primaryLabel = (labels[0] || "").replace(/[^a-z0-9]/g, "");
  if (primaryLabel.length >= 16 && shannonEntropy(primaryLabel) >= 3.8 && /\d/.test(primaryLabel) && isHighAbuseTld) {
    reasons.push({
      code: "HIGH_ENTROPY_DGA",
      severity: "high",
      title: "Algorithmic high-entropy subdomain",
      detail: "Resembles auto-generated disposable phishing infrastructure.",
    });
    penalty += 34;
    logit += 1.9;
  }

  const prob = 1 / (1 + Math.exp(-logit));
  const riskProbability = Math.max(2, Math.min(99, Math.round(prob * 100)));
  const score = Math.max(1, Math.min(100, Math.round(Math.min(100 - riskProbability, 100 - penalty))));
  const hasCritical = reasons.some((r) => r.severity === "critical");
  const verdict = hasCritical || score < 50 ? "dangerous" : score < 76 ? "caution" : "safe";
  const isStrict = mode === "strict";
  const blocked = verdict === "dangerous" || (isStrict && verdict === "caution");

  return {
    hostname,
    mode: isStrict ? "strict" : "standard",
    verdict,
    blocked,
    score,
    riskProbability,
    headline:
      verdict === "dangerous"
        ? "Blocked: Dangerous Phishing / Scam Domain"
        : verdict === "caution"
        ? isStrict
          ? "Blocked (Strict Mode): Suspicious Domain"
          : "Suspicious Domain Pattern"
        : "Domain Passed TabScan DNS Checks",
    reasons,
    trusted: false,
  };
}

async function evaluateDomainWithFeed(hostname, mode = "standard") {
  const local = evaluateDomainLocally(hostname, mode);
  if (local.blocked || local.trusted) {
    return local;
  }
  const urlhaus = await checkUrlhausHost(local.hostname);
  if (urlhaus) {
    return {
      ...local,
      verdict: "dangerous",
      blocked: true,
      score: 4,
      riskProbability: 99,
      headline: `Blocked by TabScan + ${urlhaus.provider}`,
      reasons: [
        {
          code: "THREAT_FEED_HIT",
          severity: "critical",
          title: `Confirmed malware/phishing host in ${urlhaus.provider}`,
          detail: `Reported ${urlhaus.threatType} host (${urlhaus.urlCount} active records).`,
        },
        ...local.reasons,
      ],
    };
  }
  return local;
}

function decodeQName(buf, startOffset) {
  const labels = [];
  let off = startOffset;
  let endOffset = -1;
  let jumps = 0;
  const visited = new Set();

  while (off < buf.length) {
    if (visited.has(off) || jumps > 20 || labels.length > 128) {
      throw new Error("Invalid DNS name pointer loop");
    }
    visited.add(off);
    const len = buf[off];
    if (len === 0) {
      if (endOffset === -1) endOffset = off + 1;
      break;
    }
    if ((len & 0xc0) === 0xc0) {
      if (off + 1 >= buf.length) throw new Error("Truncated DNS compression pointer");
      if (endOffset === -1) endOffset = off + 2;
      const ptr = ((len & 0x3f) << 8) | buf[off + 1];
      if (ptr >= buf.length) throw new Error("Out-of-bounds DNS compression pointer");
      off = ptr;
      jumps++;
      continue;
    }
    if ((len & 0xc0) !== 0) {
      throw new Error("Unsupported DNS label type");
    }
    off += 1;
    if (off + len > buf.length) throw new Error("Truncated DNS label");
    labels.push(buf.subarray(off, off + len).toString("ascii"));
    off += len;
  }

  if (endOffset === -1) throw new Error("Unterminated DNS QNAME");
  return { qname: normalizeHostname(labels.join(".")), endOffset };
}

function parseDnsWireQuery(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) {
    throw new Error("DNS message too short");
  }
  const id = buf.readUInt16BE(0);
  const flags = buf.readUInt16BE(2);
  const qdcount = buf.readUInt16BE(4);
  if (qdcount < 1) {
    throw new Error("DNS query missing question");
  }

  const { qname, endOffset } = decodeQName(buf, 12);
  if (endOffset + 4 > buf.length) {
    throw new Error("Truncated DNS question section");
  }
  const qtype = buf.readUInt16BE(endOffset);
  const qclass = buf.readUInt16BE(endOffset + 2);
  const questionEndOffset = endOffset + 4;

  return {
    id,
    flags,
    rd: Boolean(flags & 0x0100),
    qdcount,
    qname,
    qtype,
    qclass,
    questionEndOffset,
  };
}

function buildBlockedWireResponse(queryBuf, parsed) {
  const questionSlice = queryBuf.subarray(12, parsed.questionEndOffset);
  const rdBit = parsed.rd ? 0x0100 : 0x0000;
  // QR=1 (0x8000) | RD | RA=1 (0x0080) | RCODE=0 (NOERROR)
  const respFlags = 0x8080 | rdBit;

  const isA = parsed.qtype === 1;
  const isAAAA = parsed.qtype === 28;
  const hasAnswer = (isA || isAAAA) && parsed.qclass === 1;
  const ancount = hasAnswer ? 1 : 0;

  const header = Buffer.alloc(12);
  header.writeUInt16BE(parsed.id, 0);
  header.writeUInt16BE(respFlags, 2);
  header.writeUInt16BE(1, 4); // QDCOUNT = 1
  header.writeUInt16BE(ancount, 6); // ANCOUNT
  header.writeUInt16BE(0, 8); // NSCOUNT
  header.writeUInt16BE(0, 10); // ARCOUNT

  if (!hasAnswer) {
    return Buffer.concat([header, questionSlice]);
  }

  const rdataLen = isA ? 4 : 16;
  const answer = Buffer.alloc(12 + rdataLen);
  answer.writeUInt16BE(0xc00c, 0); // Name pointer to QNAME at offset 12
  answer.writeUInt16BE(parsed.qtype, 2);
  answer.writeUInt16BE(1, 4); // CLASS IN
  answer.writeUInt32BE(60, 6); // TTL 60s
  answer.writeUInt16BE(rdataLen, 10);
  // Zero bytes in answer.subarray(12) represent 0.0.0.0 (A) or :: (AAAA).

  return Buffer.concat([header, questionSlice, answer]);
}

async function forwardWireQuery(queryBuf) {
  for (const endpoint of UPSTREAM_DOH_ENDPOINTS) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    try {
      const upstream = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/dns-message",
          Accept: "application/dns-message",
        },
        body: queryBuf,
        signal: ctrl.signal,
      });
      if (upstream.ok) {
        const arr = await upstream.arrayBuffer();
        return { ok: true, buffer: Buffer.from(arr), upstream: endpoint };
      }
    } catch {
      // try fallback resolver
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error("Upstream DoH resolvers unreachable");
}

async function forwardJsonQuery(name, typeStr = "A") {
  const safeType = String(typeStr || "A").toUpperCase().replace(/[^A-Z0-9]/g, "") || "A";
  for (const base of UPSTREAM_JSON_ENDPOINTS) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    try {
      const url = `${base}?name=${encodeURIComponent(name)}&type=${encodeURIComponent(safeType)}`;
      const upstream = await fetch(url, {
        headers: { Accept: "application/dns-json" },
        signal: ctrl.signal,
      });
      if (upstream.ok) {
        return await upstream.json();
      }
    } catch {
      // try fallback
    } finally {
      clearTimeout(timer);
    }
  }
  return { Status: 2, Question: [{ name, type: DNS_QTYPE_MAP[safeType] || 1 }], Answer: [] };
}

function buildBlockedJsonResponse(name, typeStr, evalResult) {
  const upperType = String(typeStr || "A").toUpperCase();
  const qtype = DNS_QTYPE_MAP[upperType] || 1;
  const answer =
    qtype === 1
      ? [{ name: `${evalResult.hostname}.`, type: 1, TTL: 60, data: "0.0.0.0" }]
      : qtype === 28
      ? [{ name: `${evalResult.hostname}.`, type: 28, TTL: 60, data: "::" }]
      : [];

  return {
    Status: 0,
    TC: false,
    RD: true,
    RA: true,
    AD: false,
    CD: false,
    Question: [{ name: `${evalResult.hostname}.`, type: qtype }],
    Answer: answer,
    Comment: `Blocked by TabScan Safe DNS (${evalResult.headline})`,
    TabScan: evalResult,
  };
}

module.exports = {
  DNS_QTYPE_MAP,
  buildBlockedJsonResponse,
  buildBlockedWireResponse,
  evaluateDomainLocally,
  evaluateDomainWithFeed,
  forwardJsonQuery,
  forwardWireQuery,
  getRegistrableDomain,
  normalizeHostname,
  parseDnsWireQuery,
};
