const STORAGE_KEY = 'tb_saved_routes_v1';

const ROUTES = [
  {
    id: 'mont-blanc-north',
    code: 'EX-01',
    name: 'Aiguille du Midi Ridge',
    region: 'Chamonix, France',
    terrain: 'High Alpine',
    elevation: '3,842 m',
    duration: '4 Days',
    difficulty: 'Strenuous',
    window: 'Jun - Sep',
    price: '$2,180',
  },
  {
    id: 'vatna-crossing',
    code: 'EX-02',
    name: 'Vatnajokull Ice Cap',
    region: 'South Coast, Iceland',
    terrain: 'Glacier Traverse',
    elevation: '2,110 m',
    duration: '6 Days',
    difficulty: 'Technical',
    window: 'May - Aug',
    price: '$3,420',
  },
  {
    id: 'wadi-rum-crest',
    code: 'EX-03',
    name: 'Jabal Um Adaami Crest',
    region: 'Wadi Rum, Jordan',
    terrain: 'Desert Ridge',
    elevation: '1,854 m',
    duration: '5 Days',
    difficulty: 'Moderate',
    window: 'Oct - Apr',
    price: '$1,890',
  },
  {
    id: 'lofoten-fjords',
    code: 'EX-04',
    name: 'Reinefjord Outer Line',
    region: 'Lofoten, Norway',
    terrain: 'Sea Kayak',
    elevation: '0 - 450 m',
    duration: '5 Days',
    difficulty: 'Moderate',
    window: 'Jun - Aug',
    price: '$2,460',
  },
  {
    id: 'fitz-roy-circuit',
    code: 'EX-05',
    name: 'Laguna Sucia Circuit',
    region: 'El Chalten, Argentina',
    terrain: 'High Alpine',
    elevation: '3,405 m',
    duration: '7 Days',
    difficulty: 'Strenuous',
    window: 'Nov - Mar',
    price: '$3,290',
  },
  {
    id: 'jostedal-blue',
    code: 'EX-06',
    name: 'Jostedalsbreen North Run',
    region: 'Stryn, Norway',
    terrain: 'Glacier Traverse',
    elevation: '1,957 m',
    duration: '4 Days',
    difficulty: 'Technical',
    window: 'Jul - Sep',
    price: '$2,640',
  },
];

const PACK_DATA = {
  day: {
    label: 'Day Summit',
    weight: 4.8,
    water: 2.5,
    gain: 1150,
    volume: 24,
    items: [
      { name: 'Windproof alpine shell', weight: '0.42 kg' },
      { name: 'Insulated midlayer hoodie', weight: '0.38 kg' },
      { name: 'Hydration flasks & filter', weight: '0.48 kg' },
      { name: 'Trail food & electrolytes', weight: '0.65 kg' },
      { name: 'Navigation map & headlamp', weight: '0.24 kg' },
      { name: 'First-aid & bivy sack', weight: '0.35 kg' },
    ],
  },
  ridge: {
    label: '3-Day Ridge',
    weight: 8.4,
    water: 3.2,
    gain: 2680,
    volume: 42,
    items: [
      { name: '4-season ridge dome tent (shared)', weight: '1.35 kg' },
      { name: 'Down sleeping bag (-6 C)', weight: '0.92 kg' },
      { name: 'Insulated sleeping pad (R 4.2)', weight: '0.46 kg' },
      { name: 'Compact gas stove & pot', weight: '0.38 kg' },
      { name: 'Layered shell + thermal set', weight: '1.15 kg' },
      { name: 'Water system & 3-day rations', weight: '1.85 kg' },
    ],
  },
  glacier: {
    label: '7-Day Glacier',
    weight: 13.6,
    water: 3.8,
    gain: 4420,
    volume: 65,
    items: [
      { name: 'Expedition tent & snow stakes', weight: '2.10 kg' },
      { name: 'Sub-zero sleeping bag (-18 C)', weight: '1.45 kg' },
      { name: 'Steel crampons & ice axe', weight: '1.52 kg' },
      { name: 'Harness, rope & crevasse kit', weight: '1.88 kg' },
      { name: 'High-altitude down parka', weight: '0.84 kg' },
      { name: 'Fuel, stove & 7-day freeze-dry', weight: '3.20 kg' },
    ],
  },
};

