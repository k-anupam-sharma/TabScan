import {
  MODEL_VERSION,
  NVIDIA_MODELS,
  analyzeScan,
  applyLoopingFeedback,
  applyUserFeedback,
  buildVaultZip,
  createEmptyOnlineModel,
  localSimpleSummary,
  summarizeScan,
} from "./engine.js";
import { decodeQrRgba, qrToCanvas } from "./qr-libs.js";

const STORAGE_KEY = "tabscan_web_demo_v1";

const PRESETS = {
  "chatgpt-qr": {
    mode: "qr",
    payload: "https://devansh1723.github.io/my-phishing-site/",
    anchor: "",
  },
  "paypal-spoof": {
    mode: "link",
    payload: "https://paypa1-account-verify.top/login?session=expire",
    anchor: "PayPal Billing Security",
  },
  "upi-scam": {
    mode: "qr",
    payload: "upi://pay?pa=refund-support@ybl&pn=Instant%20Cashback&am=4999&cu=INR&tn=Claim%20Prize",
    anchor: "",
  },
  "wifi-open": {
    mode: "qr",
    payload: "WIFI:T:nopass;S:Airport_Free_WiFi;;",
    anchor: "",
  },
  shortener: {
    mode: "link",
    payload: "https://bit.ly/3xVerifyAccountNow",
    anchor: "Urgent Account Verification",
  },
  "safe-google": {
    mode: "link",
    payload: "https://www.google.com/",
    anchor: "Google Search",
  },
};

const BROWSER_URLS = {
  chrome: "chrome://extensions",
  edge: "edge://extensions",
  brave: "brave://extensions",
  arc: "arc://extensions",
};

const state = {
  onlineModel: createEmptyOnlineModel(),
  patterns: [],
  allowlistDomains: [],
  history: [],
  sandboxMode: "qr",
  currentAnalysis: null,
  hudMode: "unsafe",
  hudDismissed: false,
  camStream: null,
  camTimer: null,
  camDetector: null,
  camLastRaw: "",
  camLastScanAt: 0,
  camRecent: [],
  currentCamAnalysis: null,
  repVerdictFilter: "all",
  repSourceFilter: "all",
  repTab: "history",
  repSearch: "",
  settings: {
    autoScan: true,
    quietSafe: true,
    loopMl: true,
  },
};

function $(id) {
  return document.getElementById(id);
}

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function verdictLabel(verdict) {
  if (verdict === "dangerous") return "UNSAFE";
  if (verdict === "caution") return "SUSPICIOUS";
  return "SAFE";
}

function isHttpOpenable(url) {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function getOpenableTarget(analysis) {
  if (!analysis) return "";
  const candidate = analysis.resolvedUrl || analysis.payload?.url || analysis.displayTarget || analysis.rawContent;
  return isHttpOpenable(candidate) ? candidate : "";
}

function openScanInNewTab(analysis, statusEl = null) {
  const url = getOpenableTarget(analysis);
  if (!url) {
    if (statusEl) {
      statusEl.textContent = "This payload is not an http(s) web URL (e.g. Wi-Fi or payment URI), so browser tab launch is skipped.";
    }
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

function saveDemoState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        onlineModel: state.onlineModel,
        patterns: state.patterns.slice(0, 60),
        allowlistDomains: state.allowlistDomains.slice(0, 40),
        history: state.history.slice(0, 30),
        settings: state.settings,
      }),
    );
  } catch {
    // Ignore storage quota errors in private browsing.
  }
}

function seedInitialData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.onlineModel && Array.isArray(parsed?.history) && parsed.history.length > 0) {
        state.onlineModel = parsed.onlineModel;
        state.patterns = Array.isArray(parsed.patterns) ? parsed.patterns : [];
        state.allowlistDomains = Array.isArray(parsed.allowlistDomains) ? parsed.allowlistDomains : [];
        state.history = parsed.history;
        if (parsed.settings) state.settings = { ...state.settings, ...parsed.settings };
        return;
      }
    }
  } catch {
    // Fall back to fresh seeded records.
  }

  const seeds = [
    { source: "qr", rawContent: "https://devansh1723.github.io/my-phishing-site/", anchorText: "" },
    { source: "link", rawContent: "https://paypa1-account-verify.top/login", anchorText: "PayPal Billing" },
    { source: "qr", rawContent: "WIFI:T:nopass;S:Airport_Free_WiFi;;", anchorText: "" },
    { source: "link", rawContent: "https://www.google.com/", anchorText: "Google Search" },
  ];

  for (const item of seeds) {
    const base = analyzeScan(
      { ...item, allowlistDomains: state.allowlistDomains },
      state.onlineModel,
    );
    const looped = applyLoopingFeedback(
      base,
      state.patterns,
      state.allowlistDomains,
      state.onlineModel,
    );
    state.patterns = looped.updatedPatterns;
    state.onlineModel = looped.updatedModel;
    state.history.push({ ...looped.analysis, lastSeenAt: Date.now() });
  }
  saveDemoState();
}

