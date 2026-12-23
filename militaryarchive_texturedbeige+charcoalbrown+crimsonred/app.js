const HERO_ERAS = [
  {
    counter: '01 / 03',
    label: '1916 Mark I',
    lead: 'From early armor to modern engineering, explore how tracked vehicles shaped the twentieth century.',
    progress: 1 / 3,
  },
  {
    counter: '02 / 03',
    label: '1943 Medium Armor',
    lead: 'Sloped steel plates, wide tracks, and diesel powertrains reshaped cross-country mobility across mid-century fronts.',
    progress: 2 / 3,
  },
  {
    counter: '03 / 03',
    label: '1990s Composite MBT',
    lead: 'Laminate wedge arrays, smoothbore ordnance, and stabilized optics united protection, firepower, and speed.',
    progress: 1,
  },
];

const VEHICLES = [
  {
    id: 'mark-i',
    name: 'Mark I (Male)',
    origin: 'United Kingdom',
    year: 1916,
    era: 'WWI',
    weightT: 28.4,
    armorMm: 12,
    armorNote: '12 mm riveted steel plate',
    crew: 8,
    engineHp: 105,
    powerToWeight: 3.7,
    topSpeedKmh: 6,
    engineModel: 'Daimler 6-cylinder petrol',
    armament: '2 x 57 mm 6-pdr guns, 3 x .303 machine guns',
    notes: 'Rhomboidal full-length track frame spanned 2.4 m trenches without a turret. Unsprung hull and open transmission exposed the crew to intense heat, exhaust, and mechanical noise.',
    silhouette: 'mark1',
  },
  {
    id: 'renault-ft',
    name: 'Renault FT',
    origin: 'France',
    year: 1917,
    era: 'WWI',
    weightT: 6.5,
    armorMm: 16,
    armorNote: '16 mm hull, 22 mm turret front',
    crew: 2,
    engineHp: 35,
    powerToWeight: 5.4,
    topSpeedKmh: 7,
    engineModel: 'Renault 4-cylinder petrol',
    armament: '1 x 37 mm Puteaux SA 18 gun',
    notes: 'Established the enduring armored layout: driver forward, 360-degree rotating turret midship, and isolated engine compartment behind a steel bulkhead.',
    silhouette: 'ft17',
  },
  {
    id: 't-34-76',
    name: 'T-34/76',
    origin: 'Soviet Union',
    year: 1940,
    era: 'WWII',
    weightT: 26.5,
    armorMm: 45,
    armorNote: '45 mm sloped 60 deg (~90 mm LoS)',
    crew: 4,
    engineHp: 500,
    powerToWeight: 18.9,
    topSpeedKmh: 53,
    engineModel: 'V-2-34 V12 diesel',
    armament: '1 x 76.2 mm F-34 tank gun',
    notes: 'Paired sloped rolled homogeneous armor with wide tracks, Christie coil-spring suspension, and an aluminum-block diesel engine suited to unpaved terrain.',
    silhouette: 't34',
  },
  {
    id: 'm4a3e8',
    name: 'M4A3E8 Sherman',
    origin: 'United States',
    year: 1944,
    era: 'WWII',
    weightT: 33.7,
    armorMm: 64,
    armorNote: '64 mm sloped 47 deg glacis',
    crew: 5,
    engineHp: 450,
    powerToWeight: 13.4,
    topSpeedKmh: 48,
    engineModel: 'Ford GAA V8 petrol',
    armament: '1 x 76 mm M1A2 gun',
    notes: 'Combined horizontal volute spring suspension (HVSS), wider T66 tracks, wet-stowage ammunition racks, and single-plane vertical stabilization for sustained field reliability.',
    silhouette: 'sherman',
  },
  {
    id: 't-72a',
    name: 'T-72A',
    origin: 'Soviet Union',
    year: 1979,
    era: 'Cold War',
    weightT: 41.5,
    armorMm: 410,
    armorNote: '410 mm est. RHA eq. composite',
    crew: 3,
    engineHp: 780,
    powerToWeight: 18.8,
    topSpeedKmh: 60,
    engineModel: 'V-46-6 V12 diesel',
    armament: '1 x 125 mm 2A46 smoothbore gun',
    notes: 'A hull-floor carousel autoloader removed the loader station, reducing crew to three and keeping overall roof height at 2.2 m behind a laminate glacis array.',
    silhouette: 't72',
  },
  {
    id: 'leopard-2a6',
    name: 'Leopard 2A6',
    origin: 'Germany',
    year: 2001,
    era: 'Modern',
    weightT: 62.3,
    armorMm: 750,
    armorNote: '750 mm est. RHA eq. modular wedge',
    crew: 4,
    engineHp: 1500,
    powerToWeight: 24.1,
    topSpeedKmh: 68,
    engineModel: 'MTU MB 873 Ka-501 diesel',
    armament: '1 x 120 mm Rh-120 L/55 smoothbore',
    notes: 'Modular spaced wedge armor protects the turret cheeks against long-rod penetrators, supported by a stabilized thermal fire-control suite and quick-change powerpack.',
    silhouette: 'leopard2',
  },
];

