const LOTS = [
  {
    id: 'ethiopia-worka',
    name: 'Ethiopia Yirgacheffe',
    region: 'Worka Sakaro, Gedeb',
    roast: 'light',
    roastLabel: 'Light Filter',
    pips: 1,
    notes: 'Bergamot, white peach, jasmine',
    elevation: '2,150 m',
    process: 'Washed',
    roasted: 'Dec 22',
    price: 19.0,
  },
  {
    id: 'kenya-nyeri',
    name: 'Kenya Nyeri AA',
    region: 'Kii Washing Station',
    roast: 'light',
    roastLabel: 'Light Filter',
    pips: 1,
    notes: 'Blackcurrant, blood orange, hibiscus',
    elevation: '1,920 m',
    process: 'Double washed',
    roasted: 'Dec 22',
    price: 21.0,
  },
  {
    id: 'colombia-huila',
    name: 'Colombia Huila',
    region: 'Finca El Paraíso, Pitalito',
    roast: 'medium',
    roastLabel: 'Medium Omni',
    pips: 2,
    notes: 'Panela, toasted almond, red apple',
    elevation: '1,840 m',
    process: 'Anaerobic',
    roasted: 'Dec 22',
    price: 18.5,
  },
  {
    id: 'costa-rica-tarrazu',
    name: 'Costa Rica Tarrazú',
    region: 'La Pastora Mill, San Marcos',
    roast: 'medium',
    roastLabel: 'Medium Omni',
    pips: 2,
    notes: 'Apricot jam, milk chocolate, orange peel',
    elevation: '1,710 m',
    process: 'Yellow honey',
    roasted: 'Dec 22',
    price: 17.5,
  },
  {
    id: 'guatemala-antigua',
    name: 'Guatemala Antigua',
    region: 'La Minita, Volcán de Agua',
    roast: 'dark',
    roastLabel: 'Dark Espresso',
    pips: 3,
    notes: 'Dark cocoa, hazelnut, dried fig',
    elevation: '1,620 m',
    process: 'Washed',
    roasted: 'Dec 22',
    price: 18.0,
  },
  {
    id: 'sumatra-gayo',
    name: 'Sumatra Gayo',
    region: 'Bener Meriah, Aceh',
    roast: 'dark',
    roastLabel: 'Dark Espresso',
    pips: 3,
    notes: 'Cedar, molasses, dark plum',
    elevation: '1,550 m',
    process: 'Wet-hulled',
    roasted: 'Dec 22',
    price: 17.0,
  },
];

const ROAST_PROFILES = {
  ethiopia: {
    name: 'Ethiopia Yirgacheffe',
    subtitle: 'Washed heirloom, light filter profile',
    batch: 'Batch #2418',
    charge: '196 °C',
    crack: '07:42',
    dev: '13.4%',
    drop: '204 °C',
    points: [
      [0, 196], [1, 108], [2, 118], [3, 134], [4, 151],
      [5, 166], [6, 179], [7, 190], [7.7, 196], [8.9, 204],
    ],
    ror: [
      [1, 140], [3, 160], [5, 148], [7, 132], [8.9, 118],
    ],
    maillard: [4, 151],
    firstCrack: [7.7, 196],
    dropPoint: [8.9, 204],
    maxTime: 11,
  },
  colombia: {
    name: 'Colombia Huila',
    subtitle: 'Anaerobic caturra, medium omni profile',
    batch: 'Batch #2419',
    charge: '200 °C',
    crack: '08:12',
    dev: '16.2%',
    drop: '210 °C',
    points: [
      [0, 200], [1, 104], [2, 116], [3, 131], [4, 147],
      [5, 162], [6, 175], [7, 186], [8.2, 196], [9.8, 210],
    ],
    ror: [
      [1, 136], [3, 156], [5, 146], [7, 131], [9.8, 114],
    ],
    maillard: [4.2, 150],
    firstCrack: [8.2, 196],
    dropPoint: [9.8, 210],
    maxTime: 11,
  },
  guatemala: {
    name: 'Guatemala Antigua',
    subtitle: 'Washed bourbon, dark espresso profile',
    batch: 'Batch #2421',
    charge: '205 °C',
    crack: '08:24',
    dev: '19.8%',
    drop: '218 °C',
    points: [
      [0, 205], [1, 106], [2, 119], [3, 135], [4, 150],
      [5, 164], [6, 177], [7, 188], [8.4, 198], [10.5, 218],
    ],
    ror: [
      [1, 142], [3, 158], [5, 143], [7, 128], [10.5, 110],
    ],
    maillard: [4, 150],
    firstCrack: [8.4, 198],
    dropPoint: [10.5, 218],
    maxTime: 11,
  },
};

