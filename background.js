// TabScan Background Service Worker — TabScan-ML-v3.0 + Continuous Looping Feedback Learner
import {
  DEFAULT_NVIDIA_MODEL,
  LINKED_NVIDIA_MODELS,
  DEFAULT_BACKEND_URL,
  DEFAULT_SETTINGS,
  MODEL_VERSION,
  getRegistrableDomain,
  isTrustedHost,
  normalizeUrlInput,
  parsePayload,
  analyzeScan,
  applyThreatHit,
  isKnownShortener,
  extractPattern,
  createEmptyOnlineModel,
  seedSeenTargetsFromHistory,
  updateOnlineModel,
  applyLoopingFeedback,
  applyUserFeedback,
  localSimpleSummary,
} from "./tabscan-core.js";

export {
  MODEL_VERSION,
  getRegistrableDomain,
  isTrustedHost,
  normalizeUrlInput,
  parsePayload,
  analyzeScan,
  extractPattern,
  createEmptyOnlineModel,
  updateOnlineModel,
  applyLoopingFeedback,
  applyUserFeedback,
  localSimpleSummary,
};

// Multi-tenant helper kept locally for SUBMIT_FEEDBACK host derivation
function isMultiTenantHost(hostname) {
  const mtHosts = [
    "github.io", "gitlab.io", "pages.dev", "workers.dev", "vercel.app",
    "netlify.app", "firebaseapp.com", "web.app", "azurewebsites.net",
    "herokuapp.com", "onrender.com", "railway.app", "fly.io", "supabase.co",
    "wordpress.com", "blogspot.com", "wixsite.com", "weebly.com", "notion.site",
    "canva.site", "sites.google.com", "forms.gle", "docs.google.com",
    "drive.google.com", "storage.googleapis.com", "s3.amazonaws.com",
    "ngrok-free.app", "ngrok.io", "trycloudflare.com", "loca.lt", "duckdns.org",
    "ddns.net", "no-ip.com", "glitch.me", "replit.app", "replit.dev",
    "000webhostapp.com", "webflow.io", "carrd.co", "ipfs.io", "pinata.cloud",
    "codepen.io", "codesandbox.io", "huggingface.co",
  ];
  const h = hostname.toLowerCase().replace(/\.$/, "");
  return mtHosts.some((mt) => h === mt || h.endsWith(`.${mt}`));
}

// =========================================================================
// Local Vault ZIP Builder & Simple Words Summarizer
// =========================================================================

const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[i] = c >>> 0;
}
function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(files) {
  const enc = new TextEncoder();
  const parts = [];
  const centrals = [];
  let offset = 0;
  const now = new Date();
  const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((now.getSeconds() >> 1) & 31);
  const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);

  for (const f of files) {
    const nameBytes = enc.encode(f.name);
    const data = typeof f.content === "string" ? enc.encode(f.content) : f.content;
    const sum = crc32(data);
    const local = new Uint8Array(30);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 2048, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, sum, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    parts.push(local, nameBytes, data);

    const central = new Uint8Array(46);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 2048, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, sum, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centrals.push(central, nameBytes);
    offset += local.length + nameBytes.length + data.length;
  }

  let centralSize = 0;
  for (const c of centrals) centralSize += c.length;
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const out = new Uint8Array(offset + centralSize + end.length);
  let pos = 0;
  for (const p of parts) { out.set(p, pos); pos += p.length; }
  for (const c of centrals) { out.set(c, pos); pos += c.length; }
  out.set(end, pos);
  return out;
}

function buildCsv(history) {
  const header = "timestamp,source,verdict,score,payload_type,target,repeat_scam_match_pct,user_feedback,source_page\n";
  const rows = history.map((item) =>
    [
      new Date(item.lastSeenAt).toISOString(),
      item.source,
      item.verdict,
      item.score,
      `"${item.payload.label.replace(/"/g, '""')}"`,
      `"${item.rawContent.replace(/"/g, '""')}"`,
      item.repeatScamMatch?.matched ? `${item.repeatScamMatch.similarity}%` : "",
      item.userFeedback || "",
      `"${(item.sourcePageUrl || "").replace(/"/g, '""')}"`,
    ].join(",")
  );
  return header + rows.join("\n");
}

