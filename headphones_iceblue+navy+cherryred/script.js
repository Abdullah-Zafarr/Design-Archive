(() => {
  const EQ_PRESETS = {
    flat: {
      title: 'Reference Flat',
      delta: '±0.4 dB tolerance',
      note: 'Neutral closed-back studio target measured at 94 dB SPL with zero artificial mid-bass bloom.',
      points: [0.2, 0.4, 0.3, 0.0, -0.2, 0.0, 0.3, 0.1, -0.3, 0.6, 1.0, 0.4, -0.4],
    },
    sub: {
      title: 'Sub-Bass Studio',
      delta: '+5.8 dB low shelf',
      note: 'Extends sub-60 Hz weight for electronic arrangement and kick-bass phase checks without clouding vocals.',
      points: [5.2, 5.8, 4.4, 2.2, 0.6, 0.0, 0.0, 0.2, 0.5, 0.8, 0.6, 0.2, -0.5],
    },
    vocal: {
      title: 'Vocal Air',
      delta: '+4.4 dB presence',
      note: 'Lifts 2.5 kHz to 10 kHz harmonic clarity for dialogue editing, acoustic stems, and vocal comping.',
      points: [-1.5, -1.0, -0.4, 0.2, 0.8, 1.8, 3.2, 4.4, 3.8, 2.6, 3.4, 2.4, 1.0],
    },
    night: {
      title: 'Late Night',
      delta: 'Equal-loudness contour',
      note: 'Compensates bass body at quiet monitoring levels while smoothing upper treble above 8 kHz.',
      points: [2.8, 3.2, 2.0, 0.5, -0.8, -1.2, -0.6, 0.4, 1.0, -0.8, -2.4, -4.2, -5.8],
    },
  };

  const EDITIONS = {
    'chrome-cherry': {
      sku: 'HLC-01 · CHROME / CHERRY',
      name: 'Studio One, Chrome / Cherry',
      shortName: 'Chrome / Cherry',
      price: 490,
      desc: 'Mirror-finished cast aluminum yoke paired with cherry red memory-foam ear cushions and dual 50 mm beryllium drivers.',
      cushion: 'Cherry lambskin over slow-rebound foam',
      selectValue: 'Chrome / Cherry ($490)',
    },
    'brushed-navy': {
      sku: 'HLC-02 · BRUSHED NAVY',
      name: 'Studio One, Brushed Navy',
      shortName: 'Brushed Navy',
      price: 490,
      desc: 'Anodized deep navy aluminum housing with matte acoustic mesh and low-sheen perforated studio ear pads.',
      cushion: 'Perforated navy protein leatherette',
      selectValue: 'Brushed Navy ($490)',
    },
    'ice-silver': {
      sku: 'HLC-03 · ICE SILVER',
      name: 'Studio One, Ice Silver',
      shortName: 'Ice Silver',
      price: 510,
      desc: 'Bead-blasted silver chassis with frost acoustic suede cushions and a serialized studio calibration card.',
      cushion: 'Frost acoustic suede over memory core',
      selectValue: 'Ice Silver ($510)',
    },
  };

  const FREQ_X = [52, 95, 138, 183, 232, 286, 336, 371, 424, 480, 534, 578, 616];
  const ZERO_Y = 121;
  const PX_PER_DB = 10;
  const BOTTOM_Y = 216;
  const STORAGE_BAG = 'halcyon_bag_v1';
  const STORAGE_DRAFT = 'halcyon_audition_draft_v1';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      // Storage unavailable in restricted browser contexts.
    }
  }

  function removeStorage(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Storage unavailable.
    }
  }

  // Header & Navigation
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navLinks = Array.from(document.querySelectorAll('.main-nav a'));

  function syncHeaderScroll() {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
  }

  syncHeaderScroll();
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });

  function setMobileMenu(open, restoreFocus = false) {
    mobileDrawer.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open && restoreFocus) {
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener('click', () => {
    setMobileMenu(mobileDrawer.hidden);
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      setMobileMenu(false);
    });
  });

  if ('IntersectionObserver' in window) {
    const sections = ['acoustics', 'engineering', 'support']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.nav === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  // EQ Preset Switcher & Morphing SVG Curve
  const tabButtons = Array.from(document.querySelectorAll('.tablist [role="tab"]'));
  const presetTitle = document.getElementById('presetTitle');
  const presetDelta = document.getElementById('presetDelta');
  const presetNote = document.getElementById('presetNote');
  const eqStrokePath = document.getElementById('eqStrokePath');
  const eqAreaPath = document.getElementById('eqAreaPath');

  let currentPoints = EQ_PRESETS.flat.points.slice();
  let curveRaf = 0;

  function buildSmoothPath(points) {
    const coords = points.map((db, index) => ({
      x: FREQ_X[index],
      y: ZERO_Y - db * PX_PER_DB,
    }));

    let strokeD = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
    for (let i = 0; i < coords.length - 1; i += 1) {
      const p0 = coords[Math.max(0, i - 1)];
      const p1 = coords[i];
      const p2 = coords[i + 1];
      const p3 = coords[Math.min(coords.length - 1, i + 2)];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      strokeD += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }

    const last = coords[coords.length - 1];
    const areaD = `${strokeD} L ${last.x.toFixed(1)} ${BOTTOM_Y} L ${coords[0].x.toFixed(1)} ${BOTTOM_Y} Z`;
    return { strokeD, areaD };
  }

  function renderCurve(points) {
    const { strokeD, areaD } = buildSmoothPath(points);
    eqStrokePath.setAttribute('d', strokeD);
    eqAreaPath.setAttribute('d', areaD);
  }

  function animateCurveTo(targetPoints) {
    if (curveRaf) {
      window.cancelAnimationFrame(curveRaf);
      curveRaf = 0;
    }

    if (reducedMotion) {
      currentPoints = targetPoints.slice();
      renderCurve(currentPoints);
      return;
    }

    const startPoints = currentPoints.slice();
    const duration = 260;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      currentPoints = startPoints.map((val, idx) => val + (targetPoints[idx] - val) * eased);
      renderCurve(currentPoints);

      if (t < 1) {
        curveRaf = window.requestAnimationFrame(step);
      } else {
        currentPoints = targetPoints.slice();
        curveRaf = 0;
      }
    }

    curveRaf = window.requestAnimationFrame(step);
  }

  function selectPreset(presetKey, moveFocus = false) {
    const preset = EQ_PRESETS[presetKey];
    if (!preset) return;

    tabButtons.forEach((btn) => {
      const selected = btn.dataset.preset === presetKey;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-selected', String(selected));
      btn.setAttribute('tabindex', selected ? '0' : '-1');
      if (selected && moveFocus) {
        btn.focus();
      }
    });

    presetTitle.textContent = preset.title;
    presetDelta.textContent = preset.delta;
    presetNote.textContent = preset.note;
    animateCurveTo(preset.points);
  }

  renderCurve(currentPoints);

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      selectPreset(btn.dataset.preset, false);
    });

    btn.addEventListener('keydown', (event) => {
      let nextIdx = idx;
      if (event.key === 'ArrowRight') nextIdx = (idx + 1) % tabButtons.length;
      else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
      else if (event.key === 'Home') nextIdx = 0;
      else if (event.key === 'End') nextIdx = tabButtons.length - 1;
      else return;

      event.preventDefault();
      selectPreset(tabButtons[nextIdx].dataset.preset, true);
    });
  });

  // Hybrid ANC Slider + Web Audio Pink-Noise Preview
  const ancRange = document.getElementById('ancRange');
  const ancValue = document.getElementById('ancValue');
  const ancLowBand = document.getElementById('ancLowBand');
  const ancBattery = document.getElementById('ancBattery');
  const ancAudioBtn = document.getElementById('ancAudioBtn');
  const ancAudioBtnText = ancAudioBtn.querySelector('.audio-btn-text');

  let audioCtx = null;
  let noiseSource = null;
  let noiseFilter = null;
  let noiseGain = null;

  function applyAncAudioParams(depth) {
    if (!audioCtx || !noiseFilter || !noiseGain) return;
    const ratio = depth / 46;
    const cutoff = 2600 * Math.pow(0.085, ratio);
    const gain = 0.11 * (1 - ratio * 0.91);
    const now = audioCtx.currentTime;
    noiseFilter.frequency.setTargetAtTime(cutoff, now, 0.04);
    noiseGain.gain.setTargetAtTime(gain, now, 0.04);
  }

  function updateAncReadouts(depth) {
    const formatted = depth === 0 ? '0 dB' : `-${depth} dB`;
    ancValue.textContent = formatted;
    ancLowBand.textContent = formatted;

    // 48 h ANC off down to 38 h at max -46 dB seal; 40 h around -38 dB.
    const hours = Math.round(48 - (depth / 46) * 10);
    ancBattery.textContent = `${hours} h`;
    applyAncAudioParams(depth);
  }

  function stopNoisePreview() {
    if (noiseSource) {
      try {
        noiseSource.stop();
        noiseSource.disconnect();
      } catch {
        // Already stopped.
      }
      noiseSource = null;
    }
    if (noiseFilter) {
      noiseFilter.disconnect();
      noiseFilter = null;
    }
    if (noiseGain) {
      noiseGain.disconnect();
      noiseGain = null;
    }
    if (audioCtx) {
      try {
        audioCtx.close();
      } catch {
        // Ignore close errors.
      }
      audioCtx = null;
    }
    ancAudioBtn.setAttribute('aria-pressed', 'false');
    ancAudioBtnText.textContent = 'Preview Room Noise';
  }

  function startNoisePreview() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;

    audioCtx = new AudioCtor();
    const bufferSize = audioCtx.sampleRate * 2;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = buffer.getChannelData(0);

    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
      b6 = white * 0.115926;
    }

    noiseSource = audioCtx.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;

    noiseFilter = audioCtx.createBiquadFilter();
    noiseFilter.type = 'lowpass';

    noiseGain = audioCtx.createGain();
    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(audioCtx.destination);

    applyAncAudioParams(Number(ancRange.value));
    noiseSource.start(0);

    ancAudioBtn.setAttribute('aria-pressed', 'true');
    ancAudioBtnText.textContent = 'Stop Room Noise';
  }

  ancRange.addEventListener('input', () => {
    updateAncReadouts(Number(ancRange.value));
  });

  ancAudioBtn.addEventListener('click', () => {
    if (audioCtx) {
      stopNoisePreview();
    } else {
      startNoisePreview();
    }
  });

  window.addEventListener('pagehide', stopNoisePreview);
  window.addEventListener('beforeunload', stopNoisePreview);

  updateAncReadouts(Number(ancRange.value));

  // Edition Selector & Persistent Audio Bag
  const finishButtons = Array.from(document.querySelectorAll('.finish-btn'));
  const editionSku = document.getElementById('editionSku');
  const editionPrice = document.getElementById('editionPrice');
  const editionName = document.getElementById('editionName');
  const editionDesc = document.getElementById('editionDesc');
  const editionCushion = document.getElementById('editionCushion');
  const addToBagBtn = document.getElementById('addToBagBtn');
  const addBagLabel = document.getElementById('addBagLabel');

  const openBagBtn = document.getElementById('openBagBtn');
  const closeBagBtn = document.getElementById('closeBagBtn');
  const bagBackdrop = document.getElementById('bagBackdrop');
  const bagDrawer = document.getElementById('bagDrawer');
  const bagItems = document.getElementById('bagItems');
  const bagSubtotal = document.getElementById('bagSubtotal');
  const bagCountBadge = document.getElementById('bagCountBadge');
  const bagAuditionLink = document.getElementById('bagAuditionLink');

  let selectedEditionKey = 'chrome-cherry';
  let bag = readStorage(STORAGE_BAG, []);
  if (!Array.isArray(bag)) bag = [];

  let lastTriggerEl = null;

  function selectEdition(key) {
    const ed = EDITIONS[key];
    if (!ed) return;
    selectedEditionKey = key;

    finishButtons.forEach((btn) => {
      const active = btn.dataset.edition === key;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    editionSku.textContent = ed.sku;
    editionPrice.textContent = `$${ed.price}`;
    editionName.textContent = ed.name;
    editionDesc.textContent = ed.desc;
    editionCushion.textContent = ed.cushion;
    addBagLabel.textContent = `Add to Bag · $${ed.price}`;
  }

  finishButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectEdition(btn.dataset.edition);
    });
  });

  function renderBag() {
    const totalCount = bag.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

    bagCountBadge.textContent = String(totalCount);
    bagCountBadge.hidden = totalCount === 0;
    bagSubtotal.textContent = `$${subtotal.toLocaleString('en-US')}`;

    bagItems.innerHTML = '';

    if (bag.length === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'bag-empty';
      emptyBox.innerHTML = `
        <span class="bag-empty-code">00 · EMPTY BAG</span>
        <p>Select a Studio One edition in the Acoustic Bench to add a calibrated pair.</p>
        <a class="bag-empty-cta" href="#acoustics">Browse Editions</a>
      `;
      emptyBox.querySelector('a').addEventListener('click', () => {
        closeBag(false);
      });
      bagItems.appendChild(emptyBox);
      return;
    }

    bag.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'bag-item';

      const top = document.createElement('div');
      top.className = 'bag-item-top';

      const info = document.createElement('div');
      const title = document.createElement('p');
      title.className = 'bag-item-name';
      title.textContent = item.name;
      const sku = document.createElement('span');
      sku.className = 'bag-item-sku';
      sku.textContent = item.sku;
      info.append(title, sku);

      const linePrice = document.createElement('span');
      linePrice.className = 'bag-item-price';
      linePrice.textContent = `$${(item.price * item.qty).toLocaleString('en-US')}`;

      top.append(info, linePrice);

      const controls = document.createElement('div');
      controls.className = 'bag-item-controls';

      const stepper = document.createElement('div');
      stepper.className = 'qty-stepper';

      const decBtn = document.createElement('button');
      decBtn.className = 'qty-btn';
      decBtn.type = 'button';
      decBtn.setAttribute('aria-label', `Decrease quantity of ${item.name}`);
      decBtn.textContent = '−';
      decBtn.addEventListener('click', () => updateBagQty(item.key, -1));

      const qtyVal = document.createElement('span');
      qtyVal.className = 'qty-val';
      qtyVal.textContent = String(item.qty);

      const incBtn = document.createElement('button');
      incBtn.className = 'qty-btn';
      incBtn.type = 'button';
      incBtn.setAttribute('aria-label', `Increase quantity of ${item.name}`);
      incBtn.textContent = '+';
      incBtn.addEventListener('click', () => updateBagQty(item.key, 1));

      stepper.append(decBtn, qtyVal, incBtn);

      const removeBtn = document.createElement('button');
      removeBtn.className = 'remove-item-btn';
      removeBtn.type = 'button';
      removeBtn.textContent = 'Remove';
      removeBtn.addEventListener('click', () => removeBagItem(item.key));

      controls.append(stepper, removeBtn);
      row.append(top, controls);
      bagItems.appendChild(row);
    });
  }

  function updateBagQty(key, delta) {
    bag = bag
      .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
      .filter((item) => item.qty > 0);
    writeStorage(STORAGE_BAG, bag);
    renderBag();
  }

  function removeBagItem(key) {
    bag = bag.filter((item) => item.key !== key);
    writeStorage(STORAGE_BAG, bag);
    renderBag();
  }

  function openBag(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    bagBackdrop.hidden = false;
    bagDrawer.hidden = false;
    closeBagBtn.focus();
  }

  function closeBag(restoreFocus = true) {
    bagBackdrop.hidden = true;
    bagDrawer.hidden = true;
    if (restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  addToBagBtn.addEventListener('click', () => {
    const ed = EDITIONS[selectedEditionKey];
    if (!ed) return;
    const existing = bag.find((item) => item.key === selectedEditionKey);
    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({
        key: selectedEditionKey,
        name: ed.shortName,
        sku: ed.sku,
        price: ed.price,
        qty: 1,
      });
    }
    writeStorage(STORAGE_BAG, bag);
    renderBag();
    openBag(addToBagBtn);
  });

  openBagBtn.addEventListener('click', () => openBag(openBagBtn));
  closeBagBtn.addEventListener('click', () => closeBag(true));
  bagBackdrop.addEventListener('click', () => closeBag(true));

  bagAuditionLink.addEventListener('click', () => {
    const reqFinish = document.getElementById('reqFinish');
    if (bag.length > 0 && reqFinish) {
      const latest = EDITIONS[bag[bag.length - 1].key];
      if (latest) {
        reqFinish.value = latest.selectValue;
      }
    }
    closeBag(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!bagDrawer.hidden) {
      closeBag(true);
    } else if (!mobileDrawer.hidden) {
      setMobileMenu(false, true);
    }
  });

  renderBag();

  // 03 / Studio Audition & Dispatch Form
  const dispatchForm = document.getElementById('dispatchForm');
  const dispatchSlip = document.getElementById('dispatchSlip');
  const reqName = document.getElementById('reqName');
  const reqEmail = document.getElementById('reqEmail');
  const reqFinish = document.getElementById('reqFinish');
  const reqNotes = document.getElementById('reqNotes');
  const formError = document.getElementById('formError');

  const slipRef = document.getElementById('slipRef');
  const slipName = document.getElementById('slipName');
  const slipEmail = document.getElementById('slipEmail');
  const slipFinish = document.getElementById('slipFinish');
  const slipNotes = document.getElementById('slipNotes');
  const slipDate = document.getElementById('slipDate');
  const printSlipBtn = document.getElementById('printSlipBtn');
  const resetSlipBtn = document.getElementById('resetSlipBtn');

  const savedDraft = readStorage(STORAGE_DRAFT, null);
  if (savedDraft && typeof savedDraft === 'object') {
    if (savedDraft.name) reqName.value = savedDraft.name;
    if (savedDraft.email) reqEmail.value = savedDraft.email;
    if (savedDraft.finish) reqFinish.value = savedDraft.finish;
    if (savedDraft.notes) reqNotes.value = savedDraft.notes;
  }

  function saveDraft() {
    writeStorage(STORAGE_DRAFT, {
      name: reqName.value,
      email: reqEmail.value,
      finish: reqFinish.value,
      notes: reqNotes.value,
    });
  }

  [reqName, reqEmail, reqFinish, reqNotes].forEach((field) => {
    field.addEventListener('input', saveDraft);
    field.addEventListener('change', saveDraft);
  });

  dispatchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = reqName.value.trim();
    const email = reqEmail.value.trim();
    const finish = reqFinish.value;
    const notes = reqNotes.value.trim() || 'Standard studio listening room';

    if (!name) {
      formError.textContent = 'Enter a full name for the studio dispatch slip.';
      formError.hidden = false;
      reqName.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formError.textContent = 'Enter a valid email address for return label delivery.';
      formError.hidden = false;
      reqEmail.focus();
      return;
    }

    formError.hidden = true;
    const refNumber = String(Math.floor(100 + Math.random() * 900));
    slipRef.textContent = `HLC-TRIAL-${refNumber}`;
    slipName.textContent = name;
    slipEmail.textContent = email;
    slipFinish.textContent = finish;
    slipNotes.textContent = notes;
    slipDate.textContent = new Date().toISOString().slice(0, 10);

    dispatchForm.hidden = true;
    dispatchSlip.hidden = false;
    removeStorage(STORAGE_DRAFT);
  });

  printSlipBtn.addEventListener('click', () => {
    window.print();
  });

  resetSlipBtn.addEventListener('click', () => {
    dispatchForm.reset();
    formError.hidden = true;
    dispatchSlip.hidden = true;
    dispatchForm.hidden = false;
    removeStorage(STORAGE_DRAFT);
    reqName.focus();
  });

  // Scroll Reveal Choreography
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    window.requestAnimationFrame(() => {
      const foldThreshold = window.innerHeight * 0.94;
      revealEls.forEach((el) => {
        if (el.getBoundingClientRect().top < foldThreshold) {
          el.classList.add('is-visible');
        }
      });
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }
})();