const BREW_METHODS = {
  v60: {
    label: 'cup',
    plural: 'cups',
    dosePerServing: 15,
    waterPerServing: 250,
    ratio: '1:16.7',
    grind: 'Medium-fine',
    time: '02:55',
    tempByOrigin: { ethiopia: 95, colombia: 93, guatemala: 91 },
  },
  aeropress: {
    label: 'press',
    plural: 'presses',
    dosePerServing: 14,
    waterPerServing: 200,
    ratio: '1:14.3',
    grind: 'Fine-medium',
    time: '02:00',
    tempByOrigin: { ethiopia: 94, colombia: 92, guatemala: 90 },
  },
  espresso: {
    label: 'shot',
    plural: 'shots',
    dosePerServing: 18,
    waterPerServing: 38,
    ratio: '1:2.1',
    grind: 'Espresso fine',
    time: '00:28',
    tempByOrigin: { ethiopia: 93, colombia: 93, guatemala: 92 },
  },
};

const STORAGE_BAG_KEY = 'cbc_roast_bag_v1';
const FREE_SHIPPING_THRESHOLD = 40;

const state = {
  filter: 'all',
  query: '',
  origin: 'ethiopia',
  method: 'v60',
  servings: 1,
  bag: loadBag(),
  lastFocused: null,
};

function loadBag() {
  try {
    const raw = localStorage.getItem(STORAGE_BAG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBag() {
  try {
    localStorage.setItem(STORAGE_BAG_KEY, JSON.stringify(state.bag));
  } catch {
    /* ignore storage quota errors */
  }
}

function formatMoney(val) {
  return `$${val.toFixed(2)}`;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

/* Header scroll state & mobile nav */
function initHeader() {
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const searchToggle = document.getElementById('search-toggle');
  const searchPanel = document.getElementById('search-panel');
  const searchInput = document.getElementById('bean-search');
  const searchForm = document.getElementById('search-form');
  const searchClear = document.getElementById('search-clear');

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  mobileToggle.addEventListener('click', () => {
    const nextOpen = mobileNav.hidden;
    mobileNav.hidden = !nextOpen;
    mobileToggle.setAttribute('aria-expanded', String(nextOpen));
  });

  mobileNav.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
      mobileNav.hidden = true;
      mobileToggle.setAttribute('aria-expanded', 'false');
    });
  });

  searchToggle.addEventListener('click', () => {
    const nextOpen = searchPanel.hidden;
    searchPanel.hidden = !nextOpen;
    searchToggle.setAttribute('aria-expanded', String(nextOpen));
    if (nextOpen) {
      searchInput.focus();
    }
  });

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value.trim().toLowerCase();
    renderLots();
  });

  searchForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    state.query = searchInput.value.trim().toLowerCase();
    renderLots();
    searchPanel.hidden = true;
    searchToggle.setAttribute('aria-expanded', 'false');
    document.getElementById('beans').scrollIntoView({ behavior: 'smooth' });
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    state.query = '';
    renderLots();
    searchInput.focus();
  });

  document.querySelectorAll('[data-reset-filter]').forEach((el) => {
    el.addEventListener('click', () => {
      state.filter = 'all';
      state.query = '';
      searchInput.value = '';
      syncFilterTabs();
      renderLots();
    });
  });
}

/* Catalog rendering & filtering */
function syncFilterTabs() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.filter === state.filter));
  });
}