function buildVaultZip({ history, patterns, storageStatus, mlModel }) {
  const exportedAt = new Date().toISOString();
  const manifest = {
    app: "TabScan",
    exportedAt,
    totalScans: history.length,
    safeScans: history.filter((i) => i.verdict === "safe").length,
    suspiciousScans: history.filter((i) => i.verdict === "caution").length,
    unsafeScans: history.filter((i) => i.verdict === "dangerous").length,
    scamPatternsLearned: patterns.length,
    mlLoopStats: {
      totalObserved: mlModel?.totalObserved || 0,
      safeObserved: mlModel?.safeObserved || 0,
      riskyObserved: mlModel?.riskyObserved || 0,
      feedbackUpdates: mlModel?.feedbackUpdates || 0,
      seenTargetsCount: Object.keys(mlModel?.seenTargets || {}).length,
    },
    storagePolicy: {
      primary: "Host computer local archive (ZIP + JSON)",
      fallback: "500 MB local extension IndexedDB vault (unlimitedStorage)",
      currentMode: storageStatus?.mode || "extension_fallback_500mb",
      usedBytes: storageStatus?.usedBytes || 0,
      fallbackLimitBytes: storageStatus?.fallbackLimitBytes || 500 * 1024 * 1024,
    },
  };
  const readme = `TabScan Local QR & Link Scan Vault
==================================
Exported: ${exportedAt}
Total Scans: ${manifest.totalScans} (Safe: ${manifest.safeScans}, Suspicious: ${manifest.suspiciousScans}, Unsafe: ${manifest.unsafeScans})
Learned Scam Feedback Patterns: ${manifest.scamPatternsLearned}
Continuous ML Loop Observations: ${manifest.mlLoopStats.totalObserved} (Safe: ${manifest.mlLoopStats.safeObserved}, Risky: ${manifest.mlLoopStats.riskyObserved}, Exact Targets Indexed: ${manifest.mlLoopStats.seenTargetsCount})

Included Files:
- scan-history.json            Complete local log of all scanned QR codes and links
- scam-feedback-patterns.json  Learned scam fingerprints from the TabScan looping feedback model
- ml-online-model.json         Adaptive online ML weights, seen target memory, and domain priors
- scan-summary.csv             Spreadsheet-ready CSV export
- vault-manifest.json          Storage health, fallback quota (500 MB), and export metadata

All data stays strictly local on your host computer (with an automatic 500 MB fallback inside the TabScan extension if host disk storage is unavailable).
`;
  return buildZip([
    { name: "README.txt", content: readme },
    { name: "vault-manifest.json", content: JSON.stringify(manifest, null, 2) },
    { name: "scan-history.json", content: JSON.stringify(history, null, 2) },
    { name: "scam-feedback-patterns.json", content: JSON.stringify(patterns, null, 2) },
    { name: "ml-online-model.json", content: JSON.stringify(mlModel || createEmptyOnlineModel(), null, 2) },
    { name: "scan-summary.csv", content: buildCsv(history) },
  ]);
}

const NVIDIA_ENDPOINT = "https://integrate.api.nvidia.com/v1/chat/completions";

let localConfigPromise = null;
async function loadLocalConfig() {
  if (!localConfigPromise) {
    localConfigPromise = (async () => {
      try {
        if (typeof chrome !== "undefined" && chrome.runtime?.getURL) {
          const r = await fetch(chrome.runtime.getURL("config.local.json"), { cache: "no-store" });
          if (r.ok) {
            const j = await r.json();
            return j && typeof j === "object" ? j : {};
          }
        }
      } catch {
        // Optional gitignored local key file
      }
      return {};
    })();
  }
  return localConfigPromise;
}

function normalizeNvidiaModel(rawModel) {
  const m = (rawModel || "").trim();
  return LINKED_NVIDIA_MODELS.has(m) ? m : DEFAULT_NVIDIA_MODEL;
}