function recordScan(input) {
  const base = analyzeScan(
    {
      ...input,
      allowlistDomains: state.allowlistDomains,
    },
    state.onlineModel,
  );
  let finalAnalysis = base;
  if (state.settings.loopMl) {
    const looped = applyLoopingFeedback(
      base,
      state.patterns,
      state.allowlistDomains,
      state.onlineModel,
    );
    finalAnalysis = looped.analysis;
    state.patterns = looped.updatedPatterns;
    state.onlineModel = looped.updatedModel;
  }

  const stamped = { ...finalAnalysis, lastSeenAt: Date.now() };
  const dedupIdx = state.history.findIndex(
    (entry) => entry.rawContent === stamped.rawContent && entry.source === stamped.source,
  );
  if (dedupIdx >= 0) {
    state.history.splice(dedupIdx, 1);
  }
  state.history.unshift(stamped);
  if (state.history.length > 40) state.history.length = 40;
  saveDemoState();
  renderReplica();
  return stamped;
}

/* ============================================================================
   PARALLAX ENGINE, SCROLL PROGRESS, STICKY PIPELINE & 3D TILT CARDS
============================================================================ */
function initMotionsAndParallax() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progressEl = $("scroll-progress");
  const parallaxSelector =
    "[data-parallax-y], [data-parallax-x], [data-parallax-rotate], [data-parallax-scale], [data-parallax-scrub]";
  const parallaxEls = Array.from(document.querySelectorAll(parallaxSelector));
  const marqueeWrap = document.querySelector(".marquee-wrap");
  const pipelineFill = $("pipeline-progress-fill");
  const revealEls = Array.from(document.querySelectorAll(".reveal-section"));
  const pipelinePills = Array.from(document.querySelectorAll(".pipeline-pill[data-step]"));
  const stepCards = Array.from(document.querySelectorAll("[data-step-card]"));

  if ("IntersectionObserver" in window && !reduced) {
    const revObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    revealEls.forEach((el) => revObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  let ticking = false;
  const updateScrollEffects = () => {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / docHeight));
    if (progressEl) {
      progressEl.style.setProperty("--scroll-progress", ratio.toFixed(4));
    }

    if (!reduced) {
      const vh = window.innerHeight || 800;
      if (marqueeWrap) {
        marqueeWrap.style.setProperty("--marquee-shift", `${(scrollY * 0.12).toFixed(1)}px`);
      }

      for (const el of parallaxEls) {
        const py = Number.parseFloat(el.dataset.parallaxY || "0");
        const px = Number.parseFloat(el.dataset.parallaxX || "0");
        const prot = Number.parseFloat(el.dataset.parallaxRotate || "0");
        const pscaleAmt = Number.parseFloat(el.dataset.parallaxScale || "0");
        const scrub = el.dataset.parallaxScrub || "";

        if (el.closest(".aurora-bg")) {
          // Fixed ambient layers travel continuously with total document scroll
          const travel = Math.min(1200, scrollY);
          el.style.setProperty("--px", `${(travel * px * 0.45).toFixed(1)}px`);
          el.style.setProperty("--py", `${(travel * py * -0.35).toFixed(1)}px`);
          if (prot) {
            el.style.setProperty("--prot", `${(travel * prot * 0.25).toFixed(2)}deg`);
          }
          continue;
        }

        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const clamped = Math.max(-640, Math.min(640, centerOffset));
        const distRatio = Math.min(1, Math.abs(centerOffset) / (vh * 0.9));

        el.style.setProperty("--px", `${(clamped * px * 0.32).toFixed(1)}px`);
        el.style.setProperty("--py", `${(clamped * py * -0.32).toFixed(1)}px`);
        if (prot) {
          el.style.setProperty("--prot", `${(clamped * prot * 0.35).toFixed(2)}deg`);
        }

        if (scrub === "pitch") {
          const heroLeave = Math.min(1, Math.max(0, -rect.top / (vh * 0.85)));
          el.style.setProperty("--scrub-rx", `${(heroLeave * 4.5).toFixed(2)}deg`);
          el.style.setProperty("--pscale", `${(1 - heroLeave * 0.045).toFixed(4)}`);
        } else if (scrub === "lift") {
          const enterRatio = Math.min(1, Math.max(0, 1 - rect.top / vh));
          el.style.setProperty("--pscale", `${(0.96 + enterRatio * 0.04).toFixed(4)}`);
          el.style.setProperty("--cta-glow-x", `${(18 + enterRatio * 64).toFixed(1)}%`);
        } else if (scrub === "scale" || pscaleAmt > 0) {
          const scaleDelta = pscaleAmt > 0 ? pscaleAmt : 0.035;
          el.style.setProperty("--pscale", `${(1 - distRatio * scaleDelta).toFixed(4)}`);
          if (scrub === "scale") {
            el.style.setProperty("--scrub-rx", `${((clamped / vh) * 2.4).toFixed(2)}deg`);
          }
        }
      }
    }

    if (stepCards.length > 0 && pipelinePills.length > 0) {
      let activeIdx = 0;
      const anchorY = window.innerHeight * 0.38;
      stepCards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        if (rect.top <= anchorY) {
          activeIdx = idx;
        }
      });
      pipelinePills.forEach((pill, idx) => {
        pill.classList.toggle("is-active", idx === activeIdx);
      });
      if (pipelineFill) {
        pipelineFill.style.setProperty(
          "--pipeline-progress",
          ((activeIdx + 1) / stepCards.length).toFixed(3),
        );
      }
    }
  };

  const requestTick = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollEffects);
    }
  };

  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick, { passive: true });
  updateScrollEffects();

  if (!reduced) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / Math.max(1, rect.width);
        const y = (e.clientY - rect.top) / Math.max(1, rect.height);
        const rx = (-(y - 0.5) * 4.5).toFixed(2);
        const ry = ((x - 0.5) * 5.5).toFixed(2);
        card.style.setProperty("--tilt-rx", `${rx}deg`);
        card.style.setProperty("--tilt-ry", `${ry}deg`);
        card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-rx", "0deg");
        card.style.setProperty("--tilt-ry", "0deg");
        card.style.setProperty("--mx", "50%");
        card.style.setProperty("--my", "50%");
      });
    });
  }
}