function getFilteredLots() {
  return LOTS.filter((lot) => {
    const matchesRoast = state.filter === 'all' || lot.roast === state.filter;
    if (!matchesRoast) return false;
    if (!state.query) return true;
    const haystack = `${lot.name} ${lot.region} ${lot.notes} ${lot.process} ${lot.roastLabel}`.toLowerCase();
    return haystack.includes(state.query);
  });
}

function renderLots() {
  const grid = document.getElementById('lots-grid');
  const empty = document.getElementById('empty-state');
  const meta = document.getElementById('results-meta');
  const items = getFilteredLots();

  const countText = `${String(items.length).padStart(2, '0')} ${items.length === 1 ? 'lot' : 'lots'} available`;
  meta.textContent = state.query ? `${countText} for "${state.query}"` : countText;

  if (items.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = items.map((lot) => {
    const pips = [1, 2, 3].map((idx) => (
      `<span class="pip${idx <= lot.pips ? ' is-filled' : ''}" aria-hidden="true"></span>`
    )).join('');

    return `
      <article class="lot-card">
        <div class="lot-top">
          <span class="lot-roast">${lot.roastLabel}</span>
          <span class="roast-pips" aria-label="Roast depth ${lot.pips} of 3">${pips}</span>
        </div>
        <h3 class="lot-title">${lot.name}</h3>
        <p class="lot-region">${lot.region}</p>
        <p class="lot-notes">${lot.notes}</p>
        <dl class="lot-specs">
          <div>
            <dt>Elevation</dt>
            <dd>${lot.elevation}</dd>
          </div>
          <div>
            <dt>Process</dt>
            <dd>${lot.process}</dd>
          </div>
          <div>
            <dt>Roasted</dt>
            <dd>${lot.roasted}</dd>
          </div>
        </dl>
        <div class="lot-footer">
          <div>
            <span class="lot-price">${formatMoney(lot.price)}</span>
            <span class="lot-weight">250g bag</span>
          </div>
          <button class="btn-add" type="button" data-add-lot="${lot.id}">Add 250g Bag</button>
        </div>
      </article>
    `;
  }).join('');
}

function initCatalog() {
  const tablist = document.querySelector('.tablist');
  const tabs = [...tablist.querySelectorAll('.tab-btn')];

  tabs.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      syncFilterTabs();
      renderLots();
    });

    btn.addEventListener('keydown', (ev) => {
      let targetIdx = null;
      if (ev.key === 'ArrowRight') targetIdx = (index + 1) % tabs.length;
      if (ev.key === 'ArrowLeft') targetIdx = (index - 1 + tabs.length) % tabs.length;
      if (targetIdx !== null) {
        ev.preventDefault();
        tabs[targetIdx].focus();
        tabs[targetIdx].click();
      }
    });
  });

  document.getElementById('lots-grid').addEventListener('click', (ev) => {
    const addBtn = ev.target.closest('[data-add-lot]');
    if (!addBtn) return;
    addToBag(addBtn.dataset.addLot);
  });

  document.getElementById('reset-empty').addEventListener('click', () => {
    state.filter = 'all';
    state.query = '';
    const input = document.getElementById('bean-search');
    if (input) input.value = '';
    syncFilterTabs();
    renderLots();
  });

  renderLots();
}

/* Bag Drawer */
function addToBag(lotId) {
  const lot = LOTS.find((item) => item.id === lotId);
  if (!lot) return;
  const existing = state.bag.find((item) => item.id === lotId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ id: lot.id, qty: 1 });
  }
  saveBag();
  renderBag();
  showToast(`Added ${lot.name} (250g) to roast bag`);
}

function updateBagQty(lotId, delta) {
  const entry = state.bag.find((item) => item.id === lotId);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    state.bag = state.bag.filter((item) => item.id !== lotId);
  }
  saveBag();
  renderBag();
}

function removeFromBag(lotId) {
  state.bag = state.bag.filter((item) => item.id !== lotId);
  saveBag();
  renderBag();
}