async function callTabScanAiPrompt({
  systemPrompt,
  userPrompt,
  apiKey,
  model,
  backendUrl,
  timeoutMs = 10000,
  temperature = 0.2,
  maxTokens = 140,
  fallback,
}) {
  const resolvedModel = normalizeNvidiaModel(model);
  const trimmedKey = (apiKey || "").trim();
  const baseBackend = (backendUrl || DEFAULT_BACKEND_URL || "").replace(/\/+$/, "");

  if (trimmedKey) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(NVIDIA_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${trimmedKey}` },
        body: JSON.stringify({
          model: resolvedModel,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          temperature,
          max_tokens: maxTokens,
          chat_template_kwargs: { enable_thinking: false },
        }),
        signal: ctrl.signal,
      });
      if (res.ok) {
        const msg = (await res.json())?.choices?.[0]?.message || {};
        const text = (msg.content || msg.reasoning_content || "").replace(/\s+/g, " ").trim();
        if (text) return { summary: text, provider: "nvidia_ai", model: resolvedModel };
      } else if (!baseBackend) {
        const errText = await res.text().catch(() => `HTTP ${res.status}`);
        return { summary: fallback, provider: "local_simple", error: `NVIDIA API returned ${res.status}: ${errText.slice(0, 120)}` };
      }
    } catch (err) {
      if (!baseBackend) {
        return { summary: fallback, provider: "local_simple", error: err instanceof Error ? err.message : String(err) };
      }
    } finally {
      clearTimeout(timer);
    }
  }

  if (baseBackend) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(`${baseBackend}/api/explain`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: userPrompt,
          model: resolvedModel,
          ...(trimmedKey ? { apiKey: trimmedKey } : {}),
        }),
        signal: ctrl.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.summary) {
        return { summary: String(data.summary).replace(/\s+/g, " ").trim(), provider: "nvidia_ai", model: data.model || resolvedModel };
      }
      return { summary: fallback, provider: "local_simple", error: data.error || `Backend returned ${res.status}` };
    } catch (err) {
      return { summary: fallback, provider: "local_simple", error: err instanceof Error ? err.message : String(err) };
    } finally {
      clearTimeout(timer);
    }
  }

  return { summary: fallback, provider: "local_simple" };
}

async function summarizeScan(analysis, opts) {
  const fallback = localSimpleSummary(analysis);
  const verdictWord = analysis.verdict === "dangerous" ? "UNSAFE" : analysis.verdict === "caution" ? "SUSPICIOUS" : "SAFE";
  const topReasons = analysis.reasons.slice(0, 3).map((r) => `${r.title}: ${r.detail}`).join(" | ");
  const prompt = [
    `Source: ${analysis.source === "qr" ? "QR Code" : "Web Link"}`,
    `Verdict: ${verdictWord} (Trust Score: ${analysis.score}/100${analysis.mlAssessment ? `, ML Risk: ${analysis.mlAssessment.scamProbability}%` : ""})`,
    `Payload Type: ${analysis.payload.label}`,
    `Content: ${analysis.rawContent.slice(0, 320)}`,
    analysis.resolvedUrl && analysis.resolvedUrl !== analysis.payload.url ? `Redirects To: ${analysis.resolvedUrl.slice(0, 220)}` : "",
    analysis.repeatScamMatch?.matched ? `Past Scam Match: ${analysis.repeatScamMatch.explanation}` : "",
    `Detected Findings: ${topReasons}`,
    "",
    "Write 1 to 2 very simple, friendly sentences explaining what this QR code or link contains and whether it is safe, suspicious, or unsafe. Use everyday words a non-technical person understands immediately. No markdown bullets.",
  ]
    .filter(Boolean)
    .join("\n");

  return callTabScanAiPrompt({
    systemPrompt:
      "You are TabScan, a helpful security assistant. Summarize QR codes and links in super simple, plain English (max 45 words) so anyone instantly understands what it opens and whether it is safe, suspicious, or unsafe.",
    userPrompt: prompt,
    apiKey: opts.apiKey,
    model: opts.model,
    backendUrl: opts.backendUrl,
    timeoutMs: opts.timeoutMs ?? 9000,
    temperature: 0.2,
    maxTokens: 140,
    fallback,
  });
}

async function summarizeAllHistory(history, opts) {
  const safeCount = history.filter((i) => i.verdict === "safe").length;
  const cautionCount = history.filter((i) => i.verdict === "caution").length;
  const dangerCount = history.filter((i) => i.verdict === "dangerous").length;
  const qrCount = history.filter((i) => i.source === "qr").length;
  const linkCount = history.length - qrCount;
  const fallback =
    history.length === 0
      ? "No QR codes or links have been scanned yet."
      : `You have scanned ${history.length} items (${qrCount} QR codes and ${linkCount} links): ${safeCount} safe, ${cautionCount} suspicious, and ${dangerCount} unsafe.${
          dangerCount > 0
            ? ` Watch out for unsafe items like "${history.find((i) => i.verdict === "dangerous")?.displayTarget.slice(0, 60)}".`
            : " Everything looks clean so far!"
        }`;

  if (history.length === 0) return { summary: fallback, provider: "local_simple" };

  const lines = history.slice(0, 25).map((item, idx) => {
    const v = item.verdict === "dangerous" ? "UNSAFE" : item.verdict === "caution" ? "SUSPICIOUS" : "SAFE";
    return `${idx + 1}. [${item.source.toUpperCase()} | ${v} | ${item.score}/100] ${item.payload.label}: ${item.displayTarget.slice(0, 90)} (${item.reasons[0]?.title || "clean"})`;
  });

  return callTabScanAiPrompt({
    systemPrompt:
      "You are TabScan. Summarize a user's recent scanned QR codes and links in 3 short, super simple everyday sentences. Clearly state how many are safe vs risky and highlight any scam or payment traps to avoid.",
    userPrompt: `Totals: ${history.length} total (${safeCount} safe, ${cautionCount} suspicious, ${dangerCount} unsafe).\nRecent scans:\n${lines.join("\n")}\n\nSummarize all of these in very simple words:`,
    apiKey: opts.apiKey,
    model: opts.model,
    backendUrl: opts.backendUrl,
    timeoutMs: opts.timeoutMs ?? 12000,
    temperature: 0.25,
    maxTokens: 180,
    fallback,
  });
}

// =========================================================================
// Storage, Legacy Migration & Background Handlers
// =========================================================================

const KEY_HISTORY = "tabscan_history_v1";
const KEY_PATTERNS = "tabscan_patterns_v1";
const KEY_SETTINGS = "tabscan_settings_v1";
const KEY_VAULT_META = "tabscan_vault_meta_v1";
const KEY_ML_MODEL = "tabscan_ml_model_v1";
const KEY_MIGRATED = "tabscan_migrated_v1";

const LEGACY_HISTORY = "scamlens_history_v1";
const LEGACY_PATTERNS = "scamlens_patterns_v1";
const LEGACY_SETTINGS = "scamlens_settings_v1";
const LEGACY_VAULT_META = "scamlens_vault_meta_v1";

const DB_NAME = "TabScanLocalVaultDB";
const DB_VERSION = 1;
const STORE_NAME = "vault";
const STORAGE_LOCAL_CAP = 600;
const HOST_MIN_BYTES = 50 * 1024 * 1024;
const FALLBACK_LIMIT_BYTES = 524288000;

let writeQueue = Promise.resolve();
function enqueueWrite(fn) {
  const p = writeQueue.then(fn, fn);
  writeQueue = p.then(() => {}, () => {});
  return p;
}

function byteSize(obj) {
  try {
    return new TextEncoder().encode(JSON.stringify(obj)).byteLength;
  } catch {
    return 0;
  }
}

const dbCache = new Map();
function openVaultDb(name = DB_NAME) {
  if (typeof indexedDB === "undefined") return Promise.resolve(null);
  if (dbCache.has(name)) return dbCache.get(name);
  const p = new Promise((resolve) => {
    try {
      const req = indexedDB.open(name, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      req.onsuccess = () => {
        const db = req.result;
        db.onclose = () => dbCache.delete(name);
        resolve(db);
      };
      req.onerror = () => {
        dbCache.delete(name);
        resolve(null);
      };
    } catch {
      dbCache.delete(name);
      resolve(null);
    }
  });
  dbCache.set(name, p);
  return p;
}

async function idbGet(key, dbName = DB_NAME) {
  const db = await openVaultDb(dbName);
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbSet(key, val) {
  const db = await openVaultDb(DB_NAME);
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(val, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

let migrationPromise = null;
async function ensureMigrated() {
  if (typeof chrome === "undefined" || !chrome.storage?.local) return;
  if (!migrationPromise) {
    migrationPromise = (async () => {
      const flags = await chrome.storage.local.get([KEY_MIGRATED, KEY_HISTORY, LEGACY_HISTORY, LEGACY_PATTERNS, LEGACY_SETTINGS, LEGACY_VAULT_META]);
      if (flags[KEY_MIGRATED]) return;
      const toSet = { [KEY_MIGRATED]: true };
      if (!flags[KEY_HISTORY] && flags[LEGACY_HISTORY]) toSet[KEY_HISTORY] = flags[LEGACY_HISTORY];
      if (flags[LEGACY_PATTERNS]) toSet[KEY_PATTERNS] = flags[LEGACY_PATTERNS];
      if (flags[LEGACY_SETTINGS]) toSet[KEY_SETTINGS] = flags[LEGACY_SETTINGS];
      if (flags[LEGACY_VAULT_META]) toSet[KEY_VAULT_META] = flags[LEGACY_VAULT_META];
      const legacyIdbHist = await idbGet(LEGACY_HISTORY, "ScamLensLocalVaultDB");
      const legacyIdbPats = await idbGet(LEGACY_PATTERNS, "ScamLensLocalVaultDB");
      if (Array.isArray(legacyIdbHist) && !(await idbGet(KEY_HISTORY))) {
        await idbSet(KEY_HISTORY, legacyIdbHist);
      }
      if (Array.isArray(legacyIdbPats) && !(await idbGet(KEY_PATTERNS))) {
        await idbSet(KEY_PATTERNS, legacyIdbPats);
      }
      await chrome.storage.local.set(toSet).catch(() => {});
    })();
  }
  return migrationPromise;
}

function pruneHistoryToQuota(history, patterns) {
  const patBytes = byteSize(patterns);
  const maxHistBytes = Math.max(1024 * 1024, FALLBACK_LIMIT_BYTES - patBytes);
  let curBytes = byteSize(history);
  if (curBytes <= maxHistBytes) return history;
  const copy = [...history];
  for (let i = copy.length - 1; i >= 0 && curBytes > maxHistBytes; i--) {
    if (copy[i].verdict === "safe") {
      curBytes -= byteSize(copy[i]);
      copy.splice(i, 1);
    }
  }
  while (copy.length > 50 && curBytes > maxHistBytes) {
    const popped = copy.pop();
    if (popped) curBytes -= byteSize(popped);
  }
  return copy;
}

async function persistVault(history, patterns, mlModel = null) {
  const pruned = pruneHistoryToQuota(history, patterns);
  const tasks = [idbSet(KEY_HISTORY, pruned), idbSet(KEY_PATTERNS, patterns)];
  const localPayload = {
    [KEY_HISTORY]: pruned.slice(0, STORAGE_LOCAL_CAP),
    [KEY_PATTERNS]: patterns,
  };
  if (mlModel) {
    tasks.push(idbSet(KEY_ML_MODEL, mlModel));
    localPayload[KEY_ML_MODEL] = mlModel;
  }
  await Promise.all(tasks);
  await chrome.storage.local.set(localPayload).catch(() => {});
  return { history: pruned, patterns, mlModel };
}

async function loadHistory() {
  await ensureMigrated();
  const idbVal = await idbGet(KEY_HISTORY);
  if (Array.isArray(idbVal)) return idbVal;
  const stored = (await chrome.storage.local.get(KEY_HISTORY))[KEY_HISTORY];
  return Array.isArray(stored) ? stored : [];
}

async function loadPatterns() {
  await ensureMigrated();
  const idbVal = await idbGet(KEY_PATTERNS);
  if (Array.isArray(idbVal)) return idbVal;
  const stored = (await chrome.storage.local.get(KEY_PATTERNS))[KEY_PATTERNS];
  return Array.isArray(stored) ? stored : [];
}

async function loadMlModel() {
  await ensureMigrated();
  const idbVal = await idbGet(KEY_ML_MODEL);
  let model =
    idbVal && typeof idbVal === "object"
      ? { ...createEmptyOnlineModel(), ...idbVal }
      : null;
  if (!model) {
    const stored = (await chrome.storage.local.get(KEY_ML_MODEL))[KEY_ML_MODEL];
    model = stored && typeof stored === "object" ? { ...createEmptyOnlineModel(), ...stored } : createEmptyOnlineModel();
  }
  if (!model.seenTargets || Object.keys(model.seenTargets).length === 0) {
    const history = await loadHistory();
    if (history.length > 0) {
      model = seedSeenTargetsFromHistory(model, history);
    }
  }
  return model;
}

async function recordScan(analysis, patterns, mlModel) {
  return enqueueWrite(async () => {
    const history = await loadHistory();
    const curPatterns = patterns ?? (await loadPatterns());
    const curModel = mlModel ?? (await loadMlModel());
    const idx = history.findIndex((i) => i.id === analysis.id);
    const now = Date.now();
    let nextHistory;
    if (idx !== -1) {
      const prev = history[idx];
      nextHistory = [
        { ...analysis, scanCount: (prev.scanCount || 1) + 1, lastSeenAt: now },
        ...history.slice(0, idx),
        ...history.slice(idx + 1),
      ];
    } else {
      nextHistory = [{ ...analysis, scanCount: 1, lastSeenAt: now }, ...history];
    }
    return persistVault(nextHistory, curPatterns, curModel);
  });
}

async function patchScanSummaryInVault(scanId, summaryPatch) {
  return enqueueWrite(async () => {
    const history = await loadHistory();
    const idx = history.findIndex((i) => i.id === scanId);
    if (idx === -1) return null;
    const updatedItem = { ...history[idx], ...summaryPatch };
    const nextHistory = [...history];
    nextHistory[idx] = updatedItem;
    await persistVault(nextHistory);
    return updatedItem;
  });
}

async function enrichScanWithNvidiaAsync(analysis, settings, tabId) {
  try {
    const ai = await summarizeScan(analysis, {
      apiKey: settings.nvidiaApiKey,
      model: settings.nvidiaModel,
      backendUrl: settings.backendUrl,
      timeoutMs: 6500,
    });
    if (!ai || ai.provider !== "nvidia_ai") return;
    const patch = {
      simpleSummary: ai.summary,
      summaryProvider: ai.provider,
      summaryModel: ai.model,
    };
    const updatedItem = (await patchScanSummaryInVault(analysis.id, patch)) || { ...analysis, ...patch };
    chrome.runtime.sendMessage({ type: "SCAN_ENRICHED", payload: updatedItem }).catch(() => {});
    if (typeof tabId === "number") {
      chrome.tabs.sendMessage(tabId, { type: "SCAN_ENRICHED", payload: updatedItem }).catch(() => {});
    }
  } catch {
    // non-fatal background enrichment error
  }
}

async function updateScanAndModel(analysis, patterns, mlModel) {
  return enqueueWrite(async () => {
    const history = await loadHistory();
    const idx = history.findIndex((i) => i.id === analysis.id);
    const now = Date.now();
    let nextHistory;
    if (idx !== -1) {
      const prev = history[idx];
      nextHistory = [...history];
      nextHistory[idx] = { ...analysis, scanCount: prev.scanCount || 1, lastSeenAt: now };
    } else {
      nextHistory = [{ ...analysis, scanCount: 1, lastSeenAt: now }, ...history];
    }
    return persistVault(nextHistory, patterns, mlModel);
  });
}

async function deleteHistoryItem(id) {
  return enqueueWrite(async () => {
    const history = await loadHistory();
    const patterns = await loadPatterns();
    const next = history.filter((i) => i.id !== id);
    return (await persistVault(next, patterns)).history;
  });
}

async function clearHistoryOnly() {
  await enqueueWrite(async () => {
    const patterns = await loadPatterns();
    const model = await loadMlModel();
    await persistVault([], patterns, { ...model, seenTargets: {} });
  });
}

async function loadSettings() {
  await ensureMigrated();
  const [storedObj, localCfg] = await Promise.all([chrome.storage.local.get(KEY_SETTINGS), loadLocalConfig()]);
  const s = storedObj[KEY_SETTINGS];
  const merged = !s || typeof s !== "object" ? { ...DEFAULT_SETTINGS } : { ...DEFAULT_SETTINGS, ...s };
  merged.nvidiaModel = normalizeNvidiaModel(merged.nvidiaModel);
  if (!merged.nvidiaApiKey && typeof localCfg.nvidiaApiKey === "string") {
    merged.nvidiaApiKey = localCfg.nvidiaApiKey.trim();
  }
  if (!merged.backendUrl && typeof localCfg.backendUrl === "string") {
    merged.backendUrl = localCfg.backendUrl.trim();
  }
  return merged;
}

async function saveSettings(patch) {
  const next = { ...(await loadSettings()), ...patch };
  await chrome.storage.local.set({ [KEY_SETTINGS]: next });
  return next;
}

async function recordHostExport(fileName) {
  const meta = { lastHostExportAt: Date.now(), lastHostFileName: fileName };
  await chrome.storage.local.set({ [KEY_VAULT_META]: meta });
  return getStorageStatus();
}

async function getStorageStatus() {
  const [history, patterns, metaRes, mlModel] = await Promise.all([
    loadHistory(),
    loadPatterns(),
    chrome.storage.local.get(KEY_VAULT_META),
    loadMlModel(),
  ]);
  const meta = metaRes[KEY_VAULT_META] || {};
  const usedBytes = byteSize(history) + byteSize(patterns) + byteSize(mlModel);
  let hostQuotaBytes;
  let hostAvailableBytes;
  let hostStorageSufficient = true;
  try {
    if (typeof navigator !== "undefined" && navigator.storage?.estimate) {
      const est = await navigator.storage.estimate();
      if (typeof est.quota === "number") {
        hostQuotaBytes = est.quota;
        hostAvailableBytes = Math.max(0, est.quota - (est.usage || 0));
        hostStorageSufficient = hostAvailableBytes >= HOST_MIN_BYTES;
      }
    }
  } catch {
    hostStorageSufficient = false;
  }
  return {
    mode: meta.lastHostExportAt && hostStorageSufficient ? "host_synced" : "extension_fallback_500mb",
    usedBytes,
    fallbackLimitBytes: FALLBACK_LIMIT_BYTES,
    hostAvailableBytes,
    hostQuotaBytes,
    hostStorageSufficient,
    lastHostExportAt: meta.lastHostExportAt,
    lastHostFileName: meta.lastHostFileName,
    totalScans: history.length,
    scamPatternsLearned: patterns.filter((p) => p.feedbackState !== "false_positive").length,
    mlStats: {
      version: mlModel.version || MODEL_VERSION,
      totalObserved: mlModel.totalObserved || 0,
      safeObserved: mlModel.safeObserved || 0,
      riskyObserved: mlModel.riskyObserved || 0,
      feedbackUpdates: mlModel.feedbackUpdates || 0,
      lastLearnedAt: mlModel.lastLearnedAt || 0,
      domainPriorCount: Object.keys(mlModel.domainPriors || {}).length,
      seenTargetsCount: Object.keys(mlModel.seenTargets || {}).length,
    },
  };
}

const threatCache = new Map();
const tabBadgeState = new Map();

function bytesToBase64(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 32768) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
  }
  return btoa(bin);
}

async function downloadToHost(filename, mime, bytes) {
  if (!chrome.downloads?.download) return false;
  const dataUrl = `data:${mime};base64,${bytesToBase64(bytes)}`;
  return new Promise((resolve) => {
    chrome.downloads.download(
      { url: dataUrl, filename: `TabScan/${filename}`, conflictAction: "overwrite", saveAs: false },
      (dlId) => {
        if (chrome.runtime.lastError || dlId === undefined) {
          resolve(false);
          return;
        }
        resolve(true);
      }
    );
  });
}

async function unshortenUrl(rawUrl) {
  const runFetch = async (method) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3200);
    try {
      const res = await fetch(rawUrl, { method, redirect: "follow", signal: ctrl.signal, cache: "no-store" });
      if (res.url && res.url !== rawUrl) {
        return { finalUrl: res.url, chain: [rawUrl, res.url] };
      }
      if (method === "GET") {
        const ct = res.headers.get("content-type") || "";
        if (ct.includes("text/html")) {
          const text = (await res.text()).slice(0, 6000);
          const metaMatch = text.match(/<meta[^>]+http-equiv=["']?refresh["']?[^>]+content=["'][^"']*url=([^"'>\s]+)/i);
          const jsMatch = text.match(/(?:window\.)?location(?:\.href)?\s*=\s*["'](https?:\/\/[^"']+)["']/i);
          const target = metaMatch?.[1] || jsMatch?.[1];
          if (target && /^https?:\/\//i.test(target) && target !== rawUrl) {
            return { finalUrl: target, chain: [rawUrl, target] };
          }
        }
      }
      return {};
    } catch {
      return {};
    } finally {
      clearTimeout(timer);
    }
  };

  const headRes = await runFetch("HEAD");
  if (headRes.finalUrl) return headRes;
  return runFetch("GET");
}

let threatFeedFailStreak = 0;
let threatFeedBackoffUntil = 0;

async function checkThreatFeed(targetUrl) {
  const now = Date.now();
  if (now < threatFeedBackoffUntil) return null;
  const cached = threatCache.get(targetUrl);
  if (cached && cached.expiresAt > now) return cached.match;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 2000);
  try {
    const body = new URLSearchParams({ url: targetUrl }).toString();
    const res = await fetch("https://urlhaus-api.abuse.ch/v1/url/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: ctrl.signal,
    });
    if (!res.ok) {
      threatFeedFailStreak++;
      if (threatFeedFailStreak >= 3) threatFeedBackoffUntil = now + 20000;
      return null;
    }
    threatFeedFailStreak = 0;
    const json = await res.json();
    if (json.query_status === "ok" && json.threat) {
      const match = {
        provider: "URLhaus (abuse.ch)",
        threatType: json.threat,
        referenceUrl: json.urlhaus_reference,
      };
      threatCache.set(targetUrl, { match, expiresAt: now + 600000 });
      return match;
    }
    threatCache.set(targetUrl, { match: null, expiresAt: now + 600000 });
    return null;
  } catch {
    threatFeedFailStreak++;
    if (threatFeedFailStreak >= 3) threatFeedBackoffUntil = now + 20000;
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function updateTabBadge(tabId, verdict) {
  if (tabId === undefined) return;
  const cur = tabBadgeState.get(tabId) || { count: 0, worst: "safe" };
  const rank = { safe: 0, caution: 1, dangerous: 2 };
  const worst = rank[verdict] > rank[cur.worst] ? verdict : cur.worst;
  const count = cur.count + 1;
  tabBadgeState.set(tabId, { count, worst });
  const color = worst === "dangerous" ? "#E11D48" : worst === "caution" ? "#D97706" : "#059669";
  chrome.action.setBadgeBackgroundColor({ tabId, color }).catch(() => {});
  chrome.action.setBadgeText({ tabId, text: worst === "dangerous" ? "!" : String(Math.min(count, 99)) }).catch(() => {});
}

if (typeof chrome !== "undefined" && chrome.tabs) {
  chrome.tabs.onUpdated.addListener((tabId, info) => {
    if (info.status === "loading") {
      tabBadgeState.delete(tabId);
      chrome.action.setBadgeText({ tabId, text: "" }).catch(() => {});
    }
  });
  chrome.tabs.onRemoved.addListener((tabId) => {
    tabBadgeState.delete(tabId);
  });
}

async function fetchImageAsDataUrl(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rawCt = (res.headers.get("content-type") || "image/png").split(";")[0].trim().toLowerCase();
    const buf = await res.arrayBuffer();
    if (buf.byteLength > 4 * 1024 * 1024) throw new Error("Image exceeds 4MB limit");
    const bytes = new Uint8Array(buf);
    let mime = rawCt.startsWith("image/") ? rawCt : "";
    if (!mime && (rawCt === "application/octet-stream" || rawCt === "binary/octet-stream" || !rawCt)) {
      if (bytes[0] === 0x89 && bytes[1] === 0x50) mime = "image/png";
      else if (bytes[0] === 0xff && bytes[1] === 0xd8) mime = "image/jpeg";
      else if (bytes[0] === 0x47 && bytes[1] === 0x49) mime = "image/gif";
      else if (bytes[0] === 0x52 && bytes[1] === 0x49) mime = "image/webp";
    }
    if (!mime) throw new Error("Not an image response");
    return `data:${mime};base64,${bytesToBase64(bytes)}`;
  } finally {
    clearTimeout(timer);
  }
}

async function handleMessage(msg, sender) {
  switch (msg.type) {
    case "ANALYZE_AND_RECORD": {
      const [settings, initialModel, initialPatterns] = await Promise.all([
        loadSettings(),
        loadMlModel(),
        loadPatterns(),
      ]);
      const { source, rawContent, anchorText, sourcePageUrl, sourcePageTitle } = msg.payload;
      let resolvedUrl;
      let redirectChain;

      let analysis = analyzeScan(
        {
          source,
          rawContent,
          anchorText,
          sourcePageUrl,
          sourcePageTitle,
          allowlistDomains: settings.allowlistDomains,
        },
        initialModel
      );

      const candidateUrl = analysis.payload.url;
      if (candidateUrl && settings.unshortenLinks && (isKnownShortener(candidateUrl) || (source === "qr" && !analysis.mlAssessment?.trustedDomainMatch))) {
        const exp = await unshortenUrl(candidateUrl);
        if (exp.finalUrl) {
          resolvedUrl = exp.finalUrl;
          redirectChain = exp.chain;
          analysis = analyzeScan(
            {
              source,
              rawContent,
              anchorText,
              resolvedUrl,
              redirectChain,
              sourcePageUrl,
              sourcePageTitle,
              allowlistDomains: settings.allowlistDomains,
            },
            initialModel
          );
        }
      }

      const finalUrl = resolvedUrl || candidateUrl;
      if (
        finalUrl &&
        settings.liveThreatFeed &&
        /^https?:\/\//i.test(finalUrl) &&
        (source === "qr" || !analysis.mlAssessment?.trustedDomainMatch)
      ) {
        const hit = await checkThreatFeed(finalUrl);
        if (hit) analysis = applyThreatHit(analysis, hit, settings.allowlistDomains, initialModel);
      }

      let updatedPatterns = initialPatterns;
      let updatedModel = initialModel;
      if (settings.enableFeedbackLoop) {
        const loopRes = applyLoopingFeedback(analysis, initialPatterns, settings.allowlistDomains, initialModel);
        analysis = loopRes.analysis;
        updatedPatterns = loopRes.updatedPatterns;
        updatedModel = loopRes.updatedModel;
      }

      analysis = {
        ...analysis,
        simpleSummary: localSimpleSummary(analysis),
        summaryProvider: "local_simple",
      };

      const saved = await recordScan(analysis, updatedPatterns, updatedModel);
      updateTabBadge(sender.tab?.id, analysis.verdict);

      // Enrich summary with NVIDIA AI in the background so scanning, payee extraction,
      // and Exact Repeat detection inside the popup never wait on network LLM latency.
      if (
        settings.enableNvidiaSummary &&
        (Boolean(settings.nvidiaApiKey?.trim()) || Boolean(settings.backendUrl?.trim())) &&
        (source === "qr" || analysis.verdict !== "safe" || analysis.repeatScamMatch?.matched)
      ) {
        void enrichScanWithNvidiaAsync(analysis, settings, sender?.tab?.id);
      }

      if (settings.autoHostBackupOnRisk && analysis.verdict === "dangerous") {
        const status = await getStorageStatus();
        if (status.hostStorageSufficient) {
          const zipBytes = buildVaultZip({
            history: saved.history,
            patterns: saved.patterns,
            storageStatus: status,
            mlModel: updatedModel,
          });
          const fname = "tabscan-local-vault-latest.zip";
          if (await downloadToHost(fname, "application/zip", zipBytes)) {
            await recordHostExport(fname);
          }
        }
      }

      return { ok: true, analysis };
    }

    case "BATCH_OBSERVE_LINKS": {
      const items = Array.isArray(msg.payload?.items) ? msg.payload.items.slice(0, 60) : [];
      if (items.length === 0) return { ok: true, learned: 0, alerts: [] };
      const [settings, initialModel, initialPatterns] = await Promise.all([
        loadSettings(),
        loadMlModel(),
        loadPatterns(),
      ]);
      let model = initialModel;
      let patterns = initialPatterns;
      const alerts = [];
      for (const item of items) {
        let a = analyzeScan(
          {
            source: "link",
            rawContent: item.rawContent,
            anchorText: item.anchorText,
            sourcePageUrl: item.sourcePageUrl,
            sourcePageTitle: item.sourcePageTitle,
            allowlistDomains: settings.allowlistDomains,
          },
          model
        );
        if (settings.enableFeedbackLoop) {
          const loopRes = applyLoopingFeedback(a, patterns, settings.allowlistDomains, model);
          a = loopRes.analysis;
          patterns = loopRes.updatedPatterns;
          model = loopRes.updatedModel;
        }
        if (a.verdict !== "safe" || a.repeatScamMatch?.matched) {
          a = { ...a, simpleSummary: localSimpleSummary(a), summaryProvider: "local_simple" };
          await recordScan(a, patterns, model);
          alerts.push(a);
        }
      }
      if (alerts.length === 0) {
        await enqueueWrite(async () => {
          const history = await loadHistory();
          await persistVault(history, patterns, model);
        });
      }
      return { ok: true, learned: items.length, alerts };
    }

    case "SUBMIT_FEEDBACK": {
      const [patterns, mlModel] = await Promise.all([loadPatterns(), loadMlModel()]);
      const { updatedAnalysis, updatedPatterns, updatedModel } = applyUserFeedback(
        msg.payload.analysis,
        msg.payload.label,
        patterns,
        mlModel
      );

      if (msg.payload.label === "false_positive") {
        const u = msg.payload.analysis.resolvedUrl || msg.payload.analysis.payload.url;
        if (u && /^https?:\/\//i.test(u)) {
          try {
            const host = new URL(u).hostname.toLowerCase();
            const domainToTrust = isMultiTenantHost(host) ? host : getRegistrableDomain(host);
            const settings = await loadSettings();
            if (domainToTrust && !settings.allowlistDomains.includes(domainToTrust)) {
              await saveSettings({ allowlistDomains: [...settings.allowlistDomains, domainToTrust] });
            }
          } catch {
            // ignore
          }
        }
      }

      const saved = await updateScanAndModel(updatedAnalysis, updatedPatterns, updatedModel);
      return {
        ok: true,
        analysis: updatedAnalysis,
        history: saved.history,
        patterns: saved.patterns,
        mlModel: updatedModel,
      };
    }

    case "OPEN_TAB": {
      const raw = (msg.payload?.url || "").trim();
      const target = normalizeUrlInput(raw) || raw;
      if (!/^https?:\/\//i.test(target)) {
        return { ok: false, error: "Only HTTP/HTTPS web links can be opened in a browser tab." };
      }
      await chrome.tabs.create({ url: target, active: true });
      return { ok: true, url: target };
    }

    case "FETCH_IMAGE_DATA_URL":
      return { ok: true, dataUrl: await fetchImageAsDataUrl(msg.payload.url) };

    case "GET_HISTORY":
      return { ok: true, history: await loadHistory() };

    case "GET_FEEDBACK_PATTERNS":
      return { ok: true, patterns: await loadPatterns() };

    case "GET_STORAGE_STATUS":
      return { ok: true, storageStatus: await getStorageStatus() };

    case "RECORD_HOST_EXPORT":
      return { ok: true, storageStatus: await recordHostExport(msg.payload.fileName) };

    case "DOWNLOAD_VAULT_ZIP": {
      const [history, patterns, status, mlModel] = await Promise.all([
        loadHistory(),
        loadPatterns(),
        getStorageStatus(),
        loadMlModel(),
      ]);
      const zipBytes = buildVaultZip({ history, patterns, storageStatus: status, mlModel });
      const fileName = `tabscan-local-vault-${new Date().toISOString().slice(0, 10)}.zip`;
      if (!(await downloadToHost(fileName, "application/zip", zipBytes))) {
        return {
          ok: false,
          error: "Host disk download failed — your data remains safely stored in TabScan's 500 MB local extension fallback vault.",
        };
      }
      const nextStatus = await recordHostExport(fileName);
      return { ok: true, fileName, storageStatus: nextStatus };
    }

    case "DOWNLOAD_HISTORY_JSON": {
      const [history, patterns, mlModel] = await Promise.all([loadHistory(), loadPatterns(), loadMlModel()]);
      const jsonText = JSON.stringify(
        { app: "TabScan", exportedAt: new Date().toISOString(), history, scamPatterns: patterns, mlModel },
        null,
        2
      );
      const fileName = `tabscan-scan-data-${new Date().toISOString().slice(0, 10)}.json`;
      if (!(await downloadToHost(fileName, "application/json", new TextEncoder().encode(jsonText)))) {
        return {
          ok: false,
          error: "Host disk download failed — data remains protected in the 500 MB extension fallback vault.",
        };
      }
      const nextStatus = await recordHostExport(fileName);
      return { ok: true, fileName, storageStatus: nextStatus };
    }

    case "DELETE_HISTORY_ITEM":
      return { ok: true, history: await deleteHistoryItem(msg.payload.id) };

    case "CLEAR_HISTORY":
      await clearHistoryOnly();
      return { ok: true, history: [] };

    case "GET_SETTINGS":
      return { ok: true, settings: await loadSettings() };

    case "UPDATE_SETTINGS":
      return { ok: true, settings: await saveSettings(msg.payload) };

    case "SUMMARIZE_SCAN": {
      const settings = await loadSettings();
      const res = await summarizeScan(msg.payload.analysis, {
        apiKey: settings.nvidiaApiKey,
        model: settings.nvidiaModel,
        backendUrl: settings.backendUrl,
      });
      const updated = {
        ...msg.payload.analysis,
        simpleSummary: res.summary,
        summaryProvider: res.provider,
        summaryModel: res.model,
      };
      const [patterns, mlModel] = await Promise.all([loadPatterns(), loadMlModel()]);
      await updateScanAndModel(updated, patterns, mlModel);
      return { ok: true, summary: res.summary, provider: res.provider, model: res.model, warning: res.error };
    }

    case "SUMMARIZE_ALL_HISTORY": {
      const [history, settings] = await Promise.all([loadHistory(), loadSettings()]);
      const res = await summarizeAllHistory(history, {
        apiKey: settings.nvidiaApiKey,
        model: settings.nvidiaModel,
        backendUrl: settings.backendUrl,
      });
      return { ok: true, summary: res.summary, provider: res.provider, model: res.model, warning: res.error };
    }

    case "TEST_NVIDIA_API": {
      const settings = await loadSettings();
      const sample = analyzeScan({ source: "qr", rawContent: "https://github.com/chromium/chromium" });
      const res = await summarizeScan(sample, {
        apiKey: (msg.payload?.apiKey || settings.nvidiaApiKey || "").trim(),
        model: msg.payload?.model || settings.nvidiaModel,
        backendUrl: settings.backendUrl,
        timeoutMs: 9000,
      });
      return res.provider !== "nvidia_ai"
        ? { ok: false, error: res.error || "Could not reach NVIDIA NIM API with that key." }
        : { ok: true, summary: res.summary, provider: res.provider, model: res.model };
    }

    default:
      return { ok: false, error: "Unsupported message type" };
  }
}

if (typeof chrome !== "undefined" && chrome.runtime?.onMessage) {
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    handleMessage(msg, sender)
      .then(sendResponse)
      .catch((err) => {
        sendResponse({ ok: false, error: err instanceof Error ? err.message : String(err) });
      });
    return true;
  });
}