/* ============================================================================
   HERO SHOWCASE PREVIEW (Compact X-Dismissible HUD + Open)
============================================================================ */
const HERO_SCENARIOS = {
  unsafe: {
    qrValue: "https://devansh1723.github.io/my-phishing-site/",
    caption: "Embedded GitHub Pages phish lure auto-scanned",
    badge: "UNSAFE • 14/100",
    cls: "is-dangerous",
    pillCls: "dangerous",
    title: "Multi-tenant phishing lure detected",
    target: "https://devansh1723.github.io/my-phishing-site/",
    reasons: [
      "Multi-tenant page host (github.io) serving phishing URL pattern",
      "TabScan-ML-v3.0 flagged 92% probability — automatically saved to Loop ML",
    ],
  },
  safe: {
    qrValue: "https://www.google.com/",
    caption: "Verified Google domain scanned silently",
    badge: "SAFE • 99/100",
    cls: "is-safe",
    pillCls: "safe",
    title: "Verified safe destination",
    target: "https://www.google.com/",
    reasons: [],
  },
  spoof: {
    qrValue: "https://paypa1-account-verify.top/signin",
    caption: "Disguised PayPal billing link caught before click",
    badge: "UNSAFE • 9/100",
    cls: "is-dangerous",
    pillCls: "dangerous",
    title: "Concatenated brand spoofing + high-risk TLD",
    target: "https://paypa1-account-verify.top/signin",
    reasons: [
      "Lookalike brand token (`paypa1`) targeting PayPal credentials",
      "Low-reputation `.top` TLD with urgency path keywords",
    ],
  },
};

function renderHeroShowcase() {
  const data = HERO_SCENARIOS[state.hudMode] || HERO_SCENARIOS.unsafe;
  const qrCanvas = $("hero-qr-canvas");
  if (qrCanvas) {
    qrToCanvas(qrCanvas, data.qrValue, 112);
  }
  $("hero-qr-caption-sub").textContent = data.caption;

  document.querySelectorAll("[data-hud-mode]").forEach((btn) => {
    const active = btn.dataset.hudMode === state.hudMode;
    btn.classList.toggle("active", active);
    btn.classList.toggle("is-active", active);
  });

  const hudCard = $("hero-hud-card");
  const silentBanner = $("hero-hud-silent");
  const restoreBtn = $("hero-hud-restore");

  if (state.hudMode === "safe") {
    hudCard.hidden = true;
    silentBanner.hidden = false;
    restoreBtn.hidden = true;
    return;
  }

  silentBanner.hidden = true;
  if (state.hudDismissed) {
    hudCard.hidden = true;
    restoreBtn.hidden = false;
  } else {
    hudCard.hidden = false;
    restoreBtn.hidden = true;
    hudCard.className = `hud-preview-card ${data.cls}`;
    const badge = $("hero-hud-badge");
    badge.className = `verdict-pill ${data.pillCls}`;
    badge.textContent = data.badge;
    $("hero-hud-title").textContent = data.title;
    $("hero-hud-target").textContent = data.target;
    $("hero-hud-reasons").innerHTML = data.reasons.map((r) => `<li>${escapeHtml(r)}</li>`).join("");
  }
}