function renderBag() {
  const countEl = document.getElementById('bag-count');
  const bagBtn = document.getElementById('bag-toggle');
  const container = document.getElementById('bag-items');
  const subtotalEl = document.getElementById('bag-subtotal');
  const shipEl = document.getElementById('shipping-note');
  const checkoutBtn = document.getElementById('bag-checkout');

  const totalCount = state.bag.reduce((sum, item) => sum + item.qty, 0);
  countEl.textContent = String(totalCount);
  bagBtn.setAttribute('aria-label', `Open roast bag, ${totalCount} ${totalCount === 1 ? 'item' : 'items'}`);

  let subtotal = 0;
  if (state.bag.length === 0) {
    container.innerHTML = '<p class="bag-empty">Your roast bag is empty. Select a 250g micro-lot to begin.</p>';
    checkoutBtn.disabled = true;
    checkoutBtn.style.opacity = '0.5';
  } else {
    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = '1';
    container.innerHTML = state.bag.map((entry) => {
      const lot = LOTS.find((item) => item.id === entry.id);
      if (!lot) return '';
      const lineTotal = lot.price * entry.qty;
      subtotal += lineTotal;
      return `
        <div class="bag-item">
          <div>
            <p class="bag-item-title">${lot.name}</p>
            <p class="bag-item-meta">${lot.roastLabel} / 250g bag</p>
          </div>
          <span class="bag-item-price">${formatMoney(lineTotal)}</span>
          <div class="bag-item-controls">
            <div class="qty-group">
              <button class="qty-btn" type="button" data-qty-minus="${lot.id}" aria-label="Decrease quantity of ${lot.name}">−</button>
              <span class="qty-val">${entry.qty}</span>
              <button class="qty-btn" type="button" data-qty-plus="${lot.id}" aria-label="Increase quantity of ${lot.name}">+</button>
            </div>
            <button class="remove-btn" type="button" data-remove-lot="${lot.id}">Remove</button>
          </div>
        </div>
      `;
    }).join('');
  }

  subtotalEl.textContent = formatMoney(subtotal);
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    shipEl.textContent = 'Free courier dispatch unlocked for this order.';
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
    shipEl.textContent = `Add ${formatMoney(remaining)} more for free courier dispatch.`;
  }
}

/* Overlays management */
function openOverlay(panelEl, triggerEl) {
  state.lastFocused = triggerEl || document.activeElement;
  document.getElementById('backdrop').hidden = false;
  panelEl.hidden = false;
  document.body.style.overflow = 'hidden';
  if (panelEl.id === 'bag-drawer') {
    document.getElementById('bag-toggle').setAttribute('aria-expanded', 'true');
    document.getElementById('bag-close').focus();
  } else if (panelEl.id === 'story-modal') {
    document.getElementById('story-close').focus();
  }
}

function closeOverlays() {
  const bagDrawer = document.getElementById('bag-drawer');
  const storyModal = document.getElementById('story-modal');
  bagDrawer.hidden = true;
  storyModal.hidden = true;
  document.getElementById('backdrop').hidden = true;
  document.getElementById('bag-toggle').setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
    state.lastFocused.focus();
  }
}

function initOverlays() {
  const bagDrawer = document.getElementById('bag-drawer');
  const storyModal = document.getElementById('story-modal');
  const bagToggle = document.getElementById('bag-toggle');
  const orderNote = document.getElementById('bag-order-note');

  bagToggle.addEventListener('click', () => {
    orderNote.hidden = true;
    openOverlay(bagDrawer, bagToggle);
  });

  document.getElementById('bag-close').addEventListener('click', closeOverlays);
  document.getElementById('story-close').addEventListener('click', closeOverlays);
  document.getElementById('backdrop').addEventListener('click', closeOverlays);

  document.querySelectorAll('[data-open-story]').forEach((btn) => {
    btn.addEventListener('click', () => openOverlay(storyModal, btn));
  });

  document.getElementById('bag-items').addEventListener('click', (ev) => {
    const minus = ev.target.closest('[data-qty-minus]');
    const plus = ev.target.closest('[data-qty-plus]');
    const remove = ev.target.closest('[data-remove-lot]');
    if (minus) updateBagQty(minus.dataset.qtyMinus, -1);
    if (plus) updateBagQty(plus.dataset.qtyPlus, 1);
    if (remove) removeFromBag(remove.dataset.removeLot);
  });

  document.getElementById('bag-checkout').addEventListener('click', () => {
    if (state.bag.length === 0) return;
    const count = state.bag.reduce((sum, i) => sum + i.qty, 0);
    state.bag = [];
    saveBag();
    renderBag();
    orderNote.textContent = `Sample order logged (${count} ${count === 1 ? 'bag' : 'bags'}). No payment charged.`;
    orderNote.hidden = false;
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && (!bagDrawer.hidden || !storyModal.hidden)) {
      closeOverlays();
    }
  });

  renderBag();
}

