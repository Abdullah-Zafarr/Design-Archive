(() => {
  'use strict';

  const STORAGE_BAG_KEY = 'glimra_bag_v1';
  const STORAGE_DRAFT_KEY = 'glimra_fitting_draft_v1';

  const FRAMES = [
    {
      id: 'mirage-01',
      name: 'MIRAGE 01',
      category: 'sunglasses',
      badge: 'SHIELD',
      subtitle: 'Monolithic 8-base wrap visor with milled Italian acetate bridge',
      dims: '140-00-135 mm',
      price: 340,
      shape: 'shield',
      variants: [
        { label: 'Kelly Mirror', swatch: '#229409', frame: '#229409', lens: '#0B3A05', reflection: '#5CD13F', vlt: '12% VLT' },
        { label: 'Oxblood Mirror', swatch: '#6E1025', frame: '#4C0213', lens: '#2D040D', reflection: '#F7BACA', vlt: '16% VLT' },
        { label: 'Obsidian Polar', swatch: '#141418', frame: '#16161B', lens: '#09090C', reflection: '#96A0AA', vlt: '9% VLT' },
      ],
    },
    {
      id: 'solaris-02',
      name: 'SOLARIS 02',
      category: 'sunglasses',
      badge: 'TORIC',
      subtitle: 'Wide brow-bar shield engineered for coastal glare and open-road sun',
      dims: '142-00-138 mm',
      price: 360,
      shape: 'toric',
      variants: [
        { label: 'Emerald Toric', swatch: '#1B7D07', frame: '#1B7D07', lens: '#093404', reflection: '#5CD13F', vlt: '14% VLT' },
        { label: 'Blush Tint', swatch: '#E28BA4', frame: '#4C0213', lens: '#963A55', reflection: '#FDF2F5', vlt: '38% VLT' },
      ],
    },
    {
      id: 'verde-03',
      name: 'VERDE 03',
      category: 'limited',
      badge: 'LIMITED',
      subtitle: 'Numbered Cadore edition in bio-acetate with silver temple core',
      dims: '144-00-140 mm',
      price: 410,
      shape: 'wrap',
      variants: [
        { label: 'Acid Wrap Shield', swatch: '#39B81C', frame: '#229409', lens: '#072A03', reflection: '#8DF273', vlt: '10% VLT' },
        { label: 'Matte Noir', swatch: '#1F1B1D', frame: '#240109', lens: '#0D0B0C', reflection: '#5CD13F', vlt: '11% VLT' },
      ],
    },
    {
      id: 'cadore-04',
      name: 'CADORE 04',
      category: 'optical',
      badge: 'OPTICAL',
      subtitle: 'Architectural rectangular optical chassis with blue-light filtration',
      dims: '52-19-145 mm',
      price: 290,
      shape: 'optical-rect',
      variants: [
        { label: 'Burgundy / Kelly Temple', swatch: '#4C0213', frame: '#4C0213', lens: '#EFE3E7', reflection: '#229409', vlt: '92% VLT' },
        { label: 'Blush Crystal', swatch: '#F7BACA', frame: '#D67B96', lens: '#F8EEF1', reflection: '#4C0213', vlt: '94% VLT' },
      ],
    },
    {
      id: 'vela-05',
      name: 'VELA 05',
      category: 'sunglasses',
      badge: 'RIMLESS',
      subtitle: 'Featherweight rimless monoshield mounted on beta-titanium temples',
      dims: '138-00-135 mm',
      price: 385,
      shape: 'rimless',
      variants: [
        { label: 'Flash Green', swatch: '#229409', frame: '#4C0213', lens: '#145907', reflection: '#77E55C', vlt: '11% VLT' },
        { label: 'Rose Smoke', swatch: '#A24B65', frame: '#4C0213', lens: '#5C1C30', reflection: '#F7BACA', vlt: '24% VLT' },
      ],
    },
    {
      id: 'prisma-06',
      name: 'PRISMA 06',
      category: 'optical',
      badge: 'OPTICAL',
      subtitle: 'Beveled geometric optical frame with five-barrel stainless hinge',
      dims: '50-20-142 mm',
      price: 310,
      shape: 'optical-hex',
      variants: [
        { label: 'Oxblood Core', swatch: '#6E1025', frame: '#4C0213', lens: '#F2E7EA', reflection: '#4C0213', vlt: '94% VLT' },
        { label: 'Emerald Tortoise', swatch: '#185A0D', frame: '#185A0D', lens: '#EEF4ED', reflection: '#229409', vlt: '92% VLT' },
      ],
    },
  ];

  const TINT_DATA = {
    kelly: {
      name: 'KELLY MIRROR',
      matchedId: 'mirage-01',
      matchedName: 'MIRAGE 01',
      vlt: 12,
      base: '8-Base Toric',
      curve: [0, 0, 0, 5, 16, 19, 11, 7, 5],
      note: 'Kelly green flash mirror cuts harsh green-yellow noon reflections while holding road contrast sharp.',
    },
    oxblood: {
      name: 'OXBLOOD ROSE',
      matchedId: 'vela-05',
      matchedName: 'VELA 05',
      vlt: 24,
      base: '6-Base Cylindrical',
      curve: [0, 0, 0, 12, 16, 22, 34, 42, 46],
      note: 'Warm oxblood rose dye lifts red and terracotta contrast under hazy coastal glare and evening light.',
    },
    obsidian: {
      name: 'OBSIDIAN POLAR',
      matchedId: 'verde-03',
      matchedName: 'VERDE 03',
      vlt: 9,
      base: '8-Base Polarized',
      curve: [0, 0, 0, 8, 10, 10, 9, 9, 8],
      note: 'Neutral Category 3 polarization flattens intense specular bounce on alpine snow and open water.',
    },
    clear: {
      name: 'CLEAR BLUE-CUT',
      matchedId: 'cadore-04',
      matchedName: 'CADORE 04',
      vlt: 92,
      base: '2-Base Prescription',
      curve: [0, 0, 0, 62, 88, 93, 94, 95, 95],
      note: 'High-clarity CR-39 lens absorbs 400–430 nm blue scatter while keeping true color rendition indoors.',
    },
  };

  const ENV_DATA = {
    noon: { label: 'HIGH NOON GLARE', scale: 1.0, glareBonus: 0 },
    snow: { label: 'ALPINE SNOW', scale: 0.9, glareBonus: 4 },
    water: { label: 'COASTAL WATER', scale: 0.94, glareBonus: 3 },
    dusk: { label: 'URBAN DUSK', scale: 1.08, glareBonus: -2 },
  };

  const STORES = {
    milan: {
      title: 'Milano · Brera Flagship',
      badge: 'FULL OPTICAL LAB',
      district: 'Via Brera · Zona 1, Milano',
      hours: 'Mon–Sat · 10:30 – 19:30',
      stock: 'MIRAGE 01–06 · Custom Mirror Tints',
      contact: 'milano@glimra-optical.example',
    },
    rome: {
      title: 'Roma · Babuino Atelier',
      badge: 'PRESCRIPTION DESK',
      district: 'Via del Babuino · Campo Marzio, Roma',
      hours: 'Mon–Sat · 10:30 – 19:30',
      stock: 'MIRAGE 01–06 · Optical Sizing',
      contact: 'roma@glimra-optical.example',
    },
    paris: {
      title: 'Paris · Le Marais',
      badge: 'TEMPLE BENCH',
      district: 'Rue des Francs-Bourgeois · 3e, Paris',
      hours: 'Tue–Sun · 11:00 – 19:00',
      stock: 'MIRAGE 01, SOLARIS 02, VERDE 03',
      contact: 'paris@glimra-optical.example',
    },
    tokyo: {
      title: 'Tokyo · Aoyama Salon',
      badge: 'BESPOKE BRIDGE',
      district: 'Minami-Aoyama · Minato-ku, Tokyo',
      hours: 'Daily · 11:00 – 20:00',
      stock: 'Full Summer Shield & Acetate Archive',
      contact: 'tokyo@glimra-optical.example',
    },
  };

  // Elements
  const announcer = document.getElementById('live-announcer');
  const topbar = document.getElementById('topbar');
  const navLinks = Array.from(document.querySelectorAll('.topbar-links a'));
  const menuToggle = document.getElementById('menu-toggle');
  const navDrawer = document.getElementById('nav-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');

  const searchToggle = document.getElementById('search-toggle');
  const searchPanel = document.getElementById('search-panel');
  const searchInput = document.getElementById('collection-search');
  const searchCount = document.getElementById('search-count');
  const searchClose = document.getElementById('search-close');

  const bagToggle = document.getElementById('bag-toggle');
  const bagDrawer = document.getElementById('bag-drawer');
  const bagBackdrop = document.getElementById('bag-backdrop');
  const bagClose = document.getElementById('bag-close');
  const bagBadge = document.getElementById('bag-badge');
  const bagDrawerCount = document.getElementById('bag-drawer-count');
  const bagItemsEl = document.getElementById('bag-items');
  const bagSubtotalEl = document.getElementById('bag-subtotal');
  const bagProceed = document.getElementById('bag-proceed');

  const collectionGrid = document.getElementById('collection-grid');
  const collectionEmpty = document.getElementById('collection-empty');
  const resetFiltersBtn = document.getElementById('reset-filters');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));

  // State
  let activeCategory = 'all';
  let searchQuery = '';
  let selectedVariantIdx = Object.fromEntries(FRAMES.map((f) => [f.id, 0]));
  let activeTint = 'kelly';
  let activeEnv = 'noon';
  let lastTriggerEl = null;

  let bag = [];
  try {
    const saved = localStorage.getItem(STORAGE_BAG_KEY);
    if (saved) bag = JSON.parse(saved);
  } catch {
    bag = [];
  }

  function announce(msg) {
    if (announcer) announcer.textContent = msg;
  }

  function saveBag() {
    try {
      localStorage.setItem(STORAGE_BAG_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }

  function buildFrameSvg(shape, v) {
    const defs = `
      <defs>
        <linearGradient id="shine-${shape}-${v.frame.slice(1)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${v.reflection}" stop-opacity="0.48"/>
          <stop offset="45%" stop-color="${v.lens}" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="${v.lens}" stop-opacity="1"/>
        </linearGradient>
      </defs>`;
    const gradId = `url(#shine-${shape}-${v.frame.slice(1)})`;

    if (shape === 'shield') {
      return `
        <svg class="frame-svg" viewBox="0 0 280 110" aria-hidden="true">
          ${defs}
          <path d="M18 32 Q140 16 262 32 L252 72 Q212 94 162 76 L146 52 Q140 46 134 52 L118 76 Q68 94 28 72 Z" fill="${v.frame}"/>
          <path d="M26 36 Q140 22 254 36 L245 68 Q208 86 164 70 L146 47 Q140 41 134 47 L116 70 Q72 86 35 68 Z" fill="${gradId}"/>
          <path d="M46 40 L94 40 L68 72 L36 66 Z" fill="${v.reflection}" opacity="0.22"/>
        </svg>`;
    }

    if (shape === 'toric') {
      return `
        <svg class="frame-svg" viewBox="0 0 280 110" aria-hidden="true">
          ${defs}
          <rect x="20" y="24" width="240" height="10" rx="5" fill="${v.frame}"/>
          <path d="M24 30 L256 30 L248 78 Q198 92 154 70 L140 50 L126 70 Q82 92 32 78 Z" fill="${gradId}" stroke="${v.frame}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M170 36 L224 36 L202 74 L164 68 Z" fill="${v.reflection}" opacity="0.24"/>
        </svg>`;
    }

    if (shape === 'wrap') {
      return `
        <svg class="frame-svg" viewBox="0 0 280 110" aria-hidden="true">
          ${defs}
          <path d="M14 38 C56 14 224 14 266 38 L256 76 C214 96 168 82 146 54 L134 54 C112 82 66 96 24 76 Z" fill="${v.frame}"/>
          <path d="M22 42 C60 22 220 22 258 42 L249 71 C210 88 170 76 149 50 L131 50 C110 76 70 88 31 71 Z" fill="${gradId}"/>
          <path d="M42 42 L110 38 L86 72 L34 66 Z" fill="${v.reflection}" opacity="0.22"/>
        </svg>`;
    }

    if (shape === 'rimless') {
      return `
        <svg class="frame-svg" viewBox="0 0 280 110" aria-hidden="true">
          ${defs}
          <path d="M24 34 Q140 24 256 34 L246 76 Q198 90 152 70 L140 52 L128 70 Q82 90 34 76 Z" fill="${gradId}"/>
          <rect x="13" y="42" width="16" height="6" rx="2" fill="${v.frame}"/>
          <rect x="251" y="42" width="16" height="6" rx="2" fill="${v.frame}"/>
          <circle cx="42" cy="45" r="2" fill="${v.reflection}"/>
          <circle cx="238" cy="45" r="2" fill="${v.reflection}"/>
        </svg>`;
    }

    if (shape === 'optical-rect') {
      return `
        <svg class="frame-svg" viewBox="0 0 280 110" aria-hidden="true">
          ${defs}
          <rect x="26" y="26" width="98" height="58" rx="10" fill="${v.lens}" stroke="${v.frame}" stroke-width="8"/>
          <rect x="156" y="26" width="98" height="58" rx="10" fill="${v.lens}" stroke="${v.frame}" stroke-width="8"/>
          <path d="M124 44 Q140 38 156 44" fill="none" stroke="${v.frame}" stroke-width="7" stroke-linecap="round"/>
          <line x1="42" y1="36" x2="66" y2="70" stroke="${v.reflection}" stroke-width="2" opacity="0.32"/>
          <line x1="172" y1="36" x2="196" y2="70" stroke="${v.reflection}" stroke-width="2" opacity="0.32"/>
        </svg>`;
    }

    // optical-hex
    return `
      <svg class="frame-svg" viewBox="0 0 280 110" aria-hidden="true">
        ${defs}
        <polygon points="44,24 108,24 126,46 116,84 36,84 26,46" fill="${v.lens}" stroke="${v.frame}" stroke-width="7" stroke-linejoin="round"/>
        <polygon points="172,24 236,24 254,46 244,84 164,84 154,46" fill="${v.lens}" stroke="${v.frame}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M124 44 L156 44" stroke="${v.frame}" stroke-width="6" stroke-linecap="round"/>
      </svg>`;
  }

  function renderCollection() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = FRAMES.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!query) return true;
      const haystack = [
        item.name,
        item.badge,
        item.subtitle,
        item.dims,
        item.category,
        ...item.variants.map((v) => v.label),
      ].join(' ').toLowerCase();
      return haystack.includes(query);
    });

    if (searchCount) {
      searchCount.innerHTML = `${filtered.length} ${filtered.length === 1 ? 'frame' : 'frames'} · <kbd>/</kbd>`;
    }

    if (filtered.length === 0) {
      collectionGrid.innerHTML = '';
      collectionEmpty.hidden = false;
      return;
    }

    collectionEmpty.hidden = true;
    collectionGrid.innerHTML = filtered.map((item) => {
      const idx = selectedVariantIdx[item.id] || 0;
      const v = item.variants[idx];
      return `
        <article class="frame-card" data-frame-id="${item.id}">
          <div>
            <div class="frame-stage">
              <span class="frame-tag">${item.badge}</span>
              <span class="frame-vlt">${v.vlt}</span>
              ${buildFrameSvg(item.shape, v)}
            </div>
            <div class="frame-head" style="margin-top: 1.1rem;">
              <h3 class="frame-name">${item.name}</h3>
              <span class="frame-price">€${item.price}</span>
            </div>
            <p class="frame-subtitle">${item.subtitle}</p>
          </div>

          <div>
            <div class="frame-meta-row">
              <span class="frame-dims">${item.dims}</span>
              <div class="swatch-group" role="group" aria-label="${item.name} lens colorways">
                ${item.variants.map((variant, vIdx) => `
                  <button
                    type="button"
                    class="swatch-btn ${vIdx === idx ? 'is-active' : ''}"
                    data-frame="${item.id}"
                    data-variant-idx="${vIdx}"
                    aria-label="Select ${variant.label} for ${item.name}"
                    aria-pressed="${vIdx === idx}"
                  >
                    <span class="swatch-dot" style="background-color: ${variant.swatch};"></span>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="frame-footer" style="margin-top: 0.9rem;">
              <span class="frame-variant-label">${v.label}</span>
              <button
                type="button"
                class="btn-add-frame"
                data-add-frame="${item.id}"
              >Add to bag</button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function addToBag(frameId, explicitVariantIdx) {
    const frame = FRAMES.find((f) => f.id === frameId);
    if (!frame) return;
    const vIdx = typeof explicitVariantIdx === 'number' ? explicitVariantIdx : (selectedVariantIdx[frameId] || 0);
    const variant = frame.variants[vIdx] || frame.variants[0];
    const key = `${frame.id}::${variant.label}`;
    const existing = bag.find((b) => b.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({
        key,
        id: frame.id,
        name: frame.name,
        variant: variant.label,
        price: frame.price,
        qty: 1,
      });
    }
    saveBag();
    renderBag();
    announce(`${frame.name} in ${variant.label} added to shopping bag.`);
  }

  function renderBag() {
    const totalCount = bag.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = bag.reduce((acc, item) => acc + item.price * item.qty, 0);

    if (bagBadge) {
      bagBadge.textContent = String(totalCount);
      bagBadge.hidden = totalCount === 0;
    }
    if (bagDrawerCount) bagDrawerCount.textContent = String(totalCount);
    if (bagSubtotalEl) bagSubtotalEl.textContent = `€${subtotal}`;

    if (!bagItemsEl) return;
    if (bag.length === 0) {
      bagItemsEl.innerHTML = '<p class="bag-empty">Your bag is empty. Select a frame silhouette or match a lens tint in the Optical Lab.</p>';
      return;
    }

    bagItemsEl.innerHTML = bag.map((item) => `
      <div class="bag-item">
        <div>
          <p class="bag-item-title">${item.name}</p>
          <p class="bag-item-variant">${item.variant}</p>
          <div class="bag-item-controls">
            <button type="button" class="bag-qty-btn" data-bag-dec="${item.key}" aria-label="Decrease quantity of ${item.name}">−</button>
            <span class="bag-qty-val">${item.qty}</span>
            <button type="button" class="bag-qty-btn" data-bag-inc="${item.key}" aria-label="Increase quantity of ${item.name}">+</button>
          </div>
        </div>
        <div class="bag-item-right">
          <span class="bag-item-price">€${item.price * item.qty}</span>
          <button type="button" class="bag-remove-btn" data-bag-remove="${item.key}">Remove</button>
        </div>
      </div>
    `).join('');
  }

  // Optical Lab Spectral Engine
  function updateOpticalLab() {
    const tint = TINT_DATA[activeTint];
    const env = ENV_DATA[activeEnv];
    if (!tint || !env) return;

    const xCoords = [48, 120, 192, 252, 312, 372, 432, 484, 536];
    const points = tint.curve.map((pct, i) => {
      const scaled = Math.min(98, Math.max(0, pct * env.scale));
      return [xCoords[i], 224 - scaled * 2];
    });

    const lineD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1].toFixed(1)}`).join(' ');
    const areaD = `${lineD} L 536 224 L 48 224 Z`;

    const curveEl = document.getElementById('spectral-curve');
    const areaEl = document.getElementById('spectral-area');
    if (curveEl) curveEl.setAttribute('d', lineD);
    if (areaEl) areaEl.setAttribute('d', areaD);

    const effectiveVlt = Math.min(95, Math.max(5, Math.round(tint.vlt * env.scale)));
    const glareReduction = Math.min(96, Math.max(8, 100 - effectiveVlt + env.glareBonus));

    const titleEl = document.getElementById('analyzer-title');
    const vltEl = document.getElementById('metric-vlt');
    const glareEl = document.getElementById('metric-glare');
    const baseEl = document.getElementById('metric-base');
    const recEl = document.getElementById('lab-recommendation');
    const addBtn = document.getElementById('lab-add-matched');

    if (titleEl) titleEl.textContent = `${tint.name} · ${env.label}`;
    if (vltEl) vltEl.textContent = `${effectiveVlt}% VLT`;
    if (glareEl) glareEl.textContent = `${glareReduction}% Filter`;
    if (baseEl) baseEl.textContent = tint.base;
    if (recEl) recEl.textContent = tint.note;
    if (addBtn) {
      const labelSpan = addBtn.querySelector('span');
      if (labelSpan) labelSpan.textContent = `Add matched ${tint.matchedName}`;
    }
  }

  // Drawer & Overlay Controls
  function closeAllOverlays() {
    if (navDrawer) {
      navDrawer.classList.remove('is-open');
      navDrawer.setAttribute('aria-hidden', 'true');
    }
    if (bagDrawer) {
      bagDrawer.classList.remove('is-open');
      bagDrawer.setAttribute('aria-hidden', 'true');
    }
    if (drawerBackdrop) drawerBackdrop.hidden = true;
    if (bagBackdrop) bagBackdrop.hidden = true;
    if (searchPanel) searchPanel.hidden = true;
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    if (bagToggle) bagToggle.setAttribute('aria-expanded', 'false');
    if (searchToggle) searchToggle.setAttribute('aria-expanded', 'false');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function openNavDrawer() {
    lastTriggerEl = menuToggle;
    closeAllOverlays();
    navDrawer.classList.add('is-open');
    navDrawer.setAttribute('aria-hidden', 'false');
    drawerBackdrop.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    drawerClose.focus();
  }

  function openBagDrawer() {
    lastTriggerEl = bagToggle;
    closeAllOverlays();
    bagDrawer.classList.add('is-open');
    bagDrawer.setAttribute('aria-hidden', 'false');
    bagBackdrop.hidden = false;
    bagToggle.setAttribute('aria-expanded', 'true');
    bagClose.focus();
  }

  function toggleSearchPanel() {
    const isHidden = searchPanel.hidden;
    closeAllOverlays();
    if (isHidden) {
      lastTriggerEl = searchToggle;
      searchPanel.hidden = false;
      searchToggle.setAttribute('aria-expanded', 'true');
      searchInput.focus();
    }
  }

  if (menuToggle) menuToggle.addEventListener('click', openNavDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeAllOverlays);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeAllOverlays);

  if (bagToggle) bagToggle.addEventListener('click', openBagDrawer);
  if (bagClose) bagClose.addEventListener('click', closeAllOverlays);
  if (bagBackdrop) bagBackdrop.addEventListener('click', closeAllOverlays);
  if (bagProceed) bagProceed.addEventListener('click', closeAllOverlays);

  if (searchToggle) searchToggle.addEventListener('click', toggleSearchPanel);
  if (searchClose) searchClose.addEventListener('click', closeAllOverlays);

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderCollection();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllOverlays();
      return;
    }
    if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      if (searchPanel && searchPanel.hidden) toggleSearchPanel();
      else if (searchInput) searchInput.focus();
    }
  });

  // Topbar filter jumps
  document.querySelectorAll('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetCat = link.getAttribute('data-filter-jump');
      if (targetCat) {
        activeCategory = targetCat;
        filterTabs.forEach((tab) => {
          const match = tab.dataset.category === targetCat;
          tab.classList.toggle('is-active', match);
          tab.setAttribute('aria-selected', String(match));
        });
        renderCollection();
      }
      closeAllOverlays();
    });
  });

  // Collection Event Delegation
  if (collectionGrid) {
    collectionGrid.addEventListener('click', (e) => {
      const swatchBtn = e.target.closest('.swatch-btn');
      if (swatchBtn) {
        const frameId = swatchBtn.dataset.frame;
        const vIdx = Number(swatchBtn.dataset.variantIdx);
        selectedVariantIdx[frameId] = vIdx;
        renderCollection();
        return;
      }

      const addBtn = e.target.closest('[data-add-frame]');
      if (addBtn) {
        addToBag(addBtn.dataset.addFrame);
        openBagDrawer();
      }
    });
  }

  // Category Tabs + Roving Keyboard Nav
  function setActiveFilterTab(tab) {
    activeCategory = tab.dataset.category || 'all';
    filterTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderCollection();
  }

  filterTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => setActiveFilterTab(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = idx;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % filterTabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + filterTabs.length) % filterTabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = filterTabs.length - 1;
      else return;
      e.preventDefault();
      filterTabs[nextIdx].focus();
      setActiveFilterTab(filterTabs[nextIdx]);
    });
  });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      setActiveFilterTab(filterTabs[0]);
    });
  }

  // Bag Item Stepper Delegation
  if (bagItemsEl) {
    bagItemsEl.addEventListener('click', (e) => {
      const incBtn = e.target.closest('[data-bag-inc]');
      const decBtn = e.target.closest('[data-bag-dec]');
      const remBtn = e.target.closest('[data-bag-remove]');

      if (incBtn) {
        const entry = bag.find((b) => b.key === incBtn.dataset.bagInc);
        if (entry) entry.qty += 1;
      } else if (decBtn) {
        const key = decBtn.dataset.bagDec;
        const entry = bag.find((b) => b.key === key);
        if (entry) {
          entry.qty -= 1;
          if (entry.qty <= 0) bag = bag.filter((b) => b.key !== key);
        }
      } else if (remBtn) {
        const key = remBtn.dataset.bagRemove;
        bag = bag.filter((b) => b.key !== key);
      } else {
        return;
      }

      saveBag();
      renderBag();
    });
  }

  // Optical Lab Controls
  document.querySelectorAll('[data-tint]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTint = btn.dataset.tint;
      document.querySelectorAll('[data-tint]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      updateOpticalLab();
    });
  });

  document.querySelectorAll('[data-env]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeEnv = btn.dataset.env;
      document.querySelectorAll('[data-env]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      updateOpticalLab();
    });
  });

  const labAddBtn = document.getElementById('lab-add-matched');
  if (labAddBtn) {
    labAddBtn.addEventListener('click', () => {
      const tint = TINT_DATA[activeTint];
      if (!tint) return;
      addToBag(tint.matchedId, 0);
      openBagDrawer();
    });
  }

  // Flagship Store Tabs
  const storeTabs = Array.from(document.querySelectorAll('.store-tab'));
  function selectStore(tab) {
    const key = tab.dataset.store;
    const data = STORES[key];
    if (!data) return;

    storeTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    document.getElementById('store-city-title').textContent = data.title;
    document.getElementById('store-badge').textContent = data.badge;
    document.getElementById('store-district').textContent = data.district;
    document.getElementById('store-hours').textContent = data.hours;
    document.getElementById('store-stock').textContent = data.stock;
    document.getElementById('store-contact').textContent = data.contact;

    const storeSelect = document.getElementById('fit-store');
    if (storeSelect) storeSelect.value = key;
  }

  storeTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectStore(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = idx;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % storeTabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + storeTabs.length) % storeTabs.length;
      else return;
      e.preventDefault();
      storeTabs[nextIdx].focus();
      selectStore(storeTabs[nextIdx]);
    });
  });

  // Fitting Form + localStorage Draft
  const fittingForm = document.getElementById('fitting-form');
  const fittingError = document.getElementById('fitting-error');
  const fittingConfirmation = document.getElementById('fitting-confirmation');
  const confirmRefEl = document.getElementById('confirm-ref');
  const confirmSummaryEl = document.getElementById('confirm-summary');
  const draftStatusEl = document.getElementById('draft-status');
  const printPassBtn = document.getElementById('print-pass');
  const resetFittingBtn = document.getElementById('reset-fitting');

  function saveDraft() {
    if (!fittingForm) return;
    const fd = new FormData(fittingForm);
    const payload = {
      name: fd.get('name') || '',
      email: fd.get('email') || '',
      store: fd.get('store') || 'milan',
      lens: fd.get('lens') || 'Kelly Mirror (12% VLT)',
      width: fd.get('width') || '140 mm',
      notes: fd.get('notes') || '',
    };
    try {
      localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(payload));
      if (draftStatusEl) draftStatusEl.textContent = 'Draft saved locally';
    } catch {
      // Ignore storage error
    }
  }

  function restoreDraft() {
    if (!fittingForm) return;
    try {
      const raw = localStorage.getItem(STORAGE_DRAFT_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d.name) fittingForm.elements.name.value = d.name;
      if (d.email) fittingForm.elements.email.value = d.email;
      if (d.store) fittingForm.elements.store.value = d.store;
      if (d.lens) fittingForm.elements.lens.value = d.lens;
      if (d.notes) fittingForm.elements.notes.value = d.notes;
      if (d.width) {
        const radio = fittingForm.querySelector(`input[name="width"][value="${d.width}"]`);
        if (radio) radio.checked = true;
      }
    } catch {
      // Ignore parse error
    }
  }

  if (fittingForm) {
    restoreDraft();
    fittingForm.addEventListener('input', saveDraft);
    fittingForm.addEventListener('change', saveDraft);

    fittingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(fittingForm);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const storeKey = String(fd.get('store') || 'milan');
      const lens = String(fd.get('lens') || '');
      const width = String(fd.get('width') || '140 mm');

      if (!name || !email || !email.includes('@')) {
        fittingError.textContent = 'Enter your full name and a valid email address to reserve an appointment.';
        fittingError.hidden = false;
        return;
      }

      fittingError.hidden = true;
      const refNum = `GLM-${Math.floor(1000 + (Date.now() % 9000))}`;
      confirmRefEl.textContent = `Ref. ${refNum}`;
      const storeTitle = STORES[storeKey]?.title || 'Milano · Brera Flagship';

      confirmSummaryEl.innerHTML = `
        <div><dt>Guest</dt><dd>${name}</dd></div>
        <div><dt>Flagship</dt><dd>${storeTitle}</dd></div>
        <div><dt>Lens Spec</dt><dd>${lens}</dd></div>
        <div><dt>Frame Width</dt><dd>${width}</dd></div>
      `;

      fittingForm.hidden = true;
      fittingConfirmation.hidden = false;
      announce(`Appointment ${refNum} confirmed for ${storeTitle}.`);
    });
  }

  if (printPassBtn) {
    printPassBtn.addEventListener('click', () => window.print());
  }

  if (resetFittingBtn) {
    resetFittingBtn.addEventListener('click', () => {
      fittingConfirmation.hidden = true;
      fittingForm.hidden = false;
      fittingForm.reset();
      try {
        localStorage.removeItem(STORAGE_DRAFT_KEY);
      } catch {}
    });
  }

  // Header Scroll & Scroll-Spy
  function handleScroll() {
    if (!topbar) return;
    topbar.classList.toggle('is-scrolled', window.scrollY > 28);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const spyTargets = ['collection', 'optical-lab', 'stores']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && spyTargets.length) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((a) => {
          const href = a.getAttribute('href') || '';
          a.classList.toggle('is-current', href === `#${id}`);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });

    spyTargets.forEach((sec) => spyObserver.observe(sec));
  }

  // Scroll Reveal Choreography
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    requestAnimationFrame(() => {
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.add('is-visible');
        }
      });
    });

    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

    reveals.forEach((el) => {
      if (!el.classList.contains('is-visible')) revealObs.observe(el);
    });
  }

  // Initial Render
  renderCollection();
  renderBag();
  updateOpticalLab();
})();