function initHeroShowcase() {
  document.querySelectorAll("[data-hud-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.hudMode = btn.dataset.hudMode;
      state.hudDismissed = false;
      renderHeroShowcase();
    });
  });

  $("hero-hud-close")?.addEventListener("click", () => {
    state.hudDismissed = true;
    renderHeroShowcase();
  });

  $("hero-hud-restore")?.addEventListener("click", () => {
    state.hudDismissed = false;
    renderHeroShowcase();
  });

  $("hero-hud-open")?.addEventListener("click", () => {
    const target = HERO_SCENARIOS[state.hudMode]?.target;
    if (isHttpOpenable(target)) window.open(target, "_blank", "noopener,noreferrer");
  });

  $("hero-hud-open-safe")?.addEventListener("click", () => {
    const target = HERO_SCENARIOS.safe.target;
    if (isHttpOpenable(target)) window.open(target, "_blank", "noopener,noreferrer");
  });

  renderHeroShowcase();
}

/* ============================================================================
   LIVE SAFETY + LOOPING FEEDBACK SANDBOX
============================================================================ */
function renderSandboxAnalysis(analysis) {
  state.currentAnalysis = analysis;
  const payloadEl = $("sandbox-payload");
  const qrWrap = $("sandbox-qr-preview-wrap");
  const qrCanvas = $("sandbox-qr-canvas");

  if (qrWrap && qrCanvas) {
    qrWrap.hidden = state.sandboxMode !== "qr";
    if (state.sandboxMode === "qr") {
      qrToCanvas(qrCanvas, analysis.rawContent || payloadEl.value || "https://github.com", 156);
    }
  }

  const fields = analysis.payload?.fields || {};
  const fieldEntries = Object.entries(fields);
  $("sandbox-fields-list").innerHTML = fieldEntries.length
    ? fieldEntries
        .map(
          ([k, v]) =>
            `<div class="decoded-row"><span>${escapeHtml(k)}</span><code>${escapeHtml(v)}</code></div>`,
        )
        .join("")
    : `<div class="empty-hint">Standard URL payload (${escapeHtml(analysis.payload?.label || "Link")}).</div>`;

  const badge = $("sandbox-verdict-badge");
  badge.className = `verdict-pill ${analysis.verdict}`;
  badge.textContent = verdictLabel(analysis.verdict);

  $("sandbox-score-num").textContent = `${analysis.score} / 100`;
  $("sandbox-headline").textContent = analysis.headline;
  $("sandbox-target-url").textContent = analysis.resolvedUrl || analysis.displayTarget || analysis.rawContent;

  const openBtn = $("sandbox-open-tab-btn");
  openBtn.disabled = !getOpenableTarget(analysis);

  const ml = analysis.mlAssessment || {
    modelVersion: MODEL_VERSION,
    scamProbability: Math.max(5, 100 - analysis.score),
    confidence: "Medium",
    trustedDomainMatch: false,
  };
  const prob = Math.min(100, Math.max(0, Math.round(ml.scamProbability)));
  $("sandbox-model-ver").textContent = ml.modelVersion || MODEL_VERSION;
  $("sandbox-ml-prob").textContent = `${prob}%`;
  const meter = $("sandbox-risk-meter");
  meter.style.width = `${prob}%`;
  meter.className = `meter-fill ${analysis.verdict}`;
  $("sandbox-ml-conf").textContent = ml.confidence || "High";
  $("sandbox-domain-match").textContent = ml.trustedDomainMatch ? "Verified Root Trust" : "Unverified / Heuristic Check";

  const reasonsEl = $("sandbox-reasons-list");
  if (analysis.reasons?.length) {
    reasonsEl.innerHTML = analysis.reasons
      .map(
        (r) =>
          `<li class="reason-item sev-${escapeHtml(r.severity || "medium")}"><strong>${escapeHtml(r.title)}</strong><span>${escapeHtml(r.detail)}</span></li>`,
      )
      .join("");
  } else {
    reasonsEl.innerHTML = `<li class="reason-item sev-safe"><strong>Clean signal profile</strong><span>No spoofing tokens, dangerous schemes, or sketchy multi-tenant lures detected.</span></li>`;
  }

  $("sandbox-ai-summary").textContent = localSimpleSummary(analysis);
  $("sandbox-loop-status").textContent = `Loop state: ${state.onlineModel.totalObserved || 0} observed (${state.onlineModel.feedbackUpdates || 0} user corrections) • ${state.patterns.length} learned patterns.`;
}

