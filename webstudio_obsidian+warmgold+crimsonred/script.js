(() => {
  "use strict";

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let isReducedMotion = reducedMotionQuery.matches;

  /* -----------------------------------------------------------
   * 1. Rain Streak Canvas Overlay (synchronous initial draw)
   * --------------------------------------------------------- */
  const rainCanvas = document.getElementById("rain-canvas");
  const rainCtx = rainCanvas ? rainCanvas.getContext("2d") : null;
  const logicalSize = 240;

  const rainStreaks = [
    { x: 24, y: 12, len: 74, w: 1.4, alpha: 0.42, speed: 58 },
    { x: 41, y: 64, len: 108, w: 1.8, alpha: 0.62, speed: 74 },
    { x: 56, y: 138, len: 68, w: 1.3, alpha: 0.45, speed: 62 },
    { x: 72, y: 26, len: 122, w: 2.1, alpha: 0.72, speed: 86 },
    { x: 86, y: 92, len: 84, w: 1.5, alpha: 0.52, speed: 68 },
    { x: 96, y: 4, len: 146, w: 2.5, alpha: 0.88, speed: 94 },
    { x: 108, y: 52, len: 112, w: 2.0, alpha: 0.78, speed: 82 },
    { x: 118, y: 124, len: 92, w: 1.7, alpha: 0.58, speed: 71 },
    { x: 129, y: 18, len: 152, w: 2.4, alpha: 0.84, speed: 92 },
    { x: 141, y: 78, len: 102, w: 1.9, alpha: 0.68, speed: 79 },
    { x: 152, y: 146, len: 76, w: 1.5, alpha: 0.54, speed: 64 },
    { x: 164, y: 34, len: 132, w: 2.2, alpha: 0.8, speed: 88 },
    { x: 175, y: 108, len: 86, w: 1.6, alpha: 0.6, speed: 72 },
    { x: 188, y: 42, len: 116, w: 1.8, alpha: 0.66, speed: 80 },
    { x: 202, y: 156, len: 64, w: 1.4, alpha: 0.48, speed: 60 },
    { x: 214, y: 24, len: 96, w: 1.6, alpha: 0.55, speed: 70 },
    { x: 226, y: 88, len: 72, w: 1.3, alpha: 0.4, speed: 56 }
  ];

  function setupRainCanvasScale() {
    if (!rainCanvas || !rainCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    rainCanvas.width = logicalSize * dpr;
    rainCanvas.height = logicalSize * dpr;
    rainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawRainFrame(elapsedSeconds) {
    if (!rainCtx) return;
    rainCtx.clearRect(0, 0, logicalSize, logicalSize);

    for (let i = 0; i < rainStreaks.length; i += 1) {
      const s = rainStreaks[i];
      const totalSpan = logicalSize + s.len;
      const offsetY = ((s.y + elapsedSeconds * s.speed) % totalSpan) - s.len;

      const grad = rainCtx.createLinearGradient(0, offsetY, 0, offsetY + s.len);
      grad.addColorStop(0, "rgba(255, 250, 240, 0)");
      grad.addColorStop(0.22, `rgba(255, 250, 240, ${s.alpha * 0.72})`);
      grad.addColorStop(0.68, `rgba(255, 252, 246, ${s.alpha})`);
      grad.addColorStop(1, "rgba(255, 250, 240, 0)");

      rainCtx.fillStyle = grad;
      rainCtx.fillRect(s.x, offsetY, s.w, s.len);
    }
  }

  setupRainCanvasScale();
  drawRainFrame(0);

  /* -----------------------------------------------------------
   * 2. Pointer Iris Parallax + Rain Animation Loop
   * --------------------------------------------------------- */
  const heroSection = document.getElementById("hero");
  const eyeFrame = document.getElementById("eye-frame");
  const eyePhoto = document.getElementById("eye-photo");

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let animFrameId = 0;
  const startTime = performance.now();

  if (heroSection) {
    heroSection.addEventListener("pointermove", (event) => {
      if (isReducedMotion || !eyeFrame) return;
      const rect = eyeFrame.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const normX = Math.max(-1, Math.min(1, (event.clientX - centerX) / 420));
      const normY = Math.max(-1, Math.min(1, (event.clientY - centerY) / 320));
      targetX = normX;
      targetY = normY;
    });

    heroSection.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
    });
  }

  function tickHero(now) {
    if (isReducedMotion) {
      animFrameId = 0;
      return;
    }

    const elapsedSeconds = (now - startTime) / 1000;
    drawRainFrame(elapsedSeconds);

    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    if (eyeFrame && eyePhoto) {
      const tiltY = (currentX * 3.5).toFixed(3);
      const tiltX = (-currentY * 3.5).toFixed(3);
      const shiftX = (currentX * 7).toFixed(2);
      const shiftY = (currentY * 5).toFixed(2);
      eyeFrame.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      eyePhoto.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0) scale(1.08)`;
    }

    animFrameId = window.requestAnimationFrame(tickHero);
  }

  function syncMotionPreference() {
    isReducedMotion = reducedMotionQuery.matches;
    if (isReducedMotion) {
      if (animFrameId) {
        window.cancelAnimationFrame(animFrameId);
        animFrameId = 0;
      }
      if (eyeFrame && eyePhoto) {
        eyeFrame.style.transform = "";
        eyePhoto.style.transform = "scale(1.08)";
      }
      drawRainFrame(0);
    } else if (!animFrameId) {
      animFrameId = window.requestAnimationFrame(tickHero);
    }
  }

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", syncMotionPreference);
  }
  syncMotionPreference();

  /* -----------------------------------------------------------
   * 3. Work Filter Tabs
   * --------------------------------------------------------- */
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  const workCards = Array.from(document.querySelectorAll(".work-card"));
  const worksEmpty = document.getElementById("works-empty");
  const worksResetBtn = document.getElementById("works-reset");

  function applyWorkFilter(category) {
    let visibleCount = 0;

    filterTabs.forEach((tab) => {
      const isMatch = tab.dataset.filter === category;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", isMatch ? "true" : "false");
    });

    workCards.forEach((card) => {
      const matches = category === "all" || card.dataset.category === category;
      card.hidden = !matches;
      if (matches) {
        visibleCount += 1;
        card.classList.add("is-visible");
      }
    });

    if (worksEmpty) {
      worksEmpty.hidden = visibleCount > 0;
    }
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      applyWorkFilter(tab.dataset.filter || "all");
    });
  });

  if (worksResetBtn) {
    worksResetBtn.addEventListener("click", () => {
      applyWorkFilter("all");
    });
  }

  /* -----------------------------------------------------------
   * 4. Case Study Reader Modal
   * --------------------------------------------------------- */
  const projectNotes = {
    "monolith-press": {
      kicker: "01 / Identity · 2025",
      title: "Monolith Press",
      overview:
        "Complete editorial identity, specimen catalog, and print-to-web ordering system for a Zurich publisher focused on brutalist civic concrete.",
      direction:
        "Paired warm archival stone paper with single-weight tabular indices and rigid 12-column baseline grids so photographic plates breathe without decorative borders.",
      stack: ["Space Grotesk", "CSS Subgrid", "Static Specimen Builder", "Print PDF Pipeline"],
      metrics: [
        { label: "Edition pre-orders", value: "+64% vs 2024 release" },
        { label: "Catalog load time", value: "380ms median LCP" }
      ]
    },
    "kuroda-sound": {
      kicker: "02 / Interactive · 2025",
      title: "Kuroda Sound",
      overview:
        "Browser-based spatial instrument archive and acoustic field map built for Tokyo composer and sound designer Kenji Kuroda.",
      direction:
        "Designed an obsidian listening stage where pointer velocity drives stereo resonance while keeping playback telemetry legible in tabular monospace.",
      stack: ["WebAudio API", "GLSL Fragment Shaders", "Canvas 2D", "Zero-dependency Vanilla JS"],
      metrics: [
        { label: "Synthesis stability", value: "60fps on mobile Safari" },
        { label: "Average listen depth", value: "6.4 tracks per visit" }
      ]
    },
    "nocturne-pavilion": {
      kicker: "03 / Exhibition · 2024",
      title: "Nocturne Pavilion",
      overview:
        "Reactive architectural facade and pocket web guide commissioned for a six-week nocturnal light residency in Basel.",
      direction:
        "Restricted the room palette to deep charcoal, tungsten amber, and signal crimson so visitors' eyes stayed dark-adapted between exterior installations.",
      stack: ["DMX WebSocket Bridge", "Offline Service Worker", "Bilingual Typography", "SVG Floorplan"],
      metrics: [
        { label: "Gallery attendance", value: "18,400 visitors" },
        { label: "Companion adoption", value: "71% QR scan rate" }
      ]
    },
    "vesper-labs": {
      kicker: "04 / Interactive · 2024",
      title: "Vesper Labs",
      overview:
        "Live shader workbench and product launch system showcasing real-time GPU material presets directly inside the marketing fold.",
      direction:
        "Replaced static render galleries with inspectable parameter sliders and live frame-budget readouts so technical buyers test optical behavior immediately.",
      stack: ["WebGL2", "Uniform Inspector", "Custom Pointer Physics", "Accessible Tabs"],
      metrics: [
        { label: "Median session", value: "4.8 minutes" },
        { label: "Demo-to-trial conversion", value: "19.2% qualified" }
      ]
    }
  };

  const modalBackdrop = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalOverview = document.getElementById("modal-overview");
  const modalDirection = document.getElementById("modal-direction");
  const modalStack = document.getElementById("modal-stack");
  const modalMetrics = document.getElementById("modal-metrics");
  let lastTriggerBtn = null;

  function openProjectModal(projectId, triggerEl) {
    const data = projectNotes[projectId];
    if (!data || !modalBackdrop) return;

    lastTriggerBtn = triggerEl || null;
    if (modalKicker) modalKicker.textContent = data.kicker;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalOverview) modalOverview.textContent = data.overview;
    if (modalDirection) modalDirection.textContent = data.direction;

    if (modalStack) {
      modalStack.innerHTML = "";
      data.stack.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        modalStack.appendChild(li);
      });
    }

    if (modalMetrics) {
      modalMetrics.innerHTML = "";
      data.metrics.forEach((metric) => {
        const wrapper = document.createElement("div");
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = metric.label;
        dd.textContent = metric.value;
        wrapper.appendChild(dt);
        wrapper.appendChild(dd);
        modalMetrics.appendChild(wrapper);
      });
    }

    modalBackdrop.hidden = false;
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    if (lastTriggerBtn && typeof lastTriggerBtn.focus === "function") {
      lastTriggerBtn.focus();
    }
  }

  document.querySelectorAll(".work-open").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.dataset.project, btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
    }
  });

  /* -----------------------------------------------------------
   * 5. Studio Brief Builder + localStorage Persistence
   * --------------------------------------------------------- */
  const DRAFT_KEY = "fromzero_brief_draft_v1";
  const briefForm = document.getElementById("brief-form");
  const briefConfirmation = document.getElementById("brief-confirmation");
  const confirmSummary = document.getElementById("confirm-summary");
  const resetBriefBtn = document.getElementById("reset-brief-btn");
  const formError = document.getElementById("form-error");
  const draftStatus = document.getElementById("draft-status");

  const disciplineBtns = Array.from(document.querySelectorAll(".chip-btn"));
  const budgetBtns = Array.from(document.querySelectorAll(".budget-btn"));
  const emailInput = document.getElementById("brief-email");
  const timelineInput = document.getElementById("brief-timeline");
  const notesInput = document.getElementById("brief-notes");

  const briefState = {
    disciplines: [],
    budget: "",
    email: "",
    timeline: "",
    notes: ""
  };

  function persistDraft() {
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(briefState));
      if (draftStatus) {
        draftStatus.textContent = "Draft saved locally";
      }
    } catch (_err) {
      if (draftStatus) {
        draftStatus.textContent = "Local draft unavailable";
      }
    }
  }

  function renderBriefControls() {
    disciplineBtns.forEach((btn) => {
      const selected = briefState.disciplines.includes(btn.dataset.discipline);
      btn.setAttribute("aria-pressed", selected ? "true" : "false");
    });

    budgetBtns.forEach((btn) => {
      const checked = briefState.budget === btn.dataset.budget;
      btn.setAttribute("aria-checked", checked ? "true" : "false");
    });

    if (emailInput) emailInput.value = briefState.email;
    if (timelineInput) timelineInput.value = briefState.timeline;
    if (notesInput) notesInput.value = briefState.notes;
  }

  function restoreDraft() {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.disciplines)) {
        briefState.disciplines = parsed.disciplines;
      }
      if (typeof parsed.budget === "string") briefState.budget = parsed.budget;
      if (typeof parsed.email === "string") briefState.email = parsed.email;
      if (typeof parsed.timeline === "string") briefState.timeline = parsed.timeline;
      if (typeof parsed.notes === "string") briefState.notes = parsed.notes;
      renderBriefControls();
    } catch (_err) {
      /* ignore malformed storage */
    }
  }

  disciplineBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.discipline;
      if (!name) return;
      const idx = briefState.disciplines.indexOf(name);
      if (idx >= 0) {
        briefState.disciplines.splice(idx, 1);
      } else {
        briefState.disciplines.push(name);
      }
      renderBriefControls();
      persistDraft();
    });
  });

  budgetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      briefState.budget = btn.dataset.budget || "";
      renderBriefControls();
      persistDraft();
    });
  });

  [
    [emailInput, "email"],
    [timelineInput, "timeline"],
    [notesInput, "notes"]
  ].forEach(([el, key]) => {
    if (!el) return;
    el.addEventListener("input", () => {
      briefState[key] = el.value;
      persistDraft();
    });
  });

  if (briefForm) {
    briefForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (formError) {
        formError.hidden = true;
        formError.textContent = "";
      }

      const emailVal = (emailInput ? emailInput.value : "").trim();
      const timelineVal = (timelineInput ? timelineInput.value : "").trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      if (briefState.disciplines.length === 0) {
        if (formError) {
          formError.textContent = "Select at least one discipline before transmitting.";
          formError.hidden = false;
        }
        if (disciplineBtns[0]) disciplineBtns[0].focus();
        return;
      }

      if (!briefState.budget) {
        if (formError) {
          formError.textContent = "Select a target budget scope.";
          formError.hidden = false;
        }
        if (budgetBtns[0]) budgetBtns[0].focus();
        return;
      }

      if (!emailValid) {
        if (formError) {
          formError.textContent = "Enter a valid work email address.";
          formError.hidden = false;
        }
        if (emailInput) emailInput.focus();
        return;
      }

      if (!timelineVal) {
        if (formError) {
          formError.textContent = "Enter a target launch window.";
          formError.hidden = false;
        }
        if (timelineInput) timelineInput.focus();
        return;
      }

      if (confirmSummary) {
        const list = briefState.disciplines.join(", ");
        confirmSummary.textContent = `Logged ${list} (${briefState.budget}) for ${emailVal} targeting ${timelineVal}. Expect a studio response within 48 hours.`;
      }

      briefForm.hidden = true;
      if (briefConfirmation) {
        briefConfirmation.hidden = false;
      }
      try {
        window.localStorage.removeItem(DRAFT_KEY);
      } catch (_err) {
        /* ignore */
      }
    });
  }

  if (resetBriefBtn && briefForm && briefConfirmation) {
    resetBriefBtn.addEventListener("click", () => {
      briefState.disciplines = [];
      briefState.budget = "";
      briefState.email = "";
      briefState.timeline = "";
      briefState.notes = "";
      renderBriefControls();
      briefConfirmation.hidden = true;
      briefForm.hidden = false;
      if (formError) formError.hidden = true;
      if (draftStatus) draftStatus.textContent = "Ready for new brief";
    });
  }

  restoreDraft();

  /* -----------------------------------------------------------
   * 6. Scroll Reveal Observer
   * --------------------------------------------------------- */
  const revealTargets = Array.from(document.querySelectorAll(".reveal"));

  function revealAboveFold() {
    const thresholdY = window.innerHeight * 0.92;
    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        el.classList.add("is-visible");
      }
    });
  }

  if (isReducedMotion || typeof IntersectionObserver === "undefined") {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    window.requestAnimationFrame(revealAboveFold);

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }
})();