const SEASON_MODS = {
  summer: { label: 'Summer', weightDelta: 0, waterDelta: 0, extra: null },
  shoulder: {
    label: 'Shoulder',
    weightDelta: 1.4,
    waterDelta: -0.2,
    extra: { name: 'Microspikes & thermal gloves', weight: '0.58 kg' },
  },
  winter: {
    label: 'Winter',
    weightDelta: 3.1,
    waterDelta: -0.4,
    extra: { name: 'Avalanche beacon, shovel & probe', weight: '1.12 kg' },
  },
};

const TRAILER_SLIDES = [
  {
    coord: '45.9237 N, 6.8694 E',
    heading: 'Day 01 — High camp above the treeline',
    body: 'Pitch yellow dome shelters along the granite shelf at 3,280 m before dusk winds drop below 18 km/h.',
    img: './assets/alpine-tent.webp',
    alt: 'Yellow dome tent pitched on snow below sharp alpine peaks',
  },
  {
    coord: '45.8812 N, 6.9128 E',
    heading: 'Day 02 — Glacier rope team ascent',
    body: 'Step onto hard morning neve at 04:30 with crampons set, tracking the eastern ridge line into first sun.',
    img: './assets/alpine-tent.webp',
    alt: 'Alpine ridge beneath deep blue sky at sunrise',
  },
  {
    coord: '45.8326 N, 6.8652 E',
    heading: 'Day 03 — Summit crest and descent window',
    body: 'Hold 15 minutes on the summit ridge for route checks, then descend to valley basecamp ahead of afternoon cloud cover.',
    img: './assets/alpine-tent.webp',
    alt: 'Jagged snow peaks towering above an expedition tent camp',
  },
];

let activeTerrain = 'All';
let activeTier = 'day';
let activeSeason = 'summer';
let activeSlide = 0;
let savedIds = loadSavedIds();

function loadSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => ROUTES.some((r) => r.id === id)) : [];
  } catch {
    return [];
  }
}

function persistSavedIds() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

/* Header scroll condensation */
const siteHeader = document.getElementById('site-header');
function syncHeader() {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 28);
}
window.addEventListener('scroll', syncHeader, { passive: true });
syncHeader();