function getSilhouetteSvg(kind) {
  const shapes = {
    mark1: `
      <svg viewBox="0 0 180 96" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
        <rect x="28" y="16" width="124" height="14" rx="2" stroke-opacity="0.9"/>
        <rect x="28" y="66" width="124" height="14" rx="2" stroke-opacity="0.9"/>
        <line x1="40" y1="16" x2="40" y2="30" stroke-opacity="0.35"/>
        <line x1="60" y1="16" x2="60" y2="30" stroke-opacity="0.35"/>
        <line x1="80" y1="16" x2="80" y2="30" stroke-opacity="0.35"/>
        <line x1="100" y1="16" x2="100" y2="30" stroke-opacity="0.35"/>
        <line x1="120" y1="16" x2="120" y2="30" stroke-opacity="0.35"/>
        <line x1="140" y1="16" x2="140" y2="30" stroke-opacity="0.35"/>
        <line x1="40" y1="66" x2="40" y2="80" stroke-opacity="0.35"/>
        <line x1="60" y1="66" x2="60" y2="80" stroke-opacity="0.35"/>
        <line x1="80" y1="66" x2="80" y2="80" stroke-opacity="0.35"/>
        <line x1="100" y1="66" x2="100" y2="80" stroke-opacity="0.35"/>
        <line x1="120" y1="66" x2="120" y2="80" stroke-opacity="0.35"/>
        <line x1="140" y1="66" x2="140" y2="80" stroke-opacity="0.35"/>
        <rect x="38" y="30" width="104" height="36" fill="currentColor" fill-opacity="0.08"/>
        <polygon points="78,16 106,16 102,4 82,4" fill="currentColor" fill-opacity="0.16"/>
        <polygon points="78,80 106,80 102,92 82,92" fill="currentColor" fill-opacity="0.16"/>
        <line x1="102" y1="9" x2="126" y2="12" stroke-width="2"/>
        <line x1="102" y1="87" x2="126" y2="84" stroke-width="2"/>
        <line x1="118" y1="30" x2="118" y2="66" stroke-dasharray="3 3" stroke-opacity="0.5"/>
      </svg>`,
    ft17: `
      <svg viewBox="0 0 180 96" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
        <rect x="34" y="20" width="98" height="12" rx="2"/>
        <rect x="34" y="64" width="98" height="12" rx="2"/>
        <path d="M22 39h16v18H22z" stroke-opacity="0.75"/>
        <rect x="38" y="32" width="88" height="32" fill="currentColor" fill-opacity="0.08"/>
        <polygon points="126,34 142,40 142,56 126,62" fill="currentColor" fill-opacity="0.08"/>
        <circle cx="92" cy="48" r="14" fill="currentColor" fill-opacity="0.16"/>
        <line x1="106" y1="48" x2="138" y2="48" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="68" y1="32" x2="68" y2="64" stroke-opacity="0.45"/>
        <circle cx="92" cy="48" r="5" stroke-opacity="0.6"/>
      </svg>`,
    t34: `
      <svg viewBox="0 0 180 96" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
        <rect x="20" y="16" width="112" height="14" rx="2"/>
        <rect x="20" y="66" width="112" height="14" rx="2"/>
        <rect x="24" y="30" width="104" height="36" fill="currentColor" fill-opacity="0.08"/>
        <line x1="58" y1="30" x2="58" y2="66" stroke-opacity="0.4"/>
        <line x1="34" y1="36" x2="50" y2="36" stroke-opacity="0.5"/>
        <line x1="34" y1="48" x2="50" y2="48" stroke-opacity="0.5"/>
        <line x1="34" y1="60" x2="50" y2="60" stroke-opacity="0.5"/>
        <path d="M68 38c0-4 8-7 22-7 16 0 24 6 24 17s-8 17-24 17c-14 0-22-3-22-7z" fill="currentColor" fill-opacity="0.18"/>
        <line x1="114" y1="48" x2="164" y2="48" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="88" cy="48" r="5" stroke-opacity="0.6"/>
      </svg>`,
    sherman: `
      <svg viewBox="0 0 180 96" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
        <rect x="22" y="15" width="108" height="15" rx="2"/>
        <rect x="22" y="66" width="108" height="15" rx="2"/>
        <rect x="26" y="30" width="100" height="36" fill="currentColor" fill-opacity="0.08"/>
        <rect x="30" y="34" width="24" height="28" stroke-opacity="0.45"/>
        <path d="M60 35c6-5 44-7 48 13-4 20-42 18-48 13z" fill="currentColor" fill-opacity="0.18"/>
        <line x1="108" y1="48" x2="166" y2="48" stroke-width="2.6" stroke-linecap="round"/>
        <rect x="158" y="45" width="6" height="6" fill="currentColor"/>
        <circle cx="78" cy="44" r="5" stroke-opacity="0.6"/>
        <circle cx="80" cy="54" r="4" stroke-opacity="0.5"/>
      </svg>`,
    t72: `
      <svg viewBox="0 0 180 96" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
        <rect x="18" y="16" width="110" height="13" rx="2"/>
        <rect x="18" y="67" width="110" height="13" rx="2"/>
        <rect x="22" y="29" width="102" height="38" fill="currentColor" fill-opacity="0.08"/>
        <line x1="52" y1="29" x2="52" y2="67" stroke-opacity="0.4"/>
        <ellipse cx="82" cy="48" rx="28" ry="20" fill="currentColor" fill-opacity="0.18"/>
        <line x1="110" y1="48" x2="170" y2="48" stroke-width="2.8" stroke-linecap="round"/>
        <rect x="132" y="45.5" width="16" height="5" fill="currentColor"/>
        <circle cx="76" cy="40" r="4.5" stroke-opacity="0.6"/>
        <circle cx="76" cy="56" r="4.5" stroke-opacity="0.6"/>
        <rect x="16" y="34" width="6" height="28" stroke-opacity="0.5"/>
      </svg>`,
    leopard2: `
      <svg viewBox="0 0 180 96" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
        <rect x="14" y="14" width="118" height="14" rx="2"/>
        <rect x="14" y="68" width="118" height="14" rx="2"/>
        <rect x="18" y="28" width="110" height="40" fill="currentColor" fill-opacity="0.08"/>
        <line x1="44" y1="28" x2="44" y2="68" stroke-opacity="0.4"/>
        <line x1="22" y1="36" x2="40" y2="36" stroke-opacity="0.45"/>
        <line x1="22" y1="60" x2="40" y2="60" stroke-opacity="0.45"/>
        <polygon points="48,30 98,30 120,48 98,66 48,66" fill="currentColor" fill-opacity="0.2"/>
        <polyline points="98,30 112,48 98,66" stroke-opacity="0.55"/>
        <line x1="116" y1="48" x2="174" y2="48" stroke-width="3" stroke-linecap="round"/>
        <rect x="136" y="45" width="18" height="6" fill="currentColor"/>
        <circle cx="80" cy="41" r="4.5" stroke-opacity="0.6"/>
        <circle cx="80" cy="55" r="4.5" stroke-opacity="0.6"/>
      </svg>`,
  };
  return shapes[kind] || shapes.leopard2;
}