/* Roast Curve SVG & Brew Ratio Calculator */
function xForMin(min, maxTime) {
  return 56 + (min / maxTime) * 556;
}

function yForTemp(temp) {
  const minT = 95;
  const maxT = 230;
  return 264 - ((temp - minT) / (maxT - minT)) * 224;
}

function buildSmoothPath(coords) {
  if (coords.length < 2) return '';
  let d = `M ${coords[0][0].toFixed(1)} ${coords[0][1].toFixed(1)}`;
  for (let i = 1; i < coords.length; i += 1) {
    const [px, py] = coords[i - 1];
    const [cx, cy] = coords[i];
    const mx = (px + cx) / 2;
    d += ` C ${mx.toFixed(1)} ${py.toFixed(1)}, ${mx.toFixed(1)} ${cy.toFixed(1)}, ${cx.toFixed(1)} ${cy.toFixed(1)}`;
  }
  return d;
}

function renderRoastGrid() {
  const grid = document.getElementById('roast-grid');
  const temps = [100, 130, 160, 190, 220];
  const mins = [0, 2, 4, 6, 8, 10];

  const hLines = temps.map((t) => {
    const y = yForTemp(t).toFixed(1);
    return `
      <line x1="56" y1="${y}" x2="612" y2="${y}" stroke="rgba(244,236,226,0.1)" stroke-width="1"/>
      <text x="46" y="${Number(y) + 4}" text-anchor="end" fill="#CFC6BA" font-family="JetBrains Mono, monospace" font-size="11">${t}°</text>
    `;
  }).join('');

  const vLines = mins.map((m) => {
    const x = xForMin(m, 11).toFixed(1);
    return `
      <line x1="${x}" y1="40" x2="${x}" y2="264" stroke="rgba(244,236,226,0.06)" stroke-width="1"/>
      <text x="${x}" y="286" text-anchor="middle" fill="#CFC6BA" font-family="JetBrains Mono, monospace" font-size="11">${String(m).padStart(2, '0')}:00</text>
    `;
  }).join('');

  grid.innerHTML = `${hLines}${vLines}`;
}

