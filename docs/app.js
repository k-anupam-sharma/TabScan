(function () {
  "use strict";

  const {
    MODEL_VERSION,
    NVIDIA_MODELS,
    analyzeScan,
    applyLoopingFeedback,
    applyUserFeedback,
    buildVaultZip,
    createEmptyOnlineModel,
    localSimpleSummary,
    summarizeScan,
  } = globalThis.TabScanEngine;

  const { decodeQrRgba, qrToCanvas } = globalThis.TabScanQrLibs;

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
  const stickyNav = $("sticky-nav");
  const navDepthPill = $("nav-depth-pill");
  const marqueeTrack = $("scroll-marquee-track");
  const pipelineFill = $("pipeline-progress-fill");

  const cpOrb1 = $("cp-orb-1");
  const cpOrb2 = $("cp-orb-2");
  const cpOrb3 = $("cp-orb-3");
  const cpOrb4 = $("cp-orb-4");
  const cpRing1 = $("cp-ring-1");
  const cpRing2 = $("cp-ring-2");

  const parallaxEls = Array.from(
    document.querySelectorAll("[data-parallax-y], [data-parallax-x], [data-parallax-scale], [data-parallax-rotate]"),
  );
  const perspectiveEls = Array.from(
    document.querySelectorAll(".section-head, .editorial-head, .sandbox-grid, .cam-grid, .vault-showcase-grid, .sky-cta-banner"),
  );
  const arcCards = Array.from(document.querySelectorAll(".arc-card"));
  const revealEls = Array.from(document.querySelectorAll(".reveal-section"));
  const pipelinePills = Array.from(document.querySelectorAll(".pipeline-pill[data-step]"));
  const stepCards = Array.from(document.querySelectorAll("[data-step-card]"));
  const sectionsNav = [
    { id: "top", label: "Hero" },
    { id: "about", label: "About" },
    { id: "downloads", label: "Downloads" },
    { id: "how-it-works", label: "Pipeline" },
    { id: "sandbox", label: "Sandbox" },
    { id: "camera-scanner", label: "Camera" },
    { id: "history", label: "Vault" },
    { id: "future-scope", label: "Roadmap" },
  ]
    .map((item) => ({ ...item, el: $(item.id) }))
    .filter((item) => item.el);

  revealEls.forEach((el) => el.classList.add("is-visible"));

  // Animated count-up metrics in About Bento cards
  const countEls = Array.from(document.querySelectorAll("[data-count-to]"));
  const animateCounter = (el) => {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";
    const target = Number.parseFloat(el.dataset.countTo || "0");
    const suffix = el.dataset.countSuffix || "";
    if (reduced || !Number.isFinite(target) || target <= 0) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const start = performance.now();
    const duration = 950;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(target * eased);
      el.textContent = `${val}${suffix}`;
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };
    window.requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window && countEls.length > 0) {
    const cntObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
          }
        }
      },
      { threshold: 0.25 },
    );
    countEls.forEach((el) => cntObs.observe(el));
  }

  let targetScrollY = window.scrollY || window.pageYOffset || 0;
  let smoothScrollY = targetScrollY;
  let prevSmoothY = targetScrollY;
  let rafId = 0;

  const renderFrame = () => {
    rafId = 0;
    const vh = Math.max(1, window.innerHeight || 800);
    const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);

    if (reduced) {
      smoothScrollY = targetScrollY;
    } else {
      smoothScrollY += (targetScrollY - smoothScrollY) * 0.16;
      if (Math.abs(targetScrollY - smoothScrollY) < 0.25) {
        smoothScrollY = targetScrollY;
      }
    }

    const scrollVel = smoothScrollY - prevSmoothY;
    prevSmoothY = smoothScrollY;
    const globalProgress = Math.min(1, Math.max(0, smoothScrollY / docHeight));
    const pct = globalProgress * 100;

    document.documentElement.style.setProperty("--scroll-p", globalProgress.toFixed(4));
    if (progressEl) {
      progressEl.style.width = `${pct.toFixed(2)}%`;
    }

    if (stickyNav) {
      stickyNav.classList.toggle("is-visible", targetScrollY > 360);
    }

    if (navDepthPill && sectionsNav.length > 0) {
      let currentLabel = sectionsNav[0].label;
      const probeY = vh * 0.36;
      for (const s of sectionsNav) {
        if (s.el.getBoundingClientRect().top <= probeY) {
          currentLabel = s.label;
        }
      }
      navDepthPill.textContent = `${Math.round(pct)}% \u2022 ${currentLabel}`;
    }

    if (!reduced) {
      // 1. Continuous top-to-bottom atmospheric backdrop field (0.0 -> 1.0)
      if (cpOrb1) {
        cpOrb1.style.translate = `${(Math.sin(globalProgress * Math.PI * 2) * 70).toFixed(1)}px ${(globalProgress * -vh * 0.38).toFixed(1)}px`;
        cpOrb1.style.scale = (1 + Math.sin(globalProgress * Math.PI) * 0.14).toFixed(3);
      }
      if (cpOrb2) {
        cpOrb2.style.translate = `${(-Math.cos(globalProgress * Math.PI * 1.5) * 65).toFixed(1)}px ${(globalProgress * -vh * 0.52).toFixed(1)}px`;
      }
      if (cpOrb3) {
        cpOrb3.style.translate = `${(globalProgress * 110).toFixed(1)}px ${((1 - globalProgress) * 90 - 45).toFixed(1)}px`;
      }
      if (cpOrb4) {
        cpOrb4.style.translate = `${(-globalProgress * 95).toFixed(1)}px ${(Math.sin(globalProgress * Math.PI * 3) * 48).toFixed(1)}px`;
      }
      if (cpRing1) {
        cpRing1.style.translate = `${(Math.sin(globalProgress * Math.PI * 2) * 32).toFixed(1)}px ${(globalProgress * -vh * 0.25).toFixed(1)}px`;
        cpRing1.style.rotate = `${(globalProgress * 220).toFixed(1)}deg`;
      }
      if (cpRing2) {
        cpRing2.style.translate = `${(-Math.sin(globalProgress * Math.PI * 2) * 28).toFixed(1)}px ${(globalProgress * -vh * 0.18).toFixed(1)}px`;
        cpRing2.style.rotate = `${(-globalProgress * 180).toFixed(1)}deg`;
      }

      // 2. Viewport-normalized parallax layers ([data-parallax-*])
      for (const el of parallaxEls) {
        const py = Number.parseFloat(el.dataset.parallaxY || "0");
        const px = Number.parseFloat(el.dataset.parallaxX || "0");
        const ps = Number.parseFloat(el.dataset.parallaxScale || "0");
        const pr = Number.parseFloat(el.dataset.parallaxRotate || "0");
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const clamped = Math.max(-vh * 1.2, Math.min(vh * 1.2, centerOffset));
        const norm = clamped / vh;

        if (py !== 0 || px !== 0) {
          const ty = clamped * py * -0.34;
          const tx = clamped * px * 0.28;
          el.style.translate = `${tx.toFixed(1)}px ${ty.toFixed(1)}px`;
        }
        if (ps !== 0) {
          const sc = Math.max(0.86, Math.min(1.12, 1 - Math.abs(norm) * ps * 1.35));
          el.style.scale = sc.toFixed(3);
        }
        if (pr !== 0) {
          const deg = (norm * pr * 55 + smoothScrollY * 0.05).toFixed(2);
          el.style.rotate = `${deg}deg`;
        }
      }

      // 3. 3D Hero Card Arc fan-out on scroll
      const arcSpread = Math.min(1.4, Math.max(-0.4, smoothScrollY / (vh * 0.8)));
      arcCards.forEach((card, idx) => {
        const distFromCenter = idx - 3;
        const dx = distFromCenter * arcSpread * 11;
        const dy = Math.abs(distFromCenter) * arcSpread * -9;
        card.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      });

      // 4. Continuous 3D scroll tilt on major section frames (never hides content)
      for (const el of perspectiveEls) {
        const rect = el.getBoundingClientRect();
        const norm = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.5 - vh * 0.5) / vh));
        const rx = (-norm * 3.0).toFixed(2);
        el.style.transform = `perspective(1200px) rotateX(${rx}deg)`;
      }

      // 5. Velocity-reactive marquee scrub + dynamic skewX on wrapper
      if (marqueeTrack) {
        const velSkew = Math.max(-3.5, Math.min(3.5, scrollVel * -0.09));
        marqueeTrack.style.translate = `${(-(smoothScrollY * 0.22) % 360).toFixed(1)}px 0`;
        if (marqueeTrack.parentElement) {
          marqueeTrack.parentElement.style.transform = `skewX(${velSkew.toFixed(2)}deg)`;
        }
      }
    }

    // 6. Sticky pipeline active step + continuous progress fill bar
    if (stepCards.length > 0 && pipelinePills.length > 0) {
      let activeIdx = 0;
      const anchorY = vh * 0.4;
      stepCards.forEach((card, idx) => {
        if (card.getBoundingClientRect().top <= anchorY) {
          activeIdx = idx;
        }
      });
      pipelinePills.forEach((pill, idx) => {
        pill.classList.toggle("is-active", idx === activeIdx);
      });
      if (pipelineFill) {
        const firstRect = stepCards[0].getBoundingClientRect();
        const lastRect = stepCards[stepCards.length - 1].getBoundingClientRect();
        const totalSpan = Math.max(1, lastRect.bottom - firstRect.top);
        const passed = Math.max(0, Math.min(totalSpan, anchorY - firstRect.top));
        const fillPct = Math.max(18, Math.min(100, (passed / totalSpan) * 100));
        pipelineFill.style.height = `${fillPct.toFixed(1)}%`;
      }
    }

    if (!reduced && (Math.abs(targetScrollY - smoothScrollY) >= 0.25 || Math.abs(scrollVel) > 0.15)) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  const scheduleFrame = () => {
    targetScrollY = window.scrollY || window.pageYOffset || 0;
    if (!rafId) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  window.addEventListener("scroll", scheduleFrame, { passive: true });
  window.addEventListener("resize", scheduleFrame, { passive: true });
  renderFrame();

  if (!reduced) {
    // Spotlight glow + 3D tilt on cards
    document.querySelectorAll(".bento-card, .browser-dl-card, .step-card, .tech-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const localX = e.clientX - rect.left;
        const localY = e.clientY - rect.top;
        card.style.setProperty("--mx", `${localX.toFixed(1)}px`);
        card.style.setProperty("--my", `${localY.toFixed(1)}px`);
        if (card.classList.contains("tilt-card")) {
          const x = localX / Math.max(1, rect.width) - 0.5;
          const y = localY / Math.max(1, rect.height) - 0.5;
          const rx = (-y * 5.5).toFixed(2);
          const ry = (x * 6.5).toFixed(2);
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        }
      });
      card.addEventListener("pointerleave", () => {
        if (card.classList.contains("tilt-card")) {
          card.style.transform = "";
        }
      });
    });

    // Magnetic buttons
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - (rect.left + rect.width * 0.5)) * 0.22;
        const y = (e.clientY - (rect.top + rect.height * 0.5)) * 0.28;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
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

function initDownloadsSection() {
  const arcQr = $("arc-qr-preview");
  if (arcQr) {
    qrToCanvas(arcQr, "https://devansh1723.github.io/my-phishing-site/", 74);
  }

  document.querySelectorAll(".copy-browser-url[data-copy-url]").forEach((btn) => {
    const originalText = btn.textContent || "Copy URL";
    btn.addEventListener("click", async () => {
      const url = btn.dataset.copyUrl || "chrome://extensions";
      try {
        await navigator.clipboard.writeText(url);
        btn.textContent = "Copied!";
        window.setTimeout(() => {
          btn.textContent = originalText;
        }, 1600);
      } catch {
        btn.textContent = url;
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  seedInitialData();
  initMotionsAndParallax();
  initDownloadsSection();
  initHeroShowcase();
  initSandbox();
  initCameraScanner();
  initReplica();
  initInstallModal();
});
})();
