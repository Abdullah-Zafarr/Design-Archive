(() => {
  "use strict";

  const SPEC_STORAGE_KEY = "vanta_build_specs_v1";
  const DRAFT_STORAGE_KEY = "vanta_track_draft_v1";

  const MODELS = {
    "r1": {
      name: "VANTA R1",
      price: 34800,
      zeroHundred: "2.6 s",
      peakKw: 165,
      wltpKm: 310,
      baseTorque: 215,
      noiseCeiling: 68.4,
      summary: "Single-stage helical drive eliminates gear lash and exhaust resonance across the speed band."
    },
    "r1-track": {
      name: "VANTA R1 Track",
      price: 41500,
      zeroHundred: "2.4 s",
      peakKw: 182,
      wltpKm: 275,
      baseTorque: 238,
      noiseCeiling: 70.1,
      summary: "Carbon wheelset, higher thermal inverter ceiling, and telemetry-logged suspension dampers."
    },
    "corsa": {
      name: "VANTA Corsa",
      price: 48900,
      zeroHundred: "2.2 s",
      peakKw: 198,
      wltpKm: 250,
      baseTorque: 260,
      noiseCeiling: 71.0,
      summary: "Homologated titanium hardware, dual-radiator pack cooling, and race-mapped axial-flux torque."
    }
  };

  const FINISH_OPTIONS = {
    "Chalk White": { surcharge: 0 },
    "Raw Carbon": { surcharge: 1800 },
    "Tunnel Silver": { surcharge: 950 }
  };

  const CHART = {
    xMin: 40,
    xMax: 536,
    yTop: 30,
    yBottom: 180
  };

  let activeModelKey = "r1";
  let activeFinish = "Chalk White";
  let currentSpeed = 120;
  let savedSpecs = [];
  let lastTriggerEl = null;

  // Safe localStorage helpers
  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private-mode restriction
    }
  }

  function formatEuro(amount) {
    return "€" + Number(amount).toLocaleString("en-IE");
  }

  // DOM References
  const siteHeader = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const modelTabs = Array.from(document.querySelectorAll(".model-tab"));
  const finishChips = Array.from(document.querySelectorAll(".finish-chip"));
  const telemetryPanel = document.getElementById("telemetryPanel");
  const modelSummaryCopy = document.getElementById("modelSummaryCopy");
  const activeBuildLabel = document.getElementById("activeBuildLabel");
  const saveSpecBtn = document.getElementById("saveSpecBtn");
  const specLiveRegion = document.getElementById("specLiveRegion");

  const speedScrubber = document.getElementById("speedScrubber");
  const scrubSpeedReadout = document.getElementById("scrubSpeedReadout");
  const torqueCurve = document.getElementById("torqueCurve");
  const noiseCurve = document.getElementById("noiseCurve");
  const laserCursor = document.getElementById("laserCursor");
  const torqueMarker = document.getElementById("torqueMarker");
  const noiseMarker = document.getElementById("noiseMarker");

  const readoutZeroHundred = document.getElementById("readoutZeroHundred");
  const readoutPeakKw = document.getElementById("readoutPeakKw");
  const readoutAcousticDb = document.getElementById("readoutAcousticDb");
  const readoutWltpKm = document.getElementById("readoutWltpKm");

  const openSpecDrawerBtn = document.getElementById("openSpecDrawerBtn");
  const closeSpecDrawerBtn = document.getElementById("closeSpecDrawerBtn");
  const specDrawer = document.getElementById("specDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const specDrawerBody = document.getElementById("specDrawerBody");
  const specDrawerTotal = document.getElementById("specDrawerTotal");
  const specCountBadge = document.getElementById("specCountBadge");
  const clearSpecsBtn = document.getElementById("clearSpecsBtn");
  const proceedToTrackBtn = document.getElementById("proceedToTrackBtn");

  const trackBookingForm = document.getElementById("trackBookingForm");
  const bookingVenue = document.getElementById("bookingVenue");
  const bookingModel = document.getElementById("bookingModel");
  const bookingLicense = document.getElementById("bookingLicense");
  const bookingDate = document.getElementById("bookingDate");
  const riderName = document.getElementById("riderName");
  const riderEmail = document.getElementById("riderEmail");
  const bookingError = document.getElementById("bookingError");
  const trackPassConfirm = document.getElementById("trackPassConfirm");
  const passRiderName = document.getElementById("passRiderName");
  const passCode = document.getElementById("passCode");
  const passVenue = document.getElementById("passVenue");
  const passModel = document.getElementById("passModel");
  const passLicense = document.getElementById("passLicense");
  const passDate = document.getElementById("passDate");
  const passEmail = document.getElementById("passEmail");
  const printPassBtn = document.getElementById("printPassBtn");
  const resetBookingBtn = document.getElementById("resetBookingBtn");

  // Telemetry math for torque (Nm) and acoustic dB across 0..200 km/h
  function computeTorqueNm(model, speed) {
    const t = speed / 200;
    // Flat axial-flux plateau up to ~110 km/h, then smooth power-limited taper
    const plateau = speed <= 110 ? 1 : 1 - Math.pow((speed - 110) / 90, 1.55) * 0.34;
    const launchBoost = 0.94 + Math.min(speed / 35, 1) * 0.06 - t * 0.02;
    return model.baseTorque * plateau * launchBoost;
  }

  function computeAcousticDb(model, speed) {
    const t = speed / 200;
    const baseAmbient = 31.8;
    const span = model.noiseCeiling - baseAmbient;
    return baseAmbient + span * Math.pow(t, 0.88);
  }

  function mapX(speed) {
    return CHART.xMin + (speed / 200) * (CHART.xMax - CHART.xMin);
  }

  function mapTorqueY(torqueNm) {
    const normalized = Math.max(0, Math.min(1, (torqueNm - 110) / 160));
    return CHART.yBottom - normalized * (CHART.yBottom - CHART.yTop);
  }

  function mapNoiseY(db) {
    const normalized = Math.max(0, Math.min(1, (db - 28) / 48));
    return CHART.yBottom - normalized * (CHART.yBottom - CHART.yTop);
  }

  function renderTelemetry() {
    const model = MODELS[activeModelKey];
    const torquePts = [];
    const noisePts = [];

    for (let s = 0; s <= 200; s += 10) {
      const x = mapX(s).toFixed(1);
      const ty = mapTorqueY(computeTorqueNm(model, s)).toFixed(1);
      const ny = mapNoiseY(computeAcousticDb(model, s)).toFixed(1);
      torquePts.push((s === 0 ? "M" : "L") + x + " " + ty);
      noisePts.push((s === 0 ? "M" : "L") + x + " " + ny);
    }

    torqueCurve.setAttribute("d", torquePts.join(" "));
    noiseCurve.setAttribute("d", noisePts.join(" "));

    const cursorX = mapX(currentSpeed).toFixed(1);
    const activeTorqueY = mapTorqueY(computeTorqueNm(model, currentSpeed)).toFixed(1);
    const activeDb = computeAcousticDb(model, currentSpeed);
    const activeNoiseY = mapNoiseY(activeDb).toFixed(1);

    laserCursor.setAttribute("x1", cursorX);
    laserCursor.setAttribute("x2", cursorX);
    torqueMarker.setAttribute("cx", cursorX);
    torqueMarker.setAttribute("cy", activeTorqueY);
    noiseMarker.setAttribute("cx", cursorX);
    noiseMarker.setAttribute("cy", activeNoiseY);

    scrubSpeedReadout.textContent = currentSpeed + " km/h";
    readoutZeroHundred.textContent = model.zeroHundred;
    readoutPeakKw.textContent = model.peakKw + " kW";
    readoutAcousticDb.textContent = activeDb.toFixed(1) + " dB";
    readoutWltpKm.textContent = model.wltpKm + " km";
    modelSummaryCopy.textContent = model.summary;
  }

  function getActivePrice() {
    const base = MODELS[activeModelKey].price;
    const surcharge = FINISH_OPTIONS[activeFinish] ? FINISH_OPTIONS[activeFinish].surcharge : 0;
    return base + surcharge;
  }

  function renderBuildSummary() {
    const model = MODELS[activeModelKey];
    activeBuildLabel.textContent = model.name + " · " + activeFinish + " · " + formatEuro(getActivePrice());
  }

  function selectModelTab(tabEl, focusTab) {
    const key = tabEl.getAttribute("data-model");
    if (!MODELS[key]) return;
    activeModelKey = key;

    modelTabs.forEach((btn) => {
      const selected = btn === tabEl;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.setAttribute("tabindex", selected ? "0" : "-1");
    });

    telemetryPanel.setAttribute("aria-labelledby", tabEl.id);
    if (focusTab) {
      tabEl.focus();
    }
    renderBuildSummary();
    renderTelemetry();
  }

  modelTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectModelTab(tab, false));

    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        nextIndex = (index + 1) % modelTabs.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        nextIndex = (index - 1 + modelTabs.length) % modelTabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = modelTabs.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        selectModelTab(modelTabs[nextIndex], true);
      }
    });
  });

  finishChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const finish = chip.getAttribute("data-finish");
      if (!FINISH_OPTIONS[finish]) return;
      activeFinish = finish;

      finishChips.forEach((btn) => {
        const pressed = btn === chip;
        btn.classList.toggle("is-active", pressed);
        btn.setAttribute("aria-pressed", pressed ? "true" : "false");
      });

      renderBuildSummary();
    });
  });

  speedScrubber.addEventListener("input", () => {
    currentSpeed = Number(speedScrubber.value);
    renderTelemetry();
  });

  // Build Spec Drawer
  function renderSpecDrawer() {
    specDrawerBody.innerHTML = "";

    if (savedSpecs.length === 0) {
      const empty = document.createElement("p");
      empty.className = "drawer-empty";
      empty.textContent = "No build specifications saved yet. Select a model and finish, then save your configuration.";
      specDrawerBody.appendChild(empty);
      specCountBadge.hidden = true;
      specCountBadge.textContent = "0";
      specDrawerTotal.textContent = "€0";
      return;
    }

    let total = 0;
    savedSpecs.forEach((item, idx) => {
      total += item.price;

      const row = document.createElement("div");
      row.className = "drawer-item";

      const info = document.createElement("div");
      const title = document.createElement("p");
      title.className = "drawer-item-title";
      title.textContent = item.modelName;

      const meta = document.createElement("p");
      meta.className = "drawer-item-meta";
      meta.textContent = item.finish + " · " + item.peakKw + " kW · " + item.zeroHundred;

      info.appendChild(title);
      info.appendChild(meta);

      const actions = document.createElement("div");
      actions.className = "drawer-item-actions";

      const price = document.createElement("span");
      price.className = "drawer-item-price";
      price.textContent = formatEuro(item.price);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "drawer-remove-btn";
      removeBtn.textContent = "Remove";
      removeBtn.setAttribute("aria-label", "Remove " + item.modelName + " " + item.finish);
      removeBtn.addEventListener("click", () => {
        savedSpecs.splice(idx, 1);
        writeStorage(SPEC_STORAGE_KEY, savedSpecs);
        renderSpecDrawer();
        specLiveRegion.textContent = "Removed " + item.modelName + " from Build Spec.";
      });

      actions.appendChild(price);
      actions.appendChild(removeBtn);

      row.appendChild(info);
      row.appendChild(actions);
      specDrawerBody.appendChild(row);
    });

    specCountBadge.hidden = false;
    specCountBadge.textContent = String(savedSpecs.length);
    specDrawerTotal.textContent = formatEuro(total);
  }

  function openSpecDrawer(trigger) {
    lastTriggerEl = trigger || document.activeElement;
    drawerBackdrop.hidden = false;
    specDrawer.hidden = false;
    closeSpecDrawerBtn.focus();
  }

  function closeSpecDrawer() {
    if (specDrawer.hidden) return;
    specDrawer.hidden = true;
    drawerBackdrop.hidden = true;
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  saveSpecBtn.addEventListener("click", () => {
    const model = MODELS[activeModelKey];
    const entry = {
      id: Date.now(),
      modelKey: activeModelKey,
      modelName: model.name,
      finish: activeFinish,
      peakKw: model.peakKw,
      zeroHundred: model.zeroHundred,
      price: getActivePrice()
    };
    savedSpecs.push(entry);
    writeStorage(SPEC_STORAGE_KEY, savedSpecs);
    renderSpecDrawer();
    specLiveRegion.textContent = "Saved " + entry.modelName + " (" + entry.finish + ") to Build Spec.";
  });

  openSpecDrawerBtn.addEventListener("click", () => openSpecDrawer(openSpecDrawerBtn));
  closeSpecDrawerBtn.addEventListener("click", closeSpecDrawer);
  drawerBackdrop.addEventListener("click", closeSpecDrawer);

  clearSpecsBtn.addEventListener("click", () => {
    savedSpecs = [];
    writeStorage(SPEC_STORAGE_KEY, savedSpecs);
    renderSpecDrawer();
    specLiveRegion.textContent = "Cleared all saved configurations.";
  });

  proceedToTrackBtn.addEventListener("click", () => {
    const chosenModel = savedSpecs.length > 0
      ? savedSpecs[savedSpecs.length - 1].modelName
      : MODELS[activeModelKey].name;
    const matchingOption = Array.from(bookingModel.options).find((opt) => opt.value.startsWith(chosenModel));
    if (matchingOption) {
      bookingModel.value = matchingOption.value;
      saveBookingDraft();
    }
    closeSpecDrawer();
    document.getElementById("test-rides").scrollIntoView({ behavior: "smooth" });
  });

  // Mobile Menu
  function closeMobileMenu(restoreFocus) {
    if (mobileDrawer.hidden) return;
    mobileDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) {
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener("click", () => {
    const isHidden = mobileDrawer.hidden;
    mobileDrawer.hidden = !isHidden;
    menuToggle.setAttribute("aria-expanded", isHidden ? "true" : "false");
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMobileMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!specDrawer.hidden) {
        closeSpecDrawer();
      } else if (!mobileDrawer.hidden) {
        closeMobileMenu(true);
      }
    }
  });

  // Track Session Form & Draft Persistence
  function saveBookingDraft() {
    writeStorage(DRAFT_STORAGE_KEY, {
      venue: bookingVenue.value,
      model: bookingModel.value,
      license: bookingLicense.value,
      date: bookingDate.value,
      name: riderName.value,
      email: riderEmail.value
    });
  }

  function restoreBookingDraft() {
    const draft = readStorage(DRAFT_STORAGE_KEY, null);
    if (!draft) return;
    if (draft.venue) bookingVenue.value = draft.venue;
    if (draft.model) bookingModel.value = draft.model;
    if (draft.license) bookingLicense.value = draft.license;
    if (draft.date) bookingDate.value = draft.date;
    if (draft.name) riderName.value = draft.name;
    if (draft.email) riderEmail.value = draft.email;
  }

  [bookingVenue, bookingModel, bookingLicense, bookingDate, riderName, riderEmail].forEach((field) => {
    field.addEventListener("input", saveBookingDraft);
    field.addEventListener("change", saveBookingDraft);
  });

  trackBookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    bookingError.hidden = true;
    bookingError.textContent = "";

    const nameVal = riderName.value.trim();
    const emailVal = riderEmail.value.trim();
    const dateVal = bookingDate.value;

    if (nameVal.length < 2) {
      bookingError.textContent = "Enter the rider full name to register a paddock slot.";
      bookingError.hidden = false;
      riderName.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      bookingError.textContent = "Enter a valid email address for paddock pass dispatch.";
      bookingError.hidden = false;
      riderEmail.focus();
      return;
    }

    if (!dateVal) {
      bookingError.textContent = "Select a preferred track session date.";
      bookingError.hidden = false;
      bookingDate.focus();
      return;
    }

    const codeSuffix = String(Math.floor(100 + Math.random() * 900));
    passRiderName.textContent = nameVal;
    passCode.textContent = "TRN-" + dateVal.slice(0, 4) + "-" + codeSuffix;
    passVenue.textContent = bookingVenue.value;
    passModel.textContent = bookingModel.value;
    passLicense.textContent = bookingLicense.value;
    passDate.textContent = dateVal;
    passEmail.textContent = emailVal;

    trackBookingForm.hidden = true;
    trackPassConfirm.hidden = false;
  });

  printPassBtn.addEventListener("click", () => {
    window.print();
  });

  resetBookingBtn.addEventListener("click", () => {
    trackPassConfirm.hidden = true;
    trackBookingForm.hidden = false;
    trackBookingForm.reset();
    writeStorage(DRAFT_STORAGE_KEY, null);
    bookingVenue.focus();
  });

  // Header Scroll & Scroll Reveal
  function updateHeaderScroll() {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 36);
  }

  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Initialize state
  savedSpecs = readStorage(SPEC_STORAGE_KEY, []);
  if (!Array.isArray(savedSpecs)) {
    savedSpecs = [];
  }
  restoreBookingDraft();
  renderBuildSummary();
  renderTelemetry();
  renderSpecDrawer();
})();
