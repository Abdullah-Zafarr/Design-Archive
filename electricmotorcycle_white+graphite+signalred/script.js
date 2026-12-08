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


})();