const state = {
  eraIndex: 0,
  filterEra: 'All',
  vehicleAId: 't-34-76',
  vehicleBId: 'leopard-2a6',
  activeModalId: null,
  lastFocusedBeforeModal: null,
  lastFocusedBeforeDrawer: null,
};

function byId(id) {
  return document.getElementById(id);
}

function getVehicle(id) {
  return VEHICLES.find((v) => v.id === id) || VEHICLES[0];
}

/* Header scroll condensation */
function initHeaderScroll() {
  const header = byId('site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* Slide-over navigation drawer */
function initDrawer() {
  const toggle = byId('menu-toggle');
  const drawer = byId('nav-drawer');
  const backdrop = byId('drawer-backdrop');
  const closeBtn = byId('drawer-close');
  if (!toggle || !drawer || !backdrop || !closeBtn) return;

  const openDrawer = () => {
    state.lastFocusedBeforeDrawer = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add('is-open'));
    toggle.setAttribute('aria-expanded', 'true');
    closeBtn.focus();
  };

  const closeDrawer = (restoreFocus = true) => {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      if (!drawer.classList.contains('is-open')) backdrop.hidden = true;
    }, 220);
    if (restoreFocus && state.lastFocusedBeforeDrawer instanceof HTMLElement) {
      state.lastFocusedBeforeDrawer.focus();
    }
  };

  toggle.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', () => closeDrawer(true));
  backdrop.addEventListener('click', () => closeDrawer(true));
  drawer.querySelectorAll('[data-drawer-link]').forEach((link) => {
    link.addEventListener('click', () => closeDrawer(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer(true);
    }
  });
}