function renderRoastAndRecipe() {
  const profile = ROAST_PROFILES[state.origin];
  const method = BREW_METHODS[state.method];

  document.getElementById('curve-origin').textContent = profile.name;
  document.getElementById('curve-sub').textContent = profile.subtitle;
  document.getElementById('curve-batch').textContent = profile.batch;
  document.getElementById('stat-charge').textContent = profile.charge;
  document.getElementById('stat-crack').textContent = profile.crack;
  document.getElementById('stat-dev').textContent = profile.dev;
  document.getElementById('stat-drop').textContent = profile.drop;

  const curveCoords = profile.points.map(([m, t]) => [xForMin(m, profile.maxTime), yForTemp(t)]);
  const rorCoords = profile.ror.map(([m, t]) => [xForMin(m, profile.maxTime), yForTemp(t)]);
  const curvePath = document.getElementById('roast-curve');
  const d = buildSmoothPath(curveCoords);
  curvePath.setAttribute('d', d);

  const lastPt = curveCoords[curveCoords.length - 1];
  const firstPt = curveCoords[0];
  document.getElementById('roast-area').setAttribute('d', `${d} L ${lastPt[0].toFixed(1)} 264 L ${firstPt[0].toFixed(1)} 264 Z`);
  document.getElementById('roast-ror').setAttribute('d', buildSmoothPath(rorCoords));

  const len = curvePath.getTotalLength();
  curvePath.style.strokeDasharray = `${len}`;
  curvePath.style.strokeDashoffset = `${len}`;
  requestAnimationFrame(() => {
    curvePath.style.strokeDashoffset = '0';
  });

  const markers = [
    { label: 'Maillard', pt: profile.maillard, dx: -10, dy: -16, anchor: 'end' },
    { label: 'First Crack', pt: profile.firstCrack, dx: -12, dy: -16, anchor: 'end' },
    { label: `Drop ${profile.drop}`, pt: profile.dropPoint, dx: 8, dy: -16, anchor: 'end' },
  ];

  document.getElementById('roast-markers').innerHTML = markers.map((item) => {
    const x = xForMin(item.pt[0], profile.maxTime).toFixed(1);
    const y = yForTemp(item.pt[1]).toFixed(1);
    return `
      <circle cx="${x}" cy="${y}" r="5" fill="#E8782D" stroke="#17100B" stroke-width="2"/>
      <text x="${Number(x) + item.dx}" y="${Number(y) + item.dy}" text-anchor="${item.anchor}" fill="#F4ECE2" font-family="Inter, sans-serif" font-size="12" font-weight="500">${item.label}</text>
    `;
  }).join('');

  const dose = method.dosePerServing * state.servings;
  const water = method.waterPerServing * state.servings;
  const temp = method.tempByOrigin[state.origin];

  document.getElementById('servings-val').textContent = `${state.servings} ${state.servings === 1 ? method.label : method.plural}`;
  document.getElementById('recipe-dose').textContent = `${dose} g`;
  document.getElementById('recipe-water').textContent = `${water} ml`;
  document.getElementById('recipe-ratio').textContent = method.ratio;
  document.getElementById('recipe-temp').textContent = `${temp} °C`;
  document.getElementById('recipe-grind').textContent = method.grind;
  document.getElementById('recipe-time').textContent = method.time;
}

function initRoastBench() {
  renderRoastGrid();

  document.querySelectorAll('[data-origin]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.origin = btn.dataset.origin;
      document.querySelectorAll('[data-origin]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderRoastAndRecipe();
    });
  });

  document.querySelectorAll('[data-method]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.method = btn.dataset.method;
      document.querySelectorAll('[data-method]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderRoastAndRecipe();
    });
  });

  document.getElementById('servings-range').addEventListener('input', (ev) => {
    state.servings = Number(ev.target.value);
    renderRoastAndRecipe();
  });

  renderRoastAndRecipe();
}

/* Subscription Form */
function getNextTuesday() {
  const now = new Date();
  const day = now.getDay();
  const diff = (2 - day + 7) % 7 || 7;
  const next = new Date(now);
  next.setDate(now.getDate() + diff);
  return next.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function initSubscription() {
  const form = document.getElementById('sub-form');
  const emailInput = document.getElementById('sub-email');
  const emailError = document.getElementById('sub-email-error');
  const confirmBox = document.getElementById('sub-confirm');
  const resetBtn = document.getElementById('sub-reset');

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const email = emailInput.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      emailError.textContent = 'Enter a valid email address to schedule your roast.';
      emailError.hidden = false;
      emailInput.focus();
      return;
    }

    emailError.hidden = true;
    document.getElementById('confirm-date').textContent = getNextTuesday();
    document.getElementById('confirm-email').textContent = email;
    document.getElementById('confirm-roast').textContent = document.getElementById('sub-roast').value;
    document.getElementById('confirm-grind').textContent = document.getElementById('sub-grind').value;
    document.getElementById('confirm-freq').textContent = document.getElementById('sub-freq').value;

    form.hidden = true;
    confirmBox.hidden = false;
    resetBtn.focus();
  });

  emailInput.addEventListener('input', () => {
    if (!emailError.hidden) {
      emailError.hidden = true;
    }
  });

  resetBtn.addEventListener('click', () => {
    confirmBox.hidden = true;
    form.hidden = false;
    emailInput.focus();
  });
}

initHeader();
initCatalog();
initOverlays();
initRoastBench();
initSubscription();