function runSandbox() {
  const raw = ($("sandbox-payload").value || "").trim();
  if (!raw) return;
  const anchorText = ($("sandbox-anchor").value || "").trim();
  const analysis = recordScan({
    source: state.sandboxMode,
    rawContent: raw,
    anchorText,
  });
  renderSandboxAnalysis(analysis);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function initSandbox() {
  const modelSelect = $("nvidia-model-select");
  if (modelSelect && Array.isArray(NVIDIA_MODELS)) {
    modelSelect.innerHTML = NVIDIA_MODELS.map(
      (m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.label)}</option>`,
    ).join("");
  }

  const updateModeBtns = () => {
    $("sandbox-mode-qr").classList.toggle("active", state.sandboxMode === "qr");
    $("sandbox-mode-qr").classList.toggle("is-active", state.sandboxMode === "qr");
    $("sandbox-mode-link").classList.toggle("active", state.sandboxMode === "link");
    $("sandbox-mode-link").classList.toggle("is-active", state.sandboxMode === "link");
  };

  $("sandbox-mode-qr")?.addEventListener("click", () => {
    state.sandboxMode = "qr";
    updateModeBtns();
    runSandbox();
  });

  $("sandbox-mode-link")?.addEventListener("click", () => {
    state.sandboxMode = "link";
    updateModeBtns();
    runSandbox();
  });

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      state.sandboxMode = preset.mode;
      updateModeBtns();
      $("sandbox-payload").value = preset.payload;
      $("sandbox-anchor").value = preset.anchor || "";
      runSandbox();
    });
  });

  $("sandbox-analyze-btn")?.addEventListener("click", runSandbox);
  $("sandbox-clear-btn")?.addEventListener("click", () => {
    const def = PRESETS["chatgpt-qr"];
    state.sandboxMode = def.mode;
    updateModeBtns();
    $("sandbox-payload").value = def.payload;
    $("sandbox-anchor").value = "";
    runSandbox();
  });

  $("sandbox-open-tab-btn")?.addEventListener("click", () => {
    openScanInNewTab(state.currentAnalysis, $("sandbox-loop-status"));
  });

  $("sandbox-confirm-scam-btn")?.addEventListener("click", () => {
    if (!state.currentAnalysis) return;
    const res = applyUserFeedback(
      state.currentAnalysis,
      "confirmed_scam",
      state.patterns,
      state.onlineModel,
    );
    state.patterns = res.updatedPatterns;
    state.onlineModel = res.updatedModel;
    const idx = state.history.findIndex((h) => h.rawContent === res.updatedAnalysis.rawContent);
    if (idx >= 0) state.history[idx] = res.updatedAnalysis;
    saveDemoState();
    renderSandboxAnalysis(res.updatedAnalysis);
    renderReplica();
    $("sandbox-loop-status").textContent = "Confirmed scam! Online ML weights & repeating scam patterns reinforced.";
  });

  $("sandbox-mark-safe-btn")?.addEventListener("click", () => {
    if (!state.currentAnalysis) return;
    const res = applyUserFeedback(
      state.currentAnalysis,
      "false_positive",
      state.patterns,
      state.onlineModel,
    );
    state.patterns = res.updatedPatterns;
    state.onlineModel = res.updatedModel;
    const host = (() => {
      try {
        return new URL(res.updatedAnalysis.resolvedUrl || res.updatedAnalysis.payload?.url || "").hostname;
      } catch {
        return "";
      }
    })();
    if (host && !state.allowlistDomains.includes(host)) {
      state.allowlistDomains.push(host);
    }
    const idx = state.history.findIndex((h) => h.rawContent === res.updatedAnalysis.rawContent);
    if (idx >= 0) state.history[idx] = res.updatedAnalysis;
    saveDemoState();
    renderSandboxAnalysis(res.updatedAnalysis);
    renderReplica();
    $("sandbox-loop-status").textContent = host
      ? `Marked safe & added "${host}" to your personal allowlist.`
      : "Marked safe & updated online ML model.";
  });

  $("sandbox-export-zip-btn")?.addEventListener("click", () => {
    const zipBytes = buildVaultZip({
      history: state.history,
      patterns: state.patterns,
      storageStatus: { engine: "IndexedDB Local Vault (Demo)", usedEntries: state.history.length },
      mlModel: state.onlineModel,
    });
    downloadBlob(new Blob([zipBytes], { type: "application/zip" }), "tabscan-vault-export.zip");
  });

  $("sandbox-export-json-btn")?.addEventListener("click", () => {
    const json = JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        modelVersion: MODEL_VERSION,
        onlineModel: state.onlineModel,
        patterns: state.patterns,
        history: state.history,
      },
      null,
      2,
    );
    downloadBlob(new Blob([json], { type: "application/json" }), "tabscan-vault-export.json");
  });

  $("sandbox-summarize-btn")?.addEventListener("click", async () => {
    if (!state.currentAnalysis) return;
    const btn = $("sandbox-summarize-btn");
    const summaryEl = $("sandbox-ai-summary");
    btn.disabled = true;
    btn.textContent = "Thinking...";
    try {
      const apiKey = $("nvidia-api-key")?.value || "";
      const model = $("nvidia-model-select")?.value || NVIDIA_MODELS[0]?.id;
      const result = await summarizeScan(state.currentAnalysis, { apiKey, model });
      summaryEl.textContent = result.error
        ? `${result.summary} (NVIDIA NIM fallback: ${result.error})`
        : result.summary;
    } finally {
      btn.disabled = false;
      btn.textContent = "Explain";
    }
  });

  runSandbox();
}

/* ============================================================================
   LIVE CAMERA & PHOTO UPLOAD QR SCANNER
============================================================================ */
function renderCameraVerdict(analysis) {
  state.currentCamAnalysis = analysis;
  const badge = $("cam-verdict-badge");
  badge.className = `verdict-pill ${analysis.verdict}`;
  badge.textContent = verdictLabel(analysis.verdict);
  $("cam-score").textContent = `${analysis.score} / 100`;
  $("cam-headline").textContent = analysis.headline;
  $("cam-target").textContent = analysis.resolvedUrl || analysis.displayTarget || analysis.rawContent;
  $("cam-open-btn").disabled = !getOpenableTarget(analysis);

  $("cam-reasons").innerHTML = (analysis.reasons || []).length
    ? analysis.reasons
        .slice(0, 4)
        .map(
          (r) =>
            `<li class="reason-item sev-${escapeHtml(r.severity || "medium")}"><strong>${escapeHtml(r.title)}</strong><span>${escapeHtml(r.detail)}</span></li>`,
        )
        .join("")
    : `<li class="reason-item sev-safe"><strong>No red flags found</strong><span>Destination passed TabScan-ML-v3.0 checks.</span></li>`;
}

function renderCameraRecent() {
  const listEl = $("cam-recent-list");
  if (!state.camRecent.length) {
    listEl.innerHTML = `<div class="empty-hint">Scanned QR payloads will appear here with quick Open buttons.</div>`;
    return;
  }
  listEl.innerHTML = state.camRecent
    .map((item, idx) => {
      const openable = Boolean(getOpenableTarget(item));
      return `<div class="cam-recent-row">
        <div class="cam-recent-meta">
          <span class="verdict-pill ${escapeHtml(item.verdict)}">${escapeHtml(verdictLabel(item.verdict))}</span>
          <span class="cam-recent-url">${escapeHtml(item.displayTarget || item.rawContent)}</span>
        </div>
        <button type="button" class="btn-xs open-btn" data-cam-open-idx="${idx}" ${openable ? "" : "disabled"}>Open</button>
      </div>`;
    })
    .join("");

  listEl.querySelectorAll("[data-cam-open-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = state.camRecent[Number(btn.dataset.camOpenIdx)];
      if (item) openScanInNewTab(item);
    });
  });
}

function handleDecodedCameraQr(rawText) {
  const now = Date.now();
  if (!rawText) return;
  if (rawText === state.camLastRaw && now - state.camLastScanAt < 2500) return;
  state.camLastRaw = rawText;
  state.camLastScanAt = now;

  const analysis = recordScan({ source: "qr", rawContent: rawText });
  state.camRecent = [
    analysis,
    ...state.camRecent.filter((entry) => entry.rawContent !== rawText),
  ].slice(0, 6);
  renderCameraVerdict(analysis);
  renderCameraRecent();
  $("cam-status-pill").textContent = `Scanned: ${verdictLabel(analysis.verdict)}`;
}

async function decodeImageDataDual(canvas, ctx, w, h) {
  if ("BarcodeDetector" in window) {
    try {
      if (!state.camDetector) {
        state.camDetector = new window.BarcodeDetector({ formats: ["qr_code"] });
      }
      const codes = await state.camDetector.detect(canvas);
      if (codes?.length && codes[0].rawValue) return codes[0].rawValue;
    } catch {
      // Fallback to jsQR below.
    }
  }
  const imgData = ctx.getImageData(0, 0, w, h);
  return decodeQrRgba(imgData.data, w, h, { inversionAttempts: "attemptBoth" });
}

function stopCamera() {
  if (state.camTimer) {
    window.clearInterval(state.camTimer);
    state.camTimer = null;
  }
  if (state.camStream) {
    state.camStream.getTracks().forEach((t) => t.stop());
    state.camStream = null;
  }
  const video = $("cam-video");
  if (video) video.srcObject = null;
  $("cam-placeholder").hidden = false;
  $("cam-start-btn").disabled = false;
  $("cam-stop-btn").disabled = true;
  $("cam-status-pill").textContent = "Stopped";
}

function initCameraScanner() {
  const video = $("cam-video");
  const canvas = $("cam-canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  $("cam-start-btn")?.addEventListener("click", async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      $("cam-status-pill").textContent = "Camera API unavailable (use Upload Photo)";
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 960 } },
        audio: false,
      });
      state.camStream = stream;
      video.srcObject = stream;
      await video.play();
      $("cam-placeholder").hidden = true;
      $("cam-start-btn").disabled = true;
      $("cam-stop-btn").disabled = false;
      $("cam-status-pill").textContent = "Scanning live video...";

      state.camTimer = window.setInterval(async () => {
        if (!video.videoWidth || !video.videoHeight) return;
        const maxSide = 720;
        const scale = Math.min(1, maxSide / Math.max(video.videoWidth, video.videoHeight));
        const w = Math.max(64, Math.round(video.videoWidth * scale));
        const h = Math.max(64, Math.round(video.videoHeight * scale));
        canvas.width = w;
        canvas.height = h;
        ctx.drawImage(video, 0, 0, w, h);
        const decoded = await decodeImageDataDual(canvas, ctx, w, h);
        if (decoded) handleDecodedCameraQr(decoded);
      }, 320);
    } catch {
      $("cam-status-pill").textContent = "Permission denied — try Upload Photo";
    }
  });

  $("cam-stop-btn")?.addEventListener("click", stopCamera);

  $("cam-upload-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = async () => {
        const pad = 20;
        const maxSide = 1100;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const dw = Math.max(64, Math.round(img.width * scale));
        const dh = Math.max(64, Math.round(img.height * scale));
        canvas.width = dw + pad * 2;
        canvas.height = dh + pad * 2;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, pad, pad, dw, dh);
        let decoded = await decodeImageDataDual(canvas, ctx, canvas.width, canvas.height);
        if (!decoded) {
          canvas.width = dw;
          canvas.height = dh;
          ctx.drawImage(img, 0, 0, dw, dh);
          decoded = await decodeImageDataDual(canvas, ctx, dw, dh);
        }
        if (decoded) {
          handleDecodedCameraQr(decoded);
        } else {
          $("cam-status-pill").textContent = "No readable QR found in image";
        }
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  $("cam-open-btn")?.addEventListener("click", () => {
    if (state.currentCamAnalysis) openScanInNewTab(state.currentCamAnalysis);
  });
}

/* ============================================================================
   INTERACTIVE POPUP REPLICA (Clickable Segregated Stats + Open + Vault)
============================================================================ */
function renderReplica() {
  const all = state.history;
  const safeList = all.filter((x) => x.verdict === "safe");
  const cautionList = all.filter((x) => x.verdict === "caution");
  const dangerousList = all.filter((x) => x.verdict === "dangerous");

  $("rep-count-all").textContent = String(all.length);
  $("rep-count-safe").textContent = String(safeList.length);
  $("rep-count-caution").textContent = String(cautionList.length);
  $("rep-count-dangerous").textContent = String(dangerousList.length);

  document.querySelectorAll("[data-verdict-filter]").forEach((btn) => {
    const active = btn.dataset.verdictFilter === state.repVerdictFilter;
    btn.classList.toggle("active", active);
    btn.classList.toggle("is-selected", active);
  });
  document.querySelectorAll("[data-rep-tab]").forEach((btn) => {
    const active = btn.dataset.repTab === state.repTab;
    btn.classList.toggle("active", active);
    btn.classList.toggle("is-active", active);
  });
  document.querySelectorAll("[data-source-filter]").forEach((btn) => {
    const active = btn.dataset.sourceFilter === state.repSourceFilter;
    btn.classList.toggle("active", active);
    btn.classList.toggle("is-active", active);
  });

  const filterBar = $("rep-filter-bar");
  const bodyEl = $("rep-body");
  if (!bodyEl) return;

  if (state.repTab === "history") {
    filterBar.hidden = false;
    const q = state.repSearch.trim().toLowerCase();
    const filtered = all.filter((item) => {
      if (state.repVerdictFilter !== "all" && item.verdict !== state.repVerdictFilter) return false;
      if (state.repSourceFilter !== "all" && item.source !== state.repSourceFilter) return false;
      if (q) {
        const hay = `${item.rawContent} ${item.displayTarget} ${item.headline}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      bodyEl.innerHTML = `<div class="empty-hint">No scans match the selected verdict or search filter.</div>`;
      return;
    }

    bodyEl.innerHTML = filtered
      .slice(0, 10)
      .map((item, idx) => {
        const openable = Boolean(getOpenableTarget(item));
        const kindTag = item.source === "qr" ? "QR" : "LINK";
        return `<div class="rep-card">
          <div class="rep-card-top">
            <div class="rep-badges">
              <span class="verdict-pill ${escapeHtml(item.verdict)}">${escapeHtml(verdictLabel(item.verdict))} • ${item.score}</span>
              <span class="source-pill">${kindTag}</span>
            </div>
            <button type="button" class="btn-xs open-btn" data-rep-open-idx="${idx}" ${openable ? "" : "disabled"}>Open</button>
          </div>
          <div class="rep-card-title">${escapeHtml(item.headline)}</div>
          <div class="rep-card-url">${escapeHtml(item.displayTarget || item.rawContent)}</div>
        </div>`;
      })
      .join("");

    bodyEl.querySelectorAll("[data-rep-open-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = filtered[Number(btn.dataset.repOpenIdx)];
        if (item) openScanInNewTab(item);
      });
    });
  } else if (state.repTab === "vault") {
    filterBar.hidden = true;
    const m = state.onlineModel;
    bodyEl.innerHTML = `
      <div class="rep-vault-grid">
        <div class="rep-vault-tile"><span>Model Engine</span><strong>${escapeHtml(MODEL_VERSION)}</strong></div>
        <div class="rep-vault-tile"><span>Observed Samples</span><strong>${m.totalObserved || 0}</strong></div>
        <div class="rep-vault-tile"><span>User Corrections</span><strong>${m.feedbackUpdates || 0}</strong></div>
        <div class="rep-vault-tile"><span>Learned Patterns</span><strong>${state.patterns.length}</strong></div>
      </div>
      <div class="rep-vault-note">Every link &amp; QR scanned while surfing updates local online SGD weights automatically without leaving your device.</div>
      <div class="rep-vault-actions">
        <button id="rep-export-zip-btn" type="button" class="btn-xs solid">Download Vault .ZIP</button>
      </div>
    `;
    $("rep-export-zip-btn")?.addEventListener("click", () => {
      const zipBytes = buildVaultZip({
        history: state.history,
        patterns: state.patterns,
        storageStatus: { engine: "IndexedDB Local Vault (Demo)", usedEntries: state.history.length },
        mlModel: state.onlineModel,
      });
      downloadBlob(new Blob([zipBytes], { type: "application/zip" }), "tabscan-vault-export.zip");
    });
  } else {
    filterBar.hidden = true;
    bodyEl.innerHTML = `
      <div class="rep-settings-list">
        <label class="rep-setting-row">
          <span>Auto-scan page QRs &amp; links</span>
          <input id="rep-toggle-auto" type="checkbox" ${state.settings.autoScan ? "checked" : ""} />
        </label>
        <label class="rep-setting-row">
          <span>Quiet when safe (risk-only HUD)</span>
          <input id="rep-toggle-quiet" type="checkbox" ${state.settings.quietSafe ? "checked" : ""} />
        </label>
        <label class="rep-setting-row">
          <span>Continuous looping ML retraining</span>
          <input id="rep-toggle-loop" type="checkbox" ${state.settings.loopMl ? "checked" : ""} />
        </label>
      </div>
    `;
    $("rep-toggle-auto")?.addEventListener("change", (e) => {
      state.settings.autoScan = e.target.checked;
      saveDemoState();
    });
    $("rep-toggle-quiet")?.addEventListener("change", (e) => {
      state.settings.quietSafe = e.target.checked;
      saveDemoState();
    });
    $("rep-toggle-loop")?.addEventListener("change", (e) => {
      state.settings.loopMl = e.target.checked;
      saveDemoState();
    });
  }
}