/* Render routes */
const routesGrid = document.getElementById('routes-grid');
function renderRoutes() {
  const filtered = activeTerrain === 'All'
    ? ROUTES
    : ROUTES.filter((route) => route.terrain === activeTerrain);

  if (filtered.length === 0) {
    routesGrid.innerHTML = `
      <div class="empty-state">
        <p>00 routes match that terrain filter right now.</p>
        <button type="button" class="btn-pill btn-pill--yellow" id="reset-filter-btn">Show all routes</button>
      </div>
    `;
    document.getElementById('reset-filter-btn')?.addEventListener('click', () => {
      setActiveTerrain('All');
    });
    return;
  }

  routesGrid.innerHTML = filtered
    .map((route) => {
      const isSaved = savedIds.includes(route.id);
      return `
        <article class="route-card">
          <div class="route-card-top">
            <span class="route-terrain">${route.terrain}</span>
            <span class="route-code">${route.code}</span>
          </div>
          <div>
            <h3 class="route-title">${route.name}</h3>
            <p class="route-region">${route.region}</p>
          </div>
          <dl class="route-specs">
            <div class="spec-accent">
              <dt>Elevation</dt>
              <dd>${route.elevation}</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>${route.duration}</dd>
            </div>
            <div>
              <dt>Difficulty</dt>
              <dd>${route.difficulty}</dd>
            </div>
            <div>
              <dt>Window</dt>
              <dd>${route.window}</dd>
            </div>
          </dl>
          <div class="route-card-foot">
            <span class="route-price">${route.price}</span>
            <button
              type="button"
              class="save-btn btn-interactive ${isSaved ? 'is-saved' : ''}"
              data-save-id="${route.id}"
              aria-pressed="${isSaved ? 'true' : 'false'}"
            >
              ${isSaved ? 'Saved' : 'Save Route'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  routesGrid.querySelectorAll('[data-save-id]').forEach((btn) => {
    btn.addEventListener('click', () => toggleSaveRoute(btn.dataset.saveId));
  });
}

function setActiveTerrain(terrain) {
  activeTerrain = terrain;
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    const selected = tab.dataset.terrain === terrain;
    tab.classList.toggle('is-active', selected);
    tab.setAttribute('aria-selected', String(selected));
    if (selected) {
      routesGrid.setAttribute('aria-labelledby', tab.id);
    }
  });
  renderRoutes();
}

const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
filterTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => setActiveTerrain(tab.dataset.terrain));
  tab.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      const next = filterTabs[(index + 1) % filterTabs.length];
      next.focus();
      setActiveTerrain(next.dataset.terrain);
    } else if (event.key === 'ArrowLeft') {
      const prev = filterTabs[(index - 1 + filterTabs.length) % filterTabs.length];
      prev.focus();
      setActiveTerrain(prev.dataset.terrain);
    } else if (event.key === 'Home') {
      event.preventDefault();
      filterTabs[0].focus();
      setActiveTerrain(filterTabs[0].dataset.terrain);
    } else if (event.key === 'End') {
      event.preventDefault();
      filterTabs[filterTabs.length - 1].focus();
      setActiveTerrain(filterTabs[filterTabs.length - 1].dataset.terrain);
    }
  });
});

/* Saved routes & Trip Planner drawer */
const savedCountEl = document.getElementById('saved-count');
const mobileSavedCountEl = document.getElementById('mobile-saved-count');
const drawerBody = document.getElementById('drawer-body');
const tripDrawer = document.getElementById('trip-drawer');
const drawerBackdrop = document.getElementById('drawer-backdrop');
const openDrawerBtn = document.getElementById('open-drawer-btn');
const closeDrawerBtn = document.getElementById('close-drawer-btn');
const clearSavedBtn = document.getElementById('clear-saved-btn');
const drawerPlanCta = document.getElementById('drawer-plan-cta');

function syncSavedUI() {
  savedCountEl.textContent = String(savedIds.length);
  mobileSavedCountEl.textContent = String(savedIds.length);

  if (savedIds.length === 0) {
    drawerBody.innerHTML = `
      <div class="drawer-empty">
        00 routes saved yet. Select Save Route on any expedition card to compare departure windows here.
      </div>
    `;
    clearSavedBtn.disabled = true;
    clearSavedBtn.style.opacity = '0.45';
    return;
  }

  clearSavedBtn.disabled = false;
  clearSavedBtn.style.opacity = '1';

  drawerBody.innerHTML = savedIds
    .map((id) => {
      const r = ROUTES.find((item) => item.id === id);
      if (!r) return '';
      return `
        <div class="drawer-item">
          <div>
            <h3>${r.name}</h3>
            <p>${r.duration} · ${r.elevation} · ${r.window}</p>
          </div>
          <button type="button" class="drawer-remove-btn" data-remove-id="${r.id}" aria-label="Remove ${r.name}">Remove</button>
        </div>
      `;
    })
    .join('');

  drawerBody.querySelectorAll('[data-remove-id]').forEach((btn) => {
    btn.addEventListener('click', () => toggleSaveRoute(btn.dataset.removeId));
  });
}

function toggleSaveRoute(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((item) => item !== id);
  } else {
    savedIds = [...savedIds, id];
  }
  persistSavedIds();
  syncSavedUI();
  renderRoutes();
}

let lastFocusBeforeDrawer = null;
function openDrawer() {
  lastFocusBeforeDrawer = document.activeElement;
  drawerBackdrop.hidden = false;
  tripDrawer.hidden = false;
  tripDrawer.setAttribute('aria-hidden', 'false');
  openDrawerBtn.setAttribute('aria-expanded', 'true');
  closeDrawerBtn.focus();
}

function closeDrawer() {
  drawerBackdrop.hidden = true;
  tripDrawer.hidden = true;
  tripDrawer.setAttribute('aria-hidden', 'true');
  openDrawerBtn.setAttribute('aria-expanded', 'false');
  lastFocusBeforeDrawer?.focus();
}

openDrawerBtn.addEventListener('click', openDrawer);
closeDrawerBtn.addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);
drawerPlanCta.addEventListener('click', closeDrawer);
clearSavedBtn.addEventListener('click', () => {
  savedIds = [];
  persistSavedIds();
  syncSavedUI();
  renderRoutes();
});

/* Mobile nav */
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');
const mobileNavBackdrop = document.getElementById('mobile-nav-backdrop');
const closeMobileNavBtn = document.getElementById('close-mobile-nav');
const mobileOpenDrawer = document.getElementById('mobile-open-drawer');

function openMobileNav() {
  mobileNav.hidden = false;
  mobileNavBackdrop.hidden = false;
  mobileMenuBtn.setAttribute('aria-expanded', 'true');
  closeMobileNavBtn.focus();
}

function closeMobileNav() {
  mobileNav.hidden = true;
  mobileNavBackdrop.hidden = true;
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

mobileMenuBtn.addEventListener('click', openMobileNav);
closeMobileNavBtn.addEventListener('click', closeMobileNav);
mobileNavBackdrop.addEventListener('click', closeMobileNav);
mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileNav);
});
mobileOpenDrawer.addEventListener('click', () => {
  closeMobileNav();
  openDrawer();
});

/* Calculator */
function renderCalculator() {
  const tier = PACK_DATA[activeTier];
  const season = SEASON_MODS[activeSeason];
  const totalWeight = (tier.weight + season.weightDelta).toFixed(1);
  const totalWater = Math.max(1.8, tier.water + season.waterDelta).toFixed(1);
  const extraVolume = activeSeason === 'winter' ? 10 : activeSeason === 'shoulder' ? 4 : 0;

  document.getElementById('calc-weight').textContent = `${totalWeight} kg`;
  document.getElementById('calc-water').textContent = `${totalWater} L`;
  document.getElementById('calc-gain').textContent = `${tier.gain.toLocaleString('en-US')} m`;
  document.getElementById('calc-volume').textContent = `${tier.volume + extraVolume} L`;
  document.getElementById('calc-summary-tag').textContent = `${tier.label} · ${season.label}`;

  const gearItems = season.extra ? [...tier.items, season.extra] : tier.items;
  document.getElementById('gear-list').innerHTML = gearItems
    .map(
      (item) => `
        <li class="gear-item">
          <span class="gear-item-name">${item.name}</span>
          <span class="gear-item-weight">${item.weight}</span>
        </li>
      `
    )
    .join('');
}

document.querySelectorAll('[data-tier]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeTier = btn.dataset.tier;
    document.querySelectorAll('[data-tier]').forEach((b) => {
      const active = b.dataset.tier === activeTier;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderCalculator();
  });
});

document.querySelectorAll('[data-season]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeSeason = btn.dataset.season;
    document.querySelectorAll('[data-season]').forEach((b) => {
      const active = b.dataset.season === activeSeason;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    renderCalculator();
  });
});

/* Departure form */
const routeSelect = document.getElementById('input-route');
routeSelect.innerHTML = ROUTES.map(
  (route) => `<option value="${route.id}">${route.name} (${route.window})</option>`
).join('');

const form = document.getElementById('departure-form');
const confirmation = document.getElementById('form-confirmation');
const resetFormBtn = document.getElementById('reset-form-btn');

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    error.textContent = message;
  } else {
    input.removeAttribute('aria-invalid');
    error.textContent = '';
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('input-name').value.trim();
  const email = document.getElementById('input-email').value.trim();
  const routeId = routeSelect.value;
  const groupVal = Number(document.getElementById('input-group').value);

  let valid = true;
  if (name.length < 2) {
    setFieldError('input-name', 'error-name', 'Enter your full name.');
    valid = false;
  } else {
    setFieldError('input-name', 'error-name', '');
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setFieldError('input-email', 'error-email', 'Enter a valid email address.');
    valid = false;
  } else {
    setFieldError('input-email', 'error-email', '');
  }

  if (!routeId) {
    setFieldError('input-route', 'error-route', 'Select an expedition route.');
    valid = false;
  } else {
    setFieldError('input-route', 'error-route', '');
  }

  if (!Number.isInteger(groupVal) || groupVal < 1 || groupVal > 8) {
    setFieldError('input-group', 'error-group', 'Choose between 1 and 8 travelers.');
    valid = false;
  } else {
    setFieldError('input-group', 'error-group', '');
  }

  if (!valid) return;

  const selectedRoute = ROUTES.find((r) => r.id === routeId) || ROUTES[0];
  const code = `TB-${String(1200 + (name.length * 137 + groupVal * 91) % 8700)}`;

  document.getElementById('confirm-code').textContent = code;
  document.getElementById('confirm-message').textContent =
    `Saved provisional request for ${name}. Guide notes would be sent to ${email} on a live departure desk.`;
  document.getElementById('confirm-route').textContent = selectedRoute.name;
  document.getElementById('confirm-group').textContent = `${groupVal} ${groupVal === 1 ? 'traveler' : 'travelers'}`;
  document.getElementById('confirm-window').textContent = `${selectedRoute.window} · Mock hold`;

  form.hidden = true;
  confirmation.hidden = false;
});

resetFormBtn.addEventListener('click', () => {
  form.reset();
  document.getElementById('input-group').value = '2';
  form.hidden = false;
  confirmation.hidden = true;
  document.getElementById('input-name').focus();
});

/* Trailer storyboard modal */
const trailerModal = document.getElementById('trailer-modal');
const watchTrailerBtn = document.getElementById('watch-trailer-btn');
const closeTrailerBtn = document.getElementById('close-trailer-btn');
const modalPrevBtn = document.getElementById('modal-prev-btn');
const modalNextBtn = document.getElementById('modal-next-btn');

function renderSlide() {
  const slide = TRAILER_SLIDES[activeSlide];
  const img = document.getElementById('modal-slide-img');
  img.src = slide.img;
  img.alt = slide.alt;
  document.getElementById('modal-slide-coord').textContent = slide.coord;
  document.getElementById('modal-slide-heading').textContent = slide.heading;
  document.getElementById('modal-slide-body').textContent = slide.body;

  document.querySelectorAll('.step-dot').forEach((dot, idx) => {
    const active = idx === activeSlide;
    dot.classList.toggle('is-active', active);
    dot.setAttribute('aria-selected', String(active));
  });
}

watchTrailerBtn.addEventListener('click', () => {
  activeSlide = 0;
  renderSlide();
  trailerModal.showModal();
});

closeTrailerBtn.addEventListener('click', () => trailerModal.close());
trailerModal.addEventListener('click', (event) => {
  if (event.target === trailerModal) trailerModal.close();
});

modalPrevBtn.addEventListener('click', () => {
  activeSlide = (activeSlide - 1 + TRAILER_SLIDES.length) % TRAILER_SLIDES.length;
  renderSlide();
});

modalNextBtn.addEventListener('click', () => {
  activeSlide = (activeSlide + 1) % TRAILER_SLIDES.length;
  renderSlide();
});

document.querySelectorAll('.step-dot').forEach((dot) => {
  dot.addEventListener('click', () => {
    activeSlide = Number(dot.dataset.slide);
    renderSlide();
  });
});

/* Global Escape handler */
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!tripDrawer.hidden) closeDrawer();
    if (!mobileNav.hidden) closeMobileNav();
  }
});

/* Scroll reveals */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

/* Initial paint */
renderRoutes();
syncSavedUI();
renderCalculator();
