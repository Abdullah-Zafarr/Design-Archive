/**
 * Vesper UI Controller
 * Wires header navigation, Interactive Presence Bench, telemetry readout,
 * filterable motion systems ledger, commission form persistence, and scroll reveals.
 */
(function () {
  "use strict";

  const DRAFT_STORAGE_KEY = "vesper_commission_draft_v1";

  function initHeader() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    function updateScroll() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 28);
    }

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    if (toggle && drawer) {
      function setDrawer(open) {
        toggle.setAttribute("aria-expanded", String(open));
        drawer.hidden = !open;
      }

      toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        setDrawer(!isOpen);
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setDrawer(false));
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
          setDrawer(false);
          toggle.focus();
        }
      });
    }
  }

  function initBenchAndTelemetry() {
    const engine = window.vesperEngine;
    const ctrlTurb = document.getElementById("ctrl-turbulence");
    const outTurb = document.getElementById("out-turbulence");
    const ctrlDamp = document.getElementById("ctrl-damping");
    const outDamp = document.getElementById("out-damping");
    const ctrlDens = document.getElementById("ctrl-density");
    const outDens = document.getElementById("out-density");
    const resetBtn = document.getElementById("bench-reset");
    const presetBtns = Array.from(document.querySelectorAll(".preset-btn"));

    const telPointer = document.getElementById("tel-pointer");
    const telVelocity = document.getElementById("tel-velocity");
    const telScroll = document.getElementById("tel-scroll");
    const telDwell = document.getElementById("tel-dwell");
    const telParticles = document.getElementById("tel-particles");
    const telFps = document.getElementById("tel-fps");
    const telMode = document.getElementById("telemetry-mode");

    if (!engine) return;

    function syncOutputs() {
      const s = engine.getState();
      if (ctrlTurb && outTurb) {
        ctrlTurb.value = s.turbulence.toFixed(2);
        outTurb.textContent = s.turbulence.toFixed(2);
      }
      if (ctrlDamp && outDamp) {
        ctrlDamp.value = s.damping.toFixed(2);
        outDamp.textContent = s.damping.toFixed(2);
      }
      if (ctrlDens && outDens) {
        ctrlDens.value = String(s.density);
        outDens.textContent = `${s.density.toLocaleString("en-US")} pts`;
      }
      if (telParticles) {
        telParticles.textContent = `${s.density.toLocaleString("en-US")} pts`;
      }
      presetBtns.forEach((btn) => {
        const active = btn.dataset.palette === s.palette;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    if (ctrlTurb) {
      ctrlTurb.addEventListener("input", () => {
        const val = engine.setTurbulence(ctrlTurb.value);
        if (outTurb) outTurb.textContent = val.toFixed(2);
      });
    }

    if (ctrlDamp) {
      ctrlDamp.addEventListener("input", () => {
        const val = engine.setDamping(ctrlDamp.value);
        if (outDamp) outDamp.textContent = val.toFixed(2);
      });
    }

    if (ctrlDens) {
      ctrlDens.addEventListener("input", () => {
        const actual = engine.setDensity(ctrlDens.value);
        const formatted = `${actual.toLocaleString("en-US")} pts`;
        if (outDens) outDens.textContent = formatted;
        if (telParticles) telParticles.textContent = formatted;
      });
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const palette = btn.dataset.palette;
        if (!palette) return;
        engine.setPalette(palette);
        syncOutputs();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        engine.setTurbulence(1.0);
        engine.setDamping(0.08);
        engine.setDensity(5000);
        engine.setPalette("mint-indigo");
        syncOutputs();
      });
    }

    function formatSigned(num) {
      const sign = num >= 0 ? "+" : "-";
      return `${sign}${Math.abs(num).toFixed(3)}`;
    }

    function updateTelemetry() {
      const s = engine.getState();
      const p = s.presence;
      if (telPointer) {
        telPointer.textContent = `${formatSigned(p.x)}, ${formatSigned(p.y)}`;
      }
      if (telVelocity) {
        telVelocity.textContent = `${p.speed.toLocaleString("en-US")} px/s`;
      }
      if (telScroll) {
        telScroll.textContent = `${(p.scroll * 100).toFixed(1)}%`;
      }
      if (telDwell) {
        telDwell.textContent = `${p.dwellSeconds.toFixed(1)} s`;
      }
      if (telFps) {
        telFps.textContent = s.reducedMotion ? "Static" : `${s.fps} fps`;
      }
      if (telMode) {
        telMode.textContent = s.reducedMotion ? "Reduced motion static" : "60 fps canvas";
      }
    }

    syncOutputs();
    updateTelemetry();
    window.setInterval(updateTelemetry, 90);
  }

  function initSystemsLedger() {
    const tabs = Array.from(document.querySelectorAll(".filter-tab"));
    const items = Array.from(document.querySelectorAll(".ledger-item"));
    const emptyBox = document.getElementById("ledger-empty");
    const clearBtn = document.getElementById("ledger-clear-filter");
    const triggers = Array.from(document.querySelectorAll(".ledger-trigger"));

    function applyFilter(category) {
      let visibleCount = 0;

      tabs.forEach((tab) => {
        const active = tab.dataset.filter === category;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });

      items.forEach((item) => {
        const match = category === "all" || item.dataset.category === category;
        item.hidden = !match;
        if (match) visibleCount++;
      });

      if (emptyBox) {
        emptyBox.hidden = visibleCount > 0;
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        applyFilter(tab.dataset.filter || "all");
      });

      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const dir = e.key === "ArrowRight" ? 1 : -1;
          const next = (index + dir + tabs.length) % tabs.length;
          tabs[next].focus();
          applyFilter(tabs[next].dataset.filter || "all");
        }
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => applyFilter("all"));
    }

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;

        const indicator = trigger.querySelector(".ledger-toggle");
        if (indicator) {
          indicator.textContent = isOpen ? "+" : "\u2212";
        }
      });
    });
  }

  function initCommissionForm() {
    const form = document.getElementById("commission-form");
    const confirmBox = document.getElementById("form-confirmation");
    const confirmSummary = document.getElementById("confirm-summary");
    const confirmDetails = document.getElementById("confirm-details");
    const resetBtn = document.getElementById("form-reset");
    const clearDraftBtn = document.getElementById("form-clear-draft");
    const draftStatus = document.getElementById("draft-status");

    if (!form) return;

    const nameEl = document.getElementById("client-name");
    const emailEl = document.getElementById("client-email");
    const scopeEl = document.getElementById("layer-scope");
    const stackEl = document.getElementById("target-stack");
    const briefEl = document.getElementById("project-brief");

    const errName = document.getElementById("err-name");
    const errEmail = document.getElementById("err-email");
    const errBrief = document.getElementById("err-brief");

    function setError(input, errEl, msg) {
      if (!input || !errEl) return;
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      errEl.textContent = msg;
    }

    function saveDraft() {
      const payload = {
        name: nameEl ? nameEl.value : "",
        email: emailEl ? emailEl.value : "",
        scope: scopeEl ? scopeEl.value : "Hero Particle Field",
        stack: stackEl ? stackEl.value : "60 fps Canvas 2D",
        brief: briefEl ? briefEl.value : ""
      };
      try {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
        if (draftStatus) {
          const hasText = payload.name || payload.email || payload.brief;
          draftStatus.textContent = hasText ? "Draft saved locally" : "";
        }
      } catch (_) {
        // Storage unavailable
      }
    }

    function restoreDraft() {
      try {
        const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
        if (!raw) return;
        const data = JSON.parse(raw);
        if (nameEl && data.name) nameEl.value = data.name;
        if (emailEl && data.email) emailEl.value = data.email;
        if (scopeEl && data.scope) scopeEl.value = data.scope;
        if (stackEl && data.stack) stackEl.value = data.stack;
        if (briefEl && data.brief) briefEl.value = data.brief;
        if (draftStatus && (data.name || data.email || data.brief)) {
          draftStatus.textContent = "Draft restored";
        }
      } catch (_) {
        // Ignore malformed storage
      }
    }

    function clearDraft() {
      try {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch (_) {
        // Ignore
      }
      if (draftStatus) draftStatus.textContent = "";
    }

    [nameEl, emailEl, scopeEl, stackEl, briefEl].forEach((el) => {
      if (!el) return;
      el.addEventListener("input", () => {
        if (el === nameEl) setError(nameEl, errName, "");
        if (el === emailEl) setError(emailEl, errEmail, "");
        if (el === briefEl) setError(briefEl, errBrief, "");
        saveDraft();
      });
      el.addEventListener("change", saveDraft);
    });

    if (clearDraftBtn) {
      clearDraftBtn.addEventListener("click", () => {
        form.reset();
        setError(nameEl, errName, "");
        setError(emailEl, errEmail, "");
        setError(briefEl, errBrief, "");
        clearDraft();
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameVal = nameEl ? nameEl.value.trim() : "";
      const emailVal = emailEl ? emailEl.value.trim() : "";
      const briefVal = briefEl ? briefEl.value.trim() : "";
      const scopeVal = scopeEl ? scopeEl.value : "";
      const stackVal = stackEl ? stackEl.value : "";

      let valid = true;
      let firstInvalid = null;

      if (nameVal.length < 2) {
        setError(nameEl, errName, "Enter your name (at least 2 characters).");
        valid = false;
        firstInvalid = firstInvalid || nameEl;
      } else {
        setError(nameEl, errName, "");
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal);
      if (!emailOk) {
        setError(emailEl, errEmail, "Enter a valid work email address.");
        valid = false;
        firstInvalid = firstInvalid || emailEl;
      } else {
        setError(emailEl, errEmail, "");
      }

      if (briefVal.length < 12) {
        setError(briefEl, errBrief, "Provide at least 12 characters describing your motion brief.");
        valid = false;
        firstInvalid = firstInvalid || briefEl;
      } else {
        setError(briefEl, errBrief, "");
      }

      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const refId = `VSP-${String(Math.floor(1000 + Math.random() * 9000))}`;
      if (confirmSummary) {
        confirmSummary.textContent = `Logged request ${refId} for ${nameVal}. Prototype scope notes will be sent to ${emailVal}.`;
      }
      if (confirmDetails) {
        confirmDetails.innerHTML = "";
        [
          ["Reference", refId],
          ["Scope", scopeVal],
          ["Surface", stackVal]
        ].forEach(([label, val]) => {
          const row = document.createElement("div");
          const dt = document.createElement("dt");
          dt.textContent = label;
          const dd = document.createElement("dd");
          dd.textContent = val;
          row.appendChild(dt);
          row.appendChild(dd);
          confirmDetails.appendChild(row);
        });
      }

      clearDraft();
      form.hidden = true;
      if (confirmBox) confirmBox.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        setError(nameEl, errName, "");
        setError(emailEl, errEmail, "");
        setError(briefEl, errBrief, "");
        clearDraft();
        if (confirmBox) confirmBox.hidden = true;
        form.hidden = false;
        if (nameEl) nameEl.focus();
      });
    }

    restoreDraft();
  }

  function initRevealObserver() {
    const items = Array.from(document.querySelectorAll(".reveal"));
    if (!items.length) return;

    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    window.requestAnimationFrame(() => {
      const foldThreshold = window.innerHeight * 0.92;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
      );

      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= foldThreshold) {
          el.classList.add("is-visible");
        } else {
          observer.observe(el);
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initBenchAndTelemetry();
    initSystemsLedger();
    initCommissionForm();
    initRevealObserver();
  });
})();
