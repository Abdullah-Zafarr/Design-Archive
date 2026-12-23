(() => {
  const STORAGE_KEY = 'modern-rituals-bag-v1';

  const HERO_SLIDES = [
    {
      kicker: ['ART', 'CULTURE', 'RITUALS'],
      subhead: ['TIMELESS PRACTICES', 'FOR A CALMER,', 'BRIGHTER YOU.'],
    },
    {
      kicker: ['DAWN', 'BARRIER', 'BALANCE'],
      subhead: ['LOW-PH CLEANSERS', 'AND COLD-PRESSED OILS', 'FOR MORNING LIGHT.'],
    },
    {
      kicker: ['DUSK', 'RESTORE', 'STILLNESS'],
      subhead: ['SMALL-BATCH BALMS', 'FORMULATED FOR SLOW', 'EVENING REPAIR.'],
    },
  ];

  const FORMULATIONS = [
    {
      id: 'neroli-milk',
      name: 'Neroli Milk Cleanser',
      category: 'Cleansers',
      volume: '150 mL',
      specLabel: 'pH balance',
      specValue: 'pH 5.2',
      botanical: 'Bitter orange hydrosol',
      price: 44,
      vessel: 'pump',
      desc: 'Non-foaming emulsion that lifts daily sunscreen without stripping surface lipids.',
    },
    {
      id: 'white-oat-balm',
      name: 'White Oat Balm Cleanser',
      category: 'Cleansers',
      volume: '100 mL',
      specLabel: 'pH balance',
      specValue: 'pH 5.0',
      botanical: 'Colloidal oat & squalane',
      price: 52,
      vessel: 'jar-tall',
      desc: 'Silky evening melt that dissolves mineral pigment and rinses clean in tepid water.',
    },
    {
      id: 'prickly-pear-elixir',
      name: 'Prickly Pear Elixir',
      category: 'Oils',
      volume: '30 mL',
      specLabel: 'Fatty profile',
      specValue: '62% linoleic',
      botanical: 'First-press seed oil',
      price: 78,
      vessel: 'dropper',
      desc: 'Dry-touch single-origin facial oil pressed cold to preserve natural tocopherols.',
    },
    {
      id: 'rosehip-night-oil',
      name: 'Rosehip Night Oil',
      category: 'Oils',
      volume: '30 mL',
      specLabel: 'Fatty profile',
      specValue: 'Omega 3-6-9',
      botanical: 'Andean wild rosehip',
      price: 66,
      vessel: 'dropper-amber',
      desc: 'Restorative evening oil blended with sea buckthorn CO2 extract for uneven tone.',
    },
    {
      id: 'hinoki-ceramide-balm',
      name: 'Hinoki Ceramide Balm',
      category: 'Balms',
      volume: '50 mL',
      specLabel: 'pH balance',
      specValue: 'pH 5.4',
      botanical: 'Plant ceramides & hinoki',
      price: 68,
      vessel: 'jar',
      desc: 'Whipped cushion cream that reinforces compromised moisture barriers in dry air.',
    },
    {
      id: 'chamomile-barrier-salve',
      name: 'Chamomile Barrier Salve',
      category: 'Balms',
      volume: '60 mL',
      specLabel: 'Formula base',
      specValue: 'Anhydrous',
      botanical: 'Roman chamomile & shea',
      price: 58,
      vessel: 'tin',
      desc: 'Water-free sealing balm designed for cheeks, lips, and wind-sensitized zones.',
    },
  ];

  const ROUTINES = {
    morning: {
      window: '06:30 to 09:00 window',
      total: '06 min total',
      focus: 'Gentle low-pH cleanse, damp-skin lipid sealing, and light mineral prep.',
      steps: [
        {
          num: '01',
          title: 'Reset with milk',
          formulaId: 'neroli-milk',
          formulaName: 'Neroli Milk Cleanser',
          note: 'Massage two pumps onto dry skin for 45 seconds before rinsing lukewarm.',
          duration: '01 min',
        },
        {
          num: '02',
          title: 'Press botanical oil',
          formulaId: 'prickly-pear-elixir',
          formulaName: 'Prickly Pear Elixir',
          note: 'Warm three drops between palms and press into damp cheeks and brow.',
          duration: '01 min',
        },
        {
          num: '03',
          title: 'Seal barrier layer',
          formulaId: 'hinoki-ceramide-balm',
          formulaName: 'Hinoki Ceramide Balm',
          note: 'Smooth a pea-sized veil outward across jawline and forehead.',
          duration: '02 min',
        },
        {
          num: '04',
          title: 'Settle and shield',
          formulaId: null,
          formulaName: 'Mineral SPF 30+ (your own)',
          note: 'Allow lipids to absorb for one full minute, then apply broad-spectrum sunscreen.',
          duration: '02 min',
        },
      ],
    },
    evening: {
      window: '20:30 to 22:30 window',
      total: '09 min total',
      focus: 'Unhurried oil melt, warm cloth compress, and overnight occlusive calm.',
      steps: [
        {
          num: '01',
          title: 'Dissolve the day',
          formulaId: 'white-oat-balm',
          formulaName: 'White Oat Balm Cleanser',
          note: 'Work gently around lashes and jawline to release SPF and urban dust.',
          duration: '02 min',
        },
        {
          num: '02',
          title: 'Warm compress rinse',
          formulaId: null,
          formulaName: 'Unbleached cotton cloth',
          note: 'Hold a tepid wrung cloth over cheeks for three slow breaths before wiping.',
          duration: '02 min',
        },
        {
          num: '03',
          title: 'Nourish with omegas',
          formulaId: 'rosehip-night-oil',
          formulaName: 'Rosehip Night Oil',
          note: 'Press four drops upward along neck and cheekbones while skin remains misty.',
          duration: '02 min',
        },
        {
          num: '04',
          title: 'Lock moisture overnight',
          formulaId: 'chamomile-barrier-salve',
          formulaName: 'Chamomile Barrier Salve',
          note: 'Tap a thin finishing film over dry zones, lips, and around nostrils.',
          duration: '03 min',
        },
      ],
    },
  };

  const JOURNAL_NOTES = [
    {
      id: 'journal-ph',
      date: '14 Oct 2026',
      title: 'Why our cleansers hold steady between pH 5.0 and 5.4',
      read: '03 min read',
      body: 'Healthy acid mantles rest near pH 4.8 to 5.5. Alkaline cleansers push surface tension upward for hours after rinsing, accelerating water loss. Holding our milk and oat emulsions at pH 5.0 to 5.4 keeps enzymes calm and reduces tightness immediately after drying.',
    },
    {
      id: 'journal-press',
      date: '02 Nov 2026',
      title: 'Cold-pressing prickly pear seed below 36 degrees',
      read: '04 min read',
      body: 'Each liter of prickly pear elixir requires roughly 800 kilograms of dried seeds. Slow mechanical pressing below 36 degrees preserves heat-sensitive linoleic acid and vitamin E without hexane solvents, yielding a crisp nutty aroma that fades within seconds on skin.',
    },
    {
      id: 'journal-glass',
      date: '19 Nov 2026',
      title: 'Refill economics and UV-filtering amber glass',
      read: '02 min read',
      body: 'Clear jars invite photo-oxidation that weakens rosehip and chamomile extracts months before expiry. Amber apothecary glass blocks blue-spectrum light below 450 nm and returns through our counter wash loop with a 92% reuse rate across the past twelve months.',
    },
  ];

  // BESPOKE INLINE SVG AMBER APOTHECARY VESSELS
  function vesselSvg(kind) {
    const labelRect = `<rect x="57" y="64" width="34" height="44" rx="2" fill="#F3ECE2" opacity="0.96"/>
      <line x1="63" y1="74" x2="85" y2="74" stroke="#2A1D12" stroke-width="1.2"/>
      <line x1="63" y1="81" x2="79" y2="81" stroke="#6E4E2E" stroke-width="1"/>
      <circle cx="74" cy="96" r="3.2" fill="none" stroke="#6E4E2E" stroke-width="1"/>`;

    if (kind === 'pump') {
      return `<svg class="product-bottle" viewBox="0 0 148 148" fill="none" aria-hidden="true">
        <ellipse cx="74" cy="132" rx="34" ry="5" fill="#2A1D12" opacity="0.14"/>
        <path d="M74 28h19a3 3 0 0 1 3 3v2H74v-5Z" fill="#1B120B"/>
        <rect x="68" y="25" width="12" height="16" rx="2" fill="#2A1D12"/>
        <rect x="64" y="39" width="20" height="9" rx="2" fill="#3B2819"/>
        <rect x="51" y="47" width="46" height="82" rx="10" fill="#6E4E2E"/>
        <rect x="51" y="47" width="12" height="82" rx="10" fill="#8F673B" opacity="0.42"/>
        <rect x="85" y="47" width="12" height="82" rx="10" fill="#2A1D12" opacity="0.34"/>
        ${labelRect}
      </svg>`;
    }

    if (kind === 'dropper' || kind === 'dropper-amber') {
      const bodyFill = kind === 'dropper-amber' ? '#5A3618' : '#7A542B';
      return `<svg class="product-bottle" viewBox="0 0 148 148" fill="none" aria-hidden="true">
        <ellipse cx="74" cy="132" rx="28" ry="4.5" fill="#2A1D12" opacity="0.14"/>
        <path d="M67 24c0-4 14-4 14 0v14H67V24Z" fill="#1B120B"/>
        <rect x="63" y="36" width="22" height="10" rx="2" fill="#3B2819"/>
        <path d="M65 46h18l8 12v62a9 9 0 0 1-9 9H66a9 9 0 0 1-9-9V58l8-12Z" fill="${bodyFill}"/>
        <rect x="60" y="60" width="8" height="62" rx="4" fill="#D9B482" opacity="0.32"/>
        <rect x="80" y="60" width="9" height="62" rx="4" fill="#2A1D12" opacity="0.34"/>
        <rect x="60" y="72" width="28" height="36" rx="2" fill="#F3ECE2" opacity="0.96"/>
        <line x1="65" y1="81" x2="83" y2="81" stroke="#2A1D12" stroke-width="1.2"/>
        <line x1="65" y1="88" x2="78" y2="88" stroke="#6E4E2E" stroke-width="1"/>
        <path d="M74 96c1 2.2 2.4 3.4 4.6 4.2-2.2.8-3.6 2-4.6 4.2-1-2.2-2.4-3.4-4.6-4.2 2.2-.8 3.6-2 4.6-4.2Z" fill="#6E4E2E"/>
      </svg>`;
    }

    if (kind === 'jar-tall') {
      return `<svg class="product-bottle" viewBox="0 0 148 148" fill="none" aria-hidden="true">
        <ellipse cx="74" cy="130" rx="38" ry="5" fill="#2A1D12" opacity="0.14"/>
        <rect x="44" y="42" width="60" height="14" rx="3" fill="#2A1D12"/>
        <rect x="44" y="42" width="16" height="14" rx="3" fill="#4D3723" opacity="0.45"/>
        <rect x="40" y="56" width="68" height="71" rx="8" fill="#5D3E21"/>
        <rect x="40" y="56" width="16" height="71" rx="8" fill="#8C643B" opacity="0.36"/>
        <rect x="92" y="56" width="16" height="71" rx="8" fill="#1B120B" opacity="0.3"/>
        <rect x="50" y="72" width="48" height="36" rx="2" fill="#F3ECE2" opacity="0.96"/>
        <line x1="58" y1="83" x2="90" y2="83" stroke="#2A1D12" stroke-width="1.2"/>
        <line x1="62" y1="90" x2="86" y2="90" stroke="#6E4E2E" stroke-width="1"/>
        <line x1="68" y1="97" x2="80" y2="97" stroke="#6E4E2E" stroke-width="1"/>
      </svg>`;
    }

    if (kind === 'tin') {
      return `<svg class="product-bottle" viewBox="0 0 148 148" fill="none" aria-hidden="true">
        <ellipse cx="74" cy="124" rx="44" ry="5.5" fill="#2A1D12" opacity="0.14"/>
        <rect x="33" y="70" width="82" height="14" rx="4" fill="#3B2819"/>
        <rect x="35" y="84" width="78" height="37" rx="7" fill="#7D5A36"/>
        <rect x="35" y="84" width="18" height="37" rx="7" fill="#C49C69" opacity="0.3"/>
        <rect x="95" y="84" width="18" height="37" rx="7" fill="#2A1D12" opacity="0.3"/>
        <rect x="50" y="92" width="48" height="21" rx="2" fill="#F3ECE2" opacity="0.96"/>
        <line x1="58" y1="100" x2="90" y2="100" stroke="#2A1D12" stroke-width="1.2"/>
        <line x1="64" y1="106" x2="84" y2="106" stroke="#6E4E2E" stroke-width="1"/>
      </svg>`;
    }

    // Standard amber jar
    return `<svg class="product-bottle" viewBox="0 0 148 148" fill="none" aria-hidden="true">
      <ellipse cx="74" cy="126" rx="41" ry="5.5" fill="#2A1D12" opacity="0.14"/>
      <rect x="39" y="56" width="70" height="14" rx="3" fill="#1B120B"/>
      <rect x="36" y="70" width="76" height="53" rx="8" fill="#6E4E2E"/>
      <rect x="36" y="70" width="18" height="53" rx="8" fill="#A1784B" opacity="0.38"/>
      <rect x="94" y="70" width="18" height="53" rx="8" fill="#2A1D12" opacity="0.32"/>
      <rect x="48" y="81" width="52" height="30" rx="2" fill="#F3ECE2" opacity="0.96"/>
      <line x1="56" y1="92" x2="92" y2="92" stroke="#2A1D12" stroke-width="1.2"/>
      <line x1="62" y1="99" x2="86" y2="99" stroke="#6E4E2E" stroke-width="1"/>
    </svg>`;
  }

  // STATE
  let activeHero = 0;
  let activeCategory = 'All';
  let activeRoutine = 'morning';
  let bag = loadBag();
  let lastTrigger = null;

  function loadBag() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveBag() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }

  function getBagCount() {
    return Object.values(bag).reduce((sum, qty) => sum + qty, 0);
  }

  function addToBag(id, btn) {
    if (!FORMULATIONS.some((item) => item.id === id)) return;
    bag[id] = (bag[id] || 0) + 1;
    saveBag();
    renderBag();

    if (btn) {
      const original = btn.textContent;
      btn.classList.add('is-added');
      btn.textContent = 'Added to bag';
      window.setTimeout(() => {
        btn.classList.remove('is-added');
        btn.textContent = original;
      }, 1100);
    }
  }

  function updateBagQty(id, delta) {
    const next = (bag[id] || 0) + delta;
    if (next <= 0) {
      delete bag[id];
    } else {
      bag[id] = next;
    }
    saveBag();
    renderBag();
  }

  // HERO CAROUSEL
  const heroKicker = document.getElementById('hero-kicker');
  const heroSubhead = document.getElementById('hero-subhead');
  const heroImg = document.getElementById('hero-img');
  const heroProgressLabel = document.getElementById('hero-progress-label');
  const heroProgressFill = document.getElementById('hero-progress-fill');
  const heroTabs = [...document.querySelectorAll('.hero-index-btn')];

  function setHeroSlide(index) {
    activeHero = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    const slide = HERO_SLIDES[activeHero];
    heroKicker.innerHTML = slide.kicker.map((line) => `<span>${line}</span>`).join('');
    heroSubhead.innerHTML = slide.subhead.map((line) => `<span>${line}</span>`).join('');
    heroImg.setAttribute('data-state', String(activeHero));
    heroProgressLabel.textContent = `0${activeHero + 1} / 0${HERO_SLIDES.length}`;
    heroProgressFill.style.transform = `scaleX(${activeHero + 1})`;
    heroTabs.forEach((tab, idx) => {
      const isSelected = idx === activeHero;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });
  }

  heroTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setHeroSlide(Number(tab.dataset.slide));
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const next = (activeHero + 1) % HERO_SLIDES.length;
        setHeroSlide(next);
        heroTabs[next].focus();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = (activeHero - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
        setHeroSlide(prev);
        heroTabs[prev].focus();
      }
    });
  });

  // CATALOG
  const catalogGrid = document.getElementById('catalog-grid');
  const filterTabs = [...document.querySelectorAll('.filter-tab')];

  function renderCatalog() {
    const items = activeCategory === 'All'
      ? FORMULATIONS
      : FORMULATIONS.filter((item) => item.category === activeCategory);

    catalogGrid.innerHTML = items.map((item) => `
      <article class="product-card" id="product-${item.id}">
        <div class="product-visual">
          <span class="product-category-tag">${item.category}</span>
          ${vesselSvg(item.vessel)}
        </div>
        <div class="product-body">
          <div class="product-head">
            <h3 class="product-name">${item.name}</h3>
            <span class="product-price">$${item.price}</span>
          </div>
          <p class="product-desc">${item.desc}</p>
          <dl class="product-specs">
            <div class="product-spec">
              <dt>Volume</dt>
              <dd>${item.volume}</dd>
            </div>
            <div class="product-spec">
              <dt>${item.specLabel}</dt>
              <dd>${item.specValue}</dd>
            </div>
          </dl>
          <button type="button" class="add-bag-btn" data-add-id="${item.id}">Add to bag</button>
        </div>
      </article>
    `).join('');

    catalogGrid.querySelectorAll('.add-bag-btn').forEach((btn) => {
      btn.addEventListener('click', () => addToBag(btn.dataset.addId, btn));
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.category;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderCatalog();
    });
  });

  // ROUTINE BUILDER
  const routineLedger = document.getElementById('routine-ledger');
  const routineWindowLabel = document.getElementById('routine-window-label');
  const routineTotalTime = document.getElementById('routine-total-time');
  const routineFocusNote = document.getElementById('routine-focus-note');
  const routineTabs = [...document.querySelectorAll('.routine-tab')];

  function renderRoutine() {
    const data = ROUTINES[activeRoutine];
    routineWindowLabel.textContent = data.window;
    routineTotalTime.textContent = data.total;
    routineFocusNote.textContent = data.focus;
    routineLedger.setAttribute('aria-labelledby', activeRoutine === 'morning' ? 'tab-morning' : 'tab-evening');

    routineLedger.innerHTML = data.steps.map((step) => `
      <li class="routine-step">
        <span class="step-num">${step.num}</span>
        <div>
          <h3 class="step-title">${step.title}</h3>
          <p class="step-formula">${step.formulaName}</p>
        </div>
        <p class="step-note">${step.note}</p>
        <span class="step-time">${step.duration}</span>
        ${step.formulaId
          ? `<button type="button" class="step-add-btn" data-step-add="${step.formulaId}">Add formula</button>`
          : `<span class="step-tool">Studio tool</span>`}
      </li>
    `).join('');

    routineLedger.querySelectorAll('.step-add-btn').forEach((btn) => {
      btn.addEventListener('click', () => addToBag(btn.dataset.stepAdd, btn));
    });
  }

  routineTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeRoutine = tab.dataset.routine;
      routineTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderRoutine();
    });
  });

  // JOURNAL NOTES
  const journalLedger = document.getElementById('journal-ledger');

  function renderJournal() {
    journalLedger.innerHTML = JOURNAL_NOTES.map((note, idx) => `
      <article class="journal-row" id="${note.id}">
        <button type="button" class="journal-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="${note.id}-panel">
          <span class="journal-date">${note.date}</span>
          <span class="journal-title">${note.title}</span>
          <span class="journal-read">${note.read}</span>
          <span class="journal-caret" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
              <path d="M12 5v14"></path>
              <path d="M5 12h14"></path>
            </svg>
          </span>
        </button>
        <div class="journal-body" id="${note.id}-panel" ${idx === 0 ? '' : 'hidden'}>
          <p>${note.body}</p>
        </div>
      </article>
    `).join('');

    journalLedger.querySelectorAll('.journal-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!expanded));
        const panel = document.getElementById(trigger.getAttribute('aria-controls'));
        panel.hidden = expanded;
      });
    });
  }

  // BAG DRAWER
  const bagCountEl = document.getElementById('bag-count');
  const bagItemsEl = document.getElementById('bag-items');
  const bagSubtotalEl = document.getElementById('bag-subtotal');
  const bagClearBtn = document.getElementById('bag-clear-btn');

  function renderBag() {
    const count = getBagCount();
    bagCountEl.textContent = String(count);

    const entries = Object.entries(bag)
      .map(([id, qty]) => {
        const item = FORMULATIONS.find((f) => f.id === id);
        return item ? { item, qty } : null;
      })
      .filter(Boolean);

    if (entries.length === 0) {
      bagItemsEl.innerHTML = `<p class="bag-empty">Your ritual bag is empty. Select a cleanser, oil, or barrier balm to begin.</p>`;
      bagSubtotalEl.textContent = '$0';
      bagClearBtn.disabled = true;
      bagClearBtn.style.opacity = '0.45';
      return;
    }

    let subtotal = 0;
    bagItemsEl.innerHTML = entries.map(({ item, qty }) => {
      const lineTotal = item.price * qty;
      subtotal += lineTotal;
      return `
        <div class="bag-row">
          <div>
            <p class="bag-row-title">${item.name}</p>
            <p class="bag-row-meta">${item.volume} / ${item.specValue}</p>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity of ${item.name}">-</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity of ${item.name}">+</button>
            </div>
          </div>
          <div class="bag-row-right">
            <span class="bag-row-price">$${lineTotal}</span>
            <button type="button" class="bag-remove-btn" data-remove-id="${item.id}">Remove</button>
          </div>
        </div>
      `;
    }).join('');

    bagSubtotalEl.textContent = `$${subtotal}`;
    bagClearBtn.disabled = false;
    bagClearBtn.style.opacity = '1';

    bagItemsEl.querySelectorAll('.qty-btn').forEach((btn) => {
      btn.addEventListener('click', () => updateBagQty(btn.dataset.qtyId, Number(btn.dataset.delta)));
    });
    bagItemsEl.querySelectorAll('.bag-remove-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        delete bag[btn.dataset.removeId];
        saveBag();
        renderBag();
      });
    });
  }

  bagClearBtn.addEventListener('click', () => {
    bag = {};
    saveBag();
    renderBag();
  });

  // OVERLAYS
  const overlays = {
    bag: {
      el: document.getElementById('bag-overlay'),
      btn: document.getElementById('bag-open-btn'),
    },
    search: {
      el: document.getElementById('search-overlay'),
      btn: document.getElementById('search-open-btn'),
    },
    menu: {
      el: document.getElementById('menu-overlay'),
      btn: document.getElementById('menu-open-btn'),
    },
  };

  function openOverlay(key) {
    Object.keys(overlays).forEach((k) => {
      if (k !== key) closeOverlay(k, false);
    });
    const entry = overlays[key];
    lastTrigger = entry.btn;
    entry.el.hidden = false;
    entry.btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    if (key === 'search') {
      const input = document.getElementById('search-input');
      renderSearchResults(input.value);
      window.setTimeout(() => input.focus(), 20);
    } else {
      const closeBtn = entry.el.querySelector('.drawer-close');
      if (closeBtn) closeBtn.focus();
    }
  }

  function closeOverlay(key, restoreFocus = true) {
    const entry = overlays[key];
    if (entry.el.hidden) return;
    entry.el.hidden = true;
    entry.btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (restoreFocus && lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  overlays.bag.btn.addEventListener('click', () => openOverlay('bag'));
  overlays.search.btn.addEventListener('click', () => openOverlay('search'));
  overlays.menu.btn.addEventListener('click', () => openOverlay('menu'));

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeOverlay(btn.dataset.close));
  });

  Object.entries(overlays).forEach(([key, { el }]) => {
    el.addEventListener('click', (e) => {
      if (e.target === el) closeOverlay(key);
    });
  });

  document.querySelectorAll('[data-close-menu]').forEach((link) => {
    link.addEventListener('click', () => closeOverlay('menu', false));
  });

  document.getElementById('bag-consult-link').addEventListener('click', () => {
    closeOverlay('bag', false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      Object.keys(overlays).forEach((k) => closeOverlay(k));
    }
  });

  // SEARCH
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const productHits = FORMULATIONS.filter((item) => {
      const hay = `${item.name} ${item.category} ${item.botanical} ${item.specValue} ${item.desc}`.toLowerCase();
      return !q || hay.includes(q);
    }).map((item) => ({
      title: item.name,
      sub: `${item.volume} / ${item.botanical} / $${item.price}`,
      tag: item.category,
      target: `#product-${item.id}`,
      resetFilter: true,
    }));

    const journalHits = JOURNAL_NOTES.filter((note) => {
      const hay = `${note.title} ${note.body}`.toLowerCase();
      return !q || hay.includes(q);
    }).map((note) => ({
      title: note.title,
      sub: note.date,
      tag: 'Journal',
      target: `#${note.id}`,
      resetFilter: false,
    }));

    const all = [...productHits, ...journalHits];
    if (all.length === 0) {
      searchResults.innerHTML = `<p class="bag-empty">No formulations or journal notes match "${query}".</p>`;
      return;
    }

    searchResults.innerHTML = all.map((hit) => `
      <button type="button" class="search-hit" data-target="${hit.target}" data-reset="${hit.resetFilter}">
        <div>
          <p class="search-hit-title">${hit.title}</p>
          <p class="search-hit-sub">${hit.sub}</p>
        </div>
        <span class="search-hit-tag">${hit.tag}</span>
      </button>
    `).join('');

    searchResults.querySelectorAll('.search-hit').forEach((hitBtn) => {
      hitBtn.addEventListener('click', () => {
        if (hitBtn.dataset.reset === 'true' && activeCategory !== 'All') {
          activeCategory = 'All';
          filterTabs.forEach((t) => {
            const isAll = t.dataset.category === 'All';
            t.classList.toggle('is-active', isAll);
            t.setAttribute('aria-selected', String(isAll));
          });
          renderCatalog();
        }
        closeOverlay('search', false);
        const dest = document.querySelector(hitBtn.dataset.target);
        if (dest) dest.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));

  // CONSULTATION FORM
  const form = document.getElementById('consult-form');
  const confirmCard = document.getElementById('consult-confirm');
  const confirmRef = document.getElementById('confirm-ref');
  const confirmSummary = document.getElementById('confirm-summary');
  const resetBtn = document.getElementById('consult-reset');

  function makeRef(name, email) {
    const seed = `${name}:${email}:${Date.now()}`;
    let hash = 0;
    for (let i = 0; i < seed.length; i += 1) {
      hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
    }
    return `MR-2026-${String(1000 + hash)}`;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('consult-name');
    const emailInput = document.getElementById('consult-email');
    const focusInput = document.getElementById('consult-focus');

    const errName = document.getElementById('err-name');
    const errEmail = document.getElementById('err-email');
    const errFocus = document.getElementById('err-focus');

    let valid = true;
    errName.textContent = '';
    errEmail.textContent = '';
    errFocus.textContent = '';

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const focus = focusInput.value.trim();

    if (name.length < 2) {
      errName.textContent = 'Enter your name.';
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errEmail.textContent = 'Enter a valid email address.';
      valid = false;
    }
    if (!focus) {
      errFocus.textContent = 'Choose a primary skin focus.';
      valid = false;
    }

    if (!valid) return;

    const bagTotal = getBagCount();
    const bagLine = bagTotal > 0 ? ` Paired with ${bagTotal} selected bag item${bagTotal === 1 ? '' : 's'}.` : '';
    confirmRef.textContent = makeRef(name, email);
    confirmSummary.textContent = `Prepared for ${name} (${email}) with focus on ${focus.toLowerCase()}.${bagLine}`;
    form.hidden = true;
    confirmCard.hidden = false;
    resetBtn.focus();
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    confirmCard.hidden = true;
    form.hidden = false;
    document.getElementById('consult-name').focus();
  });

  // HEADER SCROLL CONDENSATION & NAV INDICATOR
  const header = document.getElementById('site-header');
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const watchedIds = ['home', 'collection', 'journal', 'about'];

  function updateHeaderState() {
    header.classList.toggle('is-scrolled', window.scrollY > 28);
    let current = 'home';
    for (const id of watchedIds) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 200) {
        current = id;
      }
    }
    navLinks.forEach((link) => {
      const active = link.dataset.nav === current;
      link.classList.toggle('is-active', active);
    });
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true });

  // INITIALIZE
  renderCatalog();
  renderRoutine();
  renderJournal();
  renderBag();
  updateHeaderState();
})();
