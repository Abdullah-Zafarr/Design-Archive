(() => {
  'use strict';

  const STORAGE_CRATE = 'naturally-good-crate-v1';
  const STORAGE_DELIVERY = 'naturally-good-delivery-v1';

  const HERO_SLIDES = [
    {
      kicker: 'FROM<br>HAPPY FARMS',
      lead: 'Fresh dairy, the way<br>it&apos;s meant to be.',
      status: 'From happy farms. Fresh dairy, the way it is meant to be.',
    },
    {
      kicker: 'MORNING<br>GLASS DROP',
      lead: 'Unhomogenized milk bottled<br>before sunrise in glass.',
      status: 'Morning glass drop. Unhomogenized milk bottled before sunrise in glass.',
    },
    {
      kicker: 'THREE<br>FAMILY HERDS',
      lead: 'Open pasture grazing<br>along the east valley.',
      status: 'Three family herds. Open pasture grazing along the east valley.',
    },
  ];

  const PRODUCT_ART = {
    milk: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="44" y="16" width="32" height="10" rx="3" fill="#436AB5" stroke="#2C1C16"/>
      <path d="M46 26 L46 42 C46 47 36 52 36 62 L36 102 C36 105.3 38.7 108 42 108 L78 108 C81.3 108 84 105.3 84 102 L84 62 C84 52 74 47 74 42 L74 26" fill="#FBF6F1"/>
      <path d="M36 70 L84 70 L84 102 C84 105.3 81.3 108 78 108 L42 108 C38.7 108 36 105.3 36 102 Z" fill="#FFFFFF" stroke="none"/>
      <rect x="36" y="68" width="48" height="24" fill="#F7ECE6" stroke="#2C1C16"/>
      <line x1="46" y1="80" x2="74" y2="80" stroke="#436AB5" stroke-width="2"/>
    </svg>`,
    creamMilk: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="44" y="16" width="32" height="10" rx="3" fill="#2C1C16"/>
      <path d="M46 26 L46 42 C46 47 36 52 36 62 L36 102 C36 105.3 38.7 108 42 108 L78 108 C81.3 108 84 105.3 84 102 L84 62 C84 52 74 47 74 42 L74 26" fill="#FBF6F1"/>
      <path d="M38 56 C46 54 74 54 82 56 L82 72 L38 72 Z" fill="#E9D8C7" stroke="none"/>
      <rect x="36" y="72" width="48" height="22" fill="#436AB5" stroke="#2C1C16"/>
      <line x1="48" y1="83" x2="72" y2="83" stroke="#F7ECE6" stroke-width="2"/>
    </svg>`,
    butter: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="18" y="82" width="84" height="12" rx="4" fill="#FBF6F1"/>
      <path d="M26 82 L26 52 C26 48.7 28.7 46 32 46 L88 46 C91.3 46 94 48.7 94 52 L94 82" fill="#F4E2C4"/>
      <line x1="44" y1="46" x2="44" y2="82" stroke-dasharray="4 4"/>
      <path d="M48 36 C48 31.6 53.4 28 60 28 C66.6 28 72 31.6 72 36" stroke="#2C1C16"/>
      <line x1="60" y1="62" x2="82" y2="62" stroke="#436AB5"/>
    </svg>`,
    yogurt: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="32" y="28" width="56" height="12" rx="4" fill="#436AB5"/>
      <path d="M36 40 L30 96 C29.5 101 33.4 105 38.4 105 L81.6 105 C86.6 105 90.5 101 90 96 L84 40 Z" fill="#FBF6F1"/>
      <rect x="35" y="64" width="50" height="24" fill="#F7ECE6"/>
      <circle cx="60" cy="76" r="5" fill="#436AB5" stroke="none"/>
    </svg>`,
    cheese: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M22 66 L76 34 L100 58 L100 90 L22 90 Z" fill="#EBD3AC"/>
      <path d="M22 66 L100 58 L100 90 L22 90 Z" fill="#F4E2C4"/>
      <circle cx="48" cy="78" r="5" fill="#D5BA92" stroke="#2C1C16" stroke-width="1.5"/>
      <circle cx="76" cy="72" r="4" fill="#D5BA92" stroke="#2C1C16" stroke-width="1.5"/>
      <circle cx="64" cy="52" r="3" fill="#D5BA92" stroke="none"/>
    </svg>`,
    cultured: `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="26" y="42" width="68" height="50" rx="12" fill="#FBF6F1"/>
      <path d="M26 56 L94 56" stroke="#2C1C16"/>
      <rect x="44" y="34" width="32" height="8" rx="4" fill="#436AB5"/>
      <line x1="42" y1="74" x2="78" y2="74" stroke="#436AB5"/>
    </svg>`,
  };

  const PRODUCTS = [
    {
      id: 'whole-milk-1l',
      idx: '01',
      name: 'Pasture Whole Milk',
      category: 'Whole Milk',
      badge: 'Grass-Fed',
      note: 'Unhomogenized cream-top glass bottle with soft clover sweetness.',
      butterfat: '4.1%',
      origin: 'Meadowbrook',
      bottled: '06:00',
      size: '1 L glass',
      price: 4.80,
      deposit: 1.50,
      art: 'milk',
    },
    {
      id: 'jersey-gold-750',
      idx: '02',
      name: 'Jersey Gold Milk',
      category: 'Whole Milk',
      badge: 'Raw A2',
      note: 'Rich golden cream line drawn exclusively from morning Jersey grazing.',
      butterfat: '5.2%',
      origin: 'Clover Hill',
      bottled: '05:45',
      size: '750 ml glass',
      price: 5.60,
      deposit: 1.50,
      art: 'creamMilk',
    },
    {
      id: 'cultured-butter-250',
      idx: '03',
      name: 'Sea Salt Cultured Butter',
      category: 'Cultured Butter',
      badge: '24h Cultured',
      note: 'Slow-ripened sweet cream churned in small wooden batches with flaky salt.',
      butterfat: '84.0%',
      origin: 'Alder Creek',
      bottled: '06:20',
      size: '250 g block',
      price: 6.40,
      deposit: 0,
      art: 'butter',
    },
    {
      id: 'unsalted-butter-250',
      idx: '04',
      name: 'Sweet Pasture Butter',
      category: 'Cultured Butter',
      badge: 'Grass-Fed',
      note: 'Clean hazelnut aroma tailored for warm toast and pastry lamination.',
      butterfat: '84.0%',
      origin: 'Meadowbrook',
      bottled: '06:30',
      size: '250 g block',
      price: 6.20,
      deposit: 0,
      art: 'butter',
    },
    {
      id: 'farm-yogurt-500',
      idx: '05',
      name: 'Strained Farm Yogurt',
      category: 'Farm Yogurt',
      badge: 'Live Culture',
      note: 'Thick cloth-strained whole milk yogurt with a crisp cultured finish.',
      butterfat: '4.4%',
      origin: 'Clover Hill',
      bottled: '06:10',
      size: '500 g jar',
      price: 5.20,
      deposit: 1.50,
      art: 'yogurt',
    },
    {
      id: 'raw-cheddar-300',
      idx: '06',
      name: 'Cave-Aged Meadow Cheese',
      category: 'Raw Cheese',
      badge: '9 mo Aged',
      note: 'Clothbound raw cow milk wedge matured on cedar planks for crystalline bite.',
      butterfat: '33.5%',
      origin: 'Alder Creek',
      bottled: 'LOT 18',
      size: '300 g wedge',
      price: 9.80,
      deposit: 0,
      art: 'cheese',
    },
  ];

  const FARMS = [
    {
      id: 'meadowbrook',
      idx: '01',
      code: 'LOT MB-042',
      name: 'Meadowbrook Dairy',
      zone: 'East Valley',
      breed: '42 Holsteins & Jerseys',
      note: 'Open ryegrass and white clover flats along the east brook. Unhomogenized cream line rises naturally inside 14 hours.',
      grassHours: '19 hrs',
      herd: '42 head',
      collection: '04:30',
      yield: '640 L',
      duration: 'Total transit: 3h 15m',
      timeline: [
        { time: '04:30', sub: 'East parlor draw' },
        { time: '05:15', sub: 'Chilled to 3.4 C' },
        { time: '06:00', sub: 'MB-042 glass seal' },
        { time: '07:45', sub: 'Empty rinse return' },
      ],
    },
    {
      id: 'cloverhill',
      idx: '02',
      code: 'LOT CH-028',
      name: 'Clover Hill Creamery',
      zone: 'North Ridge',
      breed: '28 Brown Swiss & Jersey',
      note: 'Limestone hillside pasture with wild thyme and meadow fescue. Produces high-butterfat cream reserved for yogurt and Jersey Gold milk.',
      grassHours: '20 hrs',
      herd: '28 head',
      collection: '04:15',
      yield: '410 L',
      duration: 'Total transit: 3h 05m',
      timeline: [
        { time: '04:15', sub: 'Ridge barn draw' },
        { time: '04:55', sub: 'Chilled to 3.2 C' },
        { time: '05:45', sub: 'CH-028 jar seal' },
        { time: '07:20', sub: 'North route drop' },
      ],
    },
    {
      id: 'aldercreek',
      idx: '03',
      code: 'LOT AC-036',
      name: 'Alder Creek Farm',
      zone: 'River Bend',
      breed: '36 Ayrshire',
      note: 'Alluvial riverbend meadows grazed rotationally every three days. Primary source for cultured butter churns and clothbound raw cheese.',
      grassHours: '18 hrs',
      herd: '36 head',
      collection: '04:45',
      yield: '520 L',
      duration: 'Total transit: 3h 00m',
      timeline: [
        { time: '04:45', sub: 'Creekside draw' },
        { time: '05:30', sub: 'Chilled to 3.5 C' },
        { time: '06:20', sub: 'AC-036 batch cut' },
        { time: '07:45', sub: 'River route drop' },
      ],
    },
  ];

  // State
  let activeCategory = 'All';
  let searchQuery = '';
  let activeFarmId = 'meadowbrook';
  let crate = loadJSON(STORAGE_CRATE, {});
  let delivery = loadJSON(STORAGE_DELIVERY, null);

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable
    }
  }

  function formatMoney(val) {
    return `$${val.toFixed(2)}`;
  }

  // Header scroll condensation
  const header = document.getElementById('site-header');
  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Hero dots slider
  const heroDots = document.querySelectorAll('.hero-dot');
  const heroKicker = document.getElementById('hero-kicker');
  const heroLead = document.getElementById('hero-lead');
  const heroStatus = document.getElementById('hero-lot-status');

  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide);
      const slide = HERO_SLIDES[idx];
      if (!slide) return;
      heroDots.forEach((d) => {
        const selected = d === dot;
        d.classList.toggle('is-active', selected);
        d.setAttribute('aria-selected', String(selected));
      });
      heroKicker.innerHTML = slide.kicker;
      heroLead.innerHTML = slide.lead;
      heroStatus.textContent = slide.status;
    });
  });

  // Render products
  const productGrid = document.getElementById('product-grid');
  const emptyState = document.getElementById('empty-state');
  const searchInput = document.getElementById('catalog-search');
  const categoryTabs = document.querySelectorAll('.filter-tab');

  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.note.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }

  function renderProducts() {
    const list = getFilteredProducts();
    if (list.length === 0) {
      productGrid.innerHTML = '';
      productGrid.hidden = true;
      emptyState.hidden = false;
      return;
    }

    productGrid.hidden = false;
    emptyState.hidden = true;

    productGrid.innerHTML = list
      .map((p) => {
        const qty = crate[p.id] || 0;
        const btnLabel = qty > 0 ? `In crate (${qty})` : 'Add to crate';
        const addedClass = qty > 0 ? 'is-added' : '';
        return `
          <article class="product-card" data-id="${p.id}">
            <div>
              <div class="product-top">
                <span class="product-badge">${p.badge}</span>
                <span class="product-idx">${p.idx}</span>
              </div>
              <div class="product-art">${PRODUCT_ART[p.art] || PRODUCT_ART.milk}</div>
              <h3 class="product-title">${p.name}</h3>
              <p class="product-note">${p.note}</p>
              <dl class="product-specs">
                <div>
                  <dt>Butterfat</dt>
                  <dd>${p.butterfat}</dd>
                </div>
                <div>
                  <dt>Origin</dt>
                  <dd>${p.origin}</dd>
                </div>
                <div>
                  <dt>Bottled</dt>
                  <dd>${p.bottled}</dd>
                </div>
              </dl>
            </div>
            <div class="product-footer">
              <div>
                <span class="product-price">${formatMoney(p.price)}</span>
                <span class="product-size">${p.size}</span>
              </div>
              <button type="button" class="add-btn btn-interactive ${addedClass}" data-add="${p.id}" aria-label="Add ${p.name} to morning crate">
                ${btnLabel}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  productGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    const id = btn.dataset.add;
    crate[id] = (crate[id] || 0) + 1;
    saveJSON(STORAGE_CRATE, crate);
    updateCrateUI();
    renderProducts();
  });

  categoryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.category;
      categoryTabs.forEach((t) => {
        const selected = t === tab;
        t.classList.toggle('is-active', selected);
        t.setAttribute('aria-selected', String(selected));
      });
      renderProducts();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  document.getElementById('reset-filters').addEventListener('click', () => {
    activeCategory = 'All';
    searchQuery = '';
    searchInput.value = '';
    categoryTabs.forEach((t) => {
      const selected = t.dataset.category === 'All';
      t.classList.toggle('is-active', selected);
      t.setAttribute('aria-selected', String(selected));
    });
    renderProducts();
    searchInput.focus();
  });

  // Header search icon jumps straight to catalog search input
  document.getElementById('search-open').addEventListener('click', () => {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => searchInput.focus({ preventScroll: true }), 420);
  });

  // Crate Drawer & Persistence
  const bagCountEl = document.getElementById('bag-count');
  const crateOpenBtn = document.getElementById('crate-open');
  const crateCloseBtn = document.getElementById('crate-close');
  const crateDrawer = document.getElementById('crate-drawer');
  const crateBackdrop = document.getElementById('crate-backdrop');
  const crateBody = document.getElementById('crate-body');
  const crateSubtitle = document.getElementById('crate-subtitle');
  const crateSubtotal = document.getElementById('crate-subtotal');
  const crateDeposit = document.getElementById('crate-deposit');
  const crateTotal = document.getElementById('crate-total');
  const crateCheckout = document.getElementById('crate-checkout');

  function getCrateSummary() {
    let items = 0;
    let subtotal = 0;
    let deposit = 0;
    Object.entries(crate).forEach(([id, qty]) => {
      if (qty <= 0) return;
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;
      items += qty;
      subtotal += product.price * qty;
      deposit += product.deposit * qty;
    });
    return { items, subtotal, deposit, total: subtotal + deposit };
  }

  function updateCrateUI() {
    const summary = getCrateSummary();
    bagCountEl.textContent = String(summary.items);
    crateOpenBtn.setAttribute('aria-label', `Open dairy crate, ${summary.items} ${summary.items === 1 ? 'item' : 'items'}`);
    crateSubtitle.textContent = `${summary.items} ${summary.items === 1 ? 'item' : 'items'} saved`;
    crateSubtotal.textContent = formatMoney(summary.subtotal);
    crateDeposit.textContent = formatMoney(summary.deposit);
    crateTotal.textContent = formatMoney(summary.total);

    const entries = Object.entries(crate).filter(([, qty]) => qty > 0);
    if (entries.length === 0) {
      crateBody.innerHTML = `
        <div class="crate-empty">
          <p>Your morning crate is empty.</p>
          <p>Add whole milk, cultured butter, yogurt, or raw cheese to hold items for the next drop.</p>
        </div>
      `;
      crateCheckout.hidden = true;
      return;
    }

    crateCheckout.hidden = false;
    crateBody.innerHTML = entries
      .map(([id, qty]) => {
        const p = PRODUCTS.find((item) => item.id === id);
        if (!p) return '';
        return `
          <div class="crate-item">
            <div>
              <p class="crate-item-name">${p.name}</p>
              <p class="crate-item-meta">${formatMoney(p.price)} · ${p.size}</p>
            </div>
            <div class="crate-controls">
              <button type="button" class="qty-btn" data-qty-id="${p.id}" data-delta="-1" aria-label="Decrease quantity of ${p.name}">−</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-btn" data-qty-id="${p.id}" data-delta="1" aria-label="Increase quantity of ${p.name}">+</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  crateBody.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qty-id]');
    if (!btn) return;
    const id = btn.dataset.qtyId;
    const delta = Number(btn.dataset.delta);
    const next = (crate[id] || 0) + delta;
    if (next <= 0) delete crate[id];
    else crate[id] = next;
    saveJSON(STORAGE_CRATE, crate);
    updateCrateUI();
    renderProducts();
  });

  // Accessible Drawer Helpers
  let lastTrigger = null;

  function openDrawer(drawer, backdrop, trigger, focusTarget) {
    lastTrigger = trigger;
    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
    });
    trigger.setAttribute('aria-expanded', 'true');
    if (focusTarget) focusTarget.focus();
  }

  function closeDrawer(drawer, backdrop, trigger) {
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
    window.setTimeout(() => {
      backdrop.hidden = true;
      drawer.hidden = true;
    }, 260);
    if (lastTrigger) lastTrigger.focus();
  }

  crateOpenBtn.addEventListener('click', () => openDrawer(crateDrawer, crateBackdrop, crateOpenBtn, crateCloseBtn));
  crateCloseBtn.addEventListener('click', () => closeDrawer(crateDrawer, crateBackdrop, crateOpenBtn));
  crateBackdrop.addEventListener('click', () => closeDrawer(crateDrawer, crateBackdrop, crateOpenBtn));
  crateCheckout.addEventListener('click', () => closeDrawer(crateDrawer, crateBackdrop, crateOpenBtn));

  // Mobile Menu Drawer
  const menuOpenBtn = document.getElementById('menu-open');
  const menuCloseBtn = document.getElementById('menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-backdrop');

  menuOpenBtn.addEventListener('click', () => openDrawer(mobileDrawer, mobileBackdrop, menuOpenBtn, menuCloseBtn));
  menuCloseBtn.addEventListener('click', () => closeDrawer(mobileDrawer, mobileBackdrop, menuOpenBtn));
  mobileBackdrop.addEventListener('click', () => closeDrawer(mobileDrawer, mobileBackdrop, menuOpenBtn));
  mobileDrawer.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => closeDrawer(mobileDrawer, mobileBackdrop, menuOpenBtn));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!crateDrawer.hidden) closeDrawer(crateDrawer, crateBackdrop, crateOpenBtn);
    if (!mobileDrawer.hidden) closeDrawer(mobileDrawer, mobileBackdrop, menuOpenBtn);
  });

  // Chapter 02: Pasture Ledger
  const farmGrid = document.getElementById('farm-grid');

  function renderFarms() {
    farmGrid.innerHTML = FARMS.map((f) => {
      const active = f.id === activeFarmId;
      return `
        <button type="button" class="farm-card ${active ? 'is-active' : ''}" data-farm-id="${f.id}" aria-pressed="${active}">
          <div class="farm-card-top">
            <span class="farm-card-idx">${f.idx}</span>
            <span class="farm-card-zone">${f.zone}</span>
          </div>
          <h3 class="farm-card-name">${f.name}</h3>
          <p class="farm-card-breed">${f.breed}</p>
        </button>
      `;
    }).join('');
  }

  function updateFarmDetail() {
    const farm = FARMS.find((f) => f.id === activeFarmId) || FARMS[0];
    document.getElementById('farm-code').textContent = farm.code;
    document.getElementById('farm-name').textContent = farm.name;
    document.getElementById('farm-note').textContent = farm.note;
    document.getElementById('stat-grass').textContent = farm.grassHours;
    document.getElementById('stat-herd').textContent = farm.herd;
    document.getElementById('stat-collection').textContent = farm.collection;
    document.getElementById('stat-yield').textContent = farm.yield;
    document.getElementById('timeline-duration').textContent = farm.duration;

    farm.timeline.forEach((step, idx) => {
      const tEl = document.getElementById(`tl-time-${idx}`);
      const sEl = document.getElementById(`tl-sub-${idx}`);
      if (tEl) tEl.textContent = step.time;
      if (sEl) sEl.textContent = step.sub;
    });
  }

  farmGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-farm-id]');
    if (!btn) return;
    activeFarmId = btn.dataset.farmId;
    renderFarms();
    updateFarmDetail();
  });

  // Chapter 03: Morning Delivery Form
  const form = document.getElementById('delivery-form');
  const postcodeInput = document.getElementById('postcode-input');
  const emailInput = document.getElementById('email-input');
  const frequencySelect = document.getElementById('frequency-select');
  const presetSelect = document.getElementById('preset-select');
  const postcodeError = document.getElementById('postcode-error');
  const emailError = document.getElementById('email-error');
  const confirmation = document.getElementById('delivery-confirmation');
  const resetBtn = document.getElementById('delivery-reset');

  function getNextDropDate() {
    const now = new Date();
    const deliveryDays = new Set([2, 4, 6]); // Tue, Thu, Sat
    const d = new Date(now);
    d.setDate(d.getDate() + 1);
    for (let i = 0; i < 7; i += 1) {
      if (deliveryDays.has(d.getDay())) {
        return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
      }
      d.setDate(d.getDate() + 1);
    }
    return 'Tue morning';
  }

  function renderConfirmation(data) {
    form.hidden = true;
    confirmation.hidden = false;
    const summary = getCrateSummary();
    document.getElementById('confirm-code').textContent = `ROUTE ${data.routeCode}`;
    document.getElementById('confirm-date').textContent = `${data.dropDate}, 05:30 to 07:45`;
    document.getElementById('confirm-postcode').textContent = data.postcode;
    document.getElementById('confirm-crate').textContent = `${data.preset} (${data.frequency})`;
    const bagNote = summary.items > 0
      ? ` Plus ${summary.items} saved ${summary.items === 1 ? 'item' : 'items'} in your crate drawer.`
      : '';
    document.getElementById('confirm-summary').textContent =
      `Drop notes will be queued for ${data.email}. Leave clean empty bottles on the doorstep before midnight.${bagNote}`;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    postcodeError.textContent = '';
    emailError.textContent = '';
    postcodeInput.removeAttribute('aria-invalid');
    emailInput.removeAttribute('aria-invalid');

    const postcode = postcodeInput.value.trim().toUpperCase();
    const email = emailInput.value.trim();

    if (!/^[A-Z0-9][A-Z0-9\s-]{2,8}$/.test(postcode)) {
      postcodeError.textContent = 'Enter a valid postcode or zone code (e.g. NG1 4AA).';
      postcodeInput.setAttribute('aria-invalid', 'true');
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailError.textContent = 'Enter a valid email address for drop notes.';
      emailInput.setAttribute('aria-invalid', 'true');
      valid = false;
    }

    if (!valid) return;

    const routePrefix = postcode.replace(/\s+/g, '').slice(0, 2) || 'EV';
    const data = {
      routeCode: `${routePrefix}-04`,
      postcode,
      email,
      frequency: frequencySelect.value,
      preset: presetSelect.value,
      dropDate: getNextDropDate(),
    };
    delivery = data;
    saveJSON(STORAGE_DELIVERY, data);
    renderConfirmation(data);
  });

  resetBtn.addEventListener('click', () => {
    delivery = null;
    saveJSON(STORAGE_DELIVERY, null);
    confirmation.hidden = true;
    form.hidden = false;
    postcodeInput.focus();
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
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
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Initial render
  renderProducts();
  updateCrateUI();
  renderFarms();
  updateFarmDetail();
  if (delivery) renderConfirmation(delivery);
})();
