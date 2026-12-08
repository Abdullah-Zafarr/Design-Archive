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


})();