function initReplica() {
  document.querySelectorAll("[data-verdict-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.verdictFilter;
      state.repVerdictFilter = state.repVerdictFilter === next && next !== "all" ? "all" : next;
      state.repTab = "history";
      renderReplica();
    });
  });

  document.querySelectorAll("[data-rep-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.repTab = btn.dataset.repTab;
      renderReplica();
    });
  });

  document.querySelectorAll("[data-source-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.repSourceFilter = btn.dataset.sourceFilter;
      renderReplica();
    });
  });

  $("rep-search-input")?.addEventListener("input", (e) => {
    state.repSearch = e.target.value || "";
    renderReplica();
  });

  renderReplica();
}

/* ============================================================================
   INSTALL MODAL
============================================================================ */
function initInstallModal() {
  const modal = $("install-modal");
  const openModal = () => {
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  };
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  ["open-install-modal-header", "open-install-modal-hero", "open-install-modal-cta"].forEach((id) => {
    $(id)?.addEventListener("click", openModal);
  });
  $("close-install-modal")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) closeModal();
  });

  document.querySelectorAll("[data-browser]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const url = BROWSER_URLS[btn.dataset.browser] || "chrome://extensions";
      $("browser-ext-url").textContent = url;
      document.querySelectorAll("[data-browser]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.classList.toggle("is-active", active);
      });
    });
  });

  $("copy-ext-url-btn")?.addEventListener("click", async () => {
    const url = $("browser-ext-url")?.textContent || "chrome://extensions";
    try {
      await navigator.clipboard.writeText(url);
      $("copy-ext-url-btn").textContent = "Copied!";
      window.setTimeout(() => {
        $("copy-ext-url-btn").textContent = "Copy URL";
      }, 1600);
    } catch {
      $("copy-ext-url-btn").textContent = url;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  seedInitialData();
  initMotionsAndParallax();
  initHeroShowcase();
  initSandbox();
  initCameraScanner();
  initReplica();
  initInstallModal();
});