/* Hero era switcher (01 / 03) */
function renderHeroEra() {
  const era = HERO_ERAS[state.eraIndex];
  const counterEl = byId('era-counter');
  const leadEl = byId('hero-lead');
  const nameEl = byId('era-name');
  const fillEl = byId('era-progress-fill');
  if (counterEl) counterEl.textContent = era.counter;
  if (leadEl) leadEl.textContent = era.lead;
  if (nameEl) nameEl.textContent = era.label;
  if (fillEl) fillEl.style.transform = `scaleX(${era.progress})`;
  document.querySelectorAll('[data-era-index]').forEach((tab) => {
    const idx = Number(tab.getAttribute('data-era-index'));
    tab.setAttribute('aria-selected', idx === state.eraIndex ? 'true' : 'false');
  });
}

function initHeroEra() {
  const cycleBtn = byId('era-cycle-btn');
  if (cycleBtn) {
    cycleBtn.addEventListener('click', () => {
      state.eraIndex = (state.eraIndex + 1) % HERO_ERAS.length;
      renderHeroEra();
    });
  }
  document.querySelectorAll('[data-era-index]').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.eraIndex = Number(tab.getAttribute('data-era-index'));
      renderHeroEra();
    });
  });
  renderHeroEra();
}

/* Chapter 01 — Dossier rendering and era filter */
function renderDossiers() {
  const list = byId('dossier-list');
  const empty = byId('dossier-empty');
  if (!list || !empty) return;

  const filtered = state.filterEra === 'All'
    ? VEHICLES
    : VEHICLES.filter((v) => v.era === state.filterEra);

  if (filtered.length === 0) {
    list.innerHTML = '';
    list.hidden = true;
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  list.hidden = false;
  list.innerHTML = filtered.map((v) => `
    <article class="dossier-card">
      <div class="dossier-top">
        <div>
          <div class="dossier-id">
            <span class="dossier-stripe" aria-hidden="true"></span>
            <span class="dossier-era">${v.year} ${v.era}</span>
          </div>
          <h3 class="dossier-name">${v.name}</h3>
          <p class="dossier-origin">${v.origin}</p>
        </div>
        <div class="dossier-silhouette">${getSilhouetteSvg(v.silhouette)}</div>
      </div>

      <dl class="dossier-specs">
        <div><dt>Weight</dt><dd>${v.weightT.toFixed(1)} t</dd></div>
        <div class="spec-highlight"><dt>Frontal armor</dt><dd>${v.armorMm} mm</dd></div>
        <div><dt>Crew</dt><dd>${v.crew}</dd></div>
        <div><dt>Engine</dt><dd>${v.engineHp} hp</dd></div>
      </dl>

      <div class="dossier-foot">
        <p class="dossier-armament">${v.armament}</p>
        <button type="button" class="inspect-btn" data-inspect-id="${v.id}">
          <span>Inspect</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </article>
  `).join('');

  list.querySelectorAll('[data-inspect-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openSpecModal(btn.getAttribute('data-inspect-id'), btn);
    });
  });
}

function initFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  const setEra = (era) => {
    state.filterEra = era;
    tabs.forEach((tab) => {
      tab.setAttribute('aria-selected', tab.getAttribute('data-era') === era ? 'true' : 'false');
    });
    renderDossiers();
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => setEra(tab.getAttribute('data-era')));
  });

  const resetBtn = byId('reset-filter-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => setEra('All'));
  }

  renderDossiers();
}

/* Spec modal */
function openSpecModal(vehicleId, triggerEl) {
  const modal = byId('spec-modal');
  if (!modal) return;
  const v = getVehicle(vehicleId);
  state.activeModalId = v.id;
  state.lastFocusedBeforeModal = triggerEl || document.activeElement;

  byId('modal-kicker').textContent = `${v.year} ${v.era} dossier / ${v.origin}`;
  byId('modal-title').textContent = v.name;
  byId('modal-blueprint').innerHTML = `
    ${getSilhouetteSvg(v.silhouette)}
    <span class="modal-bp-label">Top-down plan silhouette (not to common scale)</span>
  `;
  byId('modal-specs').innerHTML = `
    <div><dt>Combat weight</dt><dd>${v.weightT.toFixed(1)} t</dd></div>
    <div><dt>Frontal armor</dt><dd>${v.armorNote}</dd></div>
    <div><dt>Crew complement</dt><dd>${v.crew} personnel</dd></div>
    <div><dt>Powerplant</dt><dd>${v.engineHp} hp</dd></div>
    <div><dt>Power-to-weight</dt><dd>${v.powerToWeight.toFixed(1)} hp/t</dd></div>
    <div><dt>Top road speed</dt><dd>${v.topSpeedKmh} km/h</dd></div>
  `;
  byId('modal-armament').textContent = `Primary armament: ${v.armament}. Engine: ${v.engineModel}.`;
  byId('modal-notes').textContent = v.notes;

  if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
  }
  byId('modal-close').focus();
}

function closeSpecModal() {
  const modal = byId('spec-modal');
  if (!modal) return;
  if (typeof modal.close === 'function' && modal.open) {
    modal.close();
  } else {
    modal.removeAttribute('open');
  }
  if (state.lastFocusedBeforeModal instanceof HTMLElement) {
    state.lastFocusedBeforeModal.focus();
  }
}

function initSpecModal() {
  const modal = byId('spec-modal');
  if (!modal) return;

  byId('modal-close')?.addEventListener('click', closeSpecModal);
  byId('modal-dismiss-btn')?.addEventListener('click', closeSpecModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeSpecModal();
  });
  modal.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeSpecModal();
  });

  byId('modal-compare-btn')?.addEventListener('click', () => {
    if (state.activeModalId) {
      state.vehicleAId = state.activeModalId;
      syncComparatorSelects();
      renderComparator();
      closeSpecModal();
      byId('technology')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* Chapter 02 — Two-vehicle comparator */
const METRIC_DEFS = [
  { key: 'weightT', label: 'Combat weight', unit: 'metric tons (t)', max: 70, format: (n) => `${n.toFixed(1)} t` },
  { key: 'armorMm', label: 'Frontal armor thickness', unit: 'mm RHA eq.', max: 800, format: (n) => `${n} mm` },
  { key: 'powerToWeight', label: 'Power-to-weight ratio', unit: 'hp/t', max: 28, format: (n) => `${n.toFixed(1)} hp/t` },
  { key: 'topSpeedKmh', label: 'Top road speed', unit: 'km/h', max: 75, format: (n) => `${n} km/h` },
];

function syncComparatorSelects() {
  const selA = byId('vehicle-a-select');
  const selB = byId('vehicle-b-select');
  if (selA) selA.value = state.vehicleAId;
  if (selB) selB.value = state.vehicleBId;
}

function renderComparator() {
  const a = getVehicle(state.vehicleAId);
  const b = getVehicle(state.vehicleBId);
  const metaA = byId('vehicle-a-meta');
  const metaB = byId('vehicle-b-meta');
  const container = byId('comparison-metrics');
  if (!container) return;

  if (metaA) metaA.textContent = `${a.year} ${a.era} / ${a.origin} / ${a.crew} crew`;
  if (metaB) metaB.textContent = `${b.year} ${b.era} / ${b.origin} / ${b.crew} crew`;

  container.innerHTML = METRIC_DEFS.map((m) => {
    const valA = a[m.key];
    const valB = b[m.key];
    const ratioA = Math.max(0.02, Math.min(1, valA / m.max));
    const ratioB = Math.max(0.02, Math.min(1, valB / m.max));
    return `
      <div class="metric-row">
        <div class="metric-head">
          <span class="metric-label">${m.label}</span>
          <span class="metric-unit">${m.unit}</span>
        </div>
        <div class="metric-bars">
          <div class="bar-line">
            <span class="bar-vehicle-name">${a.name}</span>
            <div class="bar-track">
              <div class="bar-fill bar-fill-a" style="transform: scaleX(${ratioA.toFixed(4)})"></div>
            </div>
            <span class="bar-val">${m.format(valA)}</span>
          </div>
          <div class="bar-line">
            <span class="bar-vehicle-name">${b.name}</span>
            <div class="bar-track">
              <div class="bar-fill bar-fill-b" style="transform: scaleX(${ratioB.toFixed(4)})"></div>
            </div>
            <span class="bar-val">${m.format(valB)}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function initComparator() {
  const selA = byId('vehicle-a-select');
  const selB = byId('vehicle-b-select');
  const swapBtn = byId('swap-vehicles-btn');
  if (!selA || !selB) return;

  const optionsHtml = VEHICLES.map((v) => `<option value="${v.id}">${v.year} ${v.name}</option>`).join('');
  selA.innerHTML = optionsHtml;
  selB.innerHTML = optionsHtml;
  syncComparatorSelects();

  selA.addEventListener('change', () => {
    state.vehicleAId = selA.value;
    renderComparator();
  });
  selB.addEventListener('change', () => {
    state.vehicleBId = selB.value;
    renderComparator();
  });
  swapBtn?.addEventListener('click', () => {
    const tmp = state.vehicleAId;
    state.vehicleAId = state.vehicleBId;
    state.vehicleBId = tmp;
    syncComparatorSelects();
    renderComparator();
  });

  renderComparator();
}

/* Chapter 03 — Validated request form */
function initRequestForm() {
  const form = byId('request-form');
  const confirmBox = byId('request-confirm');
  const refEl = byId('confirm-ref');
  const summaryEl = byId('confirm-summary');
  const resetBtn = byId('request-reset-btn');
  if (!form || !confirmBox || !refEl || !summaryEl) return;

  const clearError = (fieldId, errId) => {
    const field = byId(fieldId);
    const err = byId(errId);
    if (field) field.removeAttribute('aria-invalid');
    if (err) err.textContent = '';
  };

  const setError = (fieldId, errId, msg) => {
    const field = byId(fieldId);
    const err = byId(errId);
    if (field) field.setAttribute('aria-invalid', 'true');
    if (err) err.textContent = msg;
  };

  ['req-name', 'req-email', 'req-topic', 'req-notes'].forEach((id) => {
    const errId = `err-${id.replace('req-', '')}`;
    byId(id)?.addEventListener('input', () => clearError(id, errId));
    byId(id)?.addEventListener('change', () => clearError(id, errId));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = byId('req-name').value.trim();
    const email = byId('req-email').value.trim();
    const topic = byId('req-topic').value.trim();

    let firstInvalid = null;
    if (name.length < 2) {
      setError('req-name', 'err-name', 'Enter a full name of at least 2 characters.');
      firstInvalid = firstInvalid || byId('req-name');
    } else {
      clearError('req-name', 'err-name');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('req-email', 'err-email', 'Enter a valid email address.');
      firstInvalid = firstInvalid || byId('req-email');
    } else {
      clearError('req-email', 'err-email');
    }

    if (!topic) {
      setError('req-topic', 'err-topic', 'Select an archive folio topic.');
      firstInvalid = firstInvalid || byId('req-topic');
    } else {
      clearError('req-topic', 'err-topic');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const code = Math.floor(1000 + (Date.now() % 9000));
    refEl.textContent = `Ref ARC-${code}`;
    summaryEl.textContent = `Logged ${topic} for ${name} (${email}). No data left this browser.`;
    form.hidden = true;
    confirmBox.hidden = false;
    resetBtn?.focus();
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    confirmBox.hidden = true;
    form.hidden = false;
    byId('req-name')?.focus();
  });
}

initHeaderScroll();
initDrawer();
initHeroEra();
initFilters();
initSpecModal();
initComparator();
initRequestForm();
