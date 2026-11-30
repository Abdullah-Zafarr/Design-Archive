(() => {
  'use strict';

  const CRAFT_PILLARS = {
    powertrain: {
      badge: '4.0L NATURALLY ASPIRATED',
      title: 'Titanium-rod flat-six up to 8,400 rpm',
      copy: 'Machined billet intake plenums, twin-spark coil ignition, and dry-carbon fan shrouds deliver immediate throttle response without turbo lag or synthetic acoustics.',
      rows: [
        ['Redline ceiling', '8,400 rpm'],
        ['Dry-sump capacity', '11.5 L synthetic'],
        ['Exhaust assembly', 'Inconel equal-length headers'],
      ],
      img: './assets/craft-engine.jpg',
      alt: 'Air-cooled flat-six engine bay with titanium velocity stacks and mint billet hardware',
    },
    bodywork: {
      badge: 'AUTOCLAVE PRE-PREG CARBON',
      title: 'Hand-laid widebody panels at 1,065 kg',
      copy: 'Every fender, door skin, and ducktail spoiler is vacuum-bagged in Stuttgart over laser-scanned 964 hardpoints, trimming 142 kg off the steel donor body.',
      rows: [
        ['Panel layup', '2x2 twill pre-preg carbon'],
        ['Torsional gain', '+34% seam-welded chassis'],
        ['Paint depth', '6 hand-blocked clear coats'],
      ],
      img: './assets/collection-obsidian.jpg',
      alt: 'Obsidian Black carbon widebody 911 Clubsport showing rear fender line',
    },
    cabin: {
      badge: 'FIVE-DIAL ANALOG INSTRUMENTATION',
      title: 'Aniline leather and spun-aluminum bezels',
      copy: 'Five VDO-proportioned analog gauges sit behind mineral glass with soft mint luminescence, paired with a machined gated shifter and pepita bucket bolsters.',
      rows: [
        ['Upholstery', 'Full-grain German aniline'],
        ['Instrument ring', 'CNC brushed 6061 aluminum'],
        ['Audio integration', 'Hidden DSP · zero fascia screens'],
      ],
      img: './assets/craft-cabin.jpg',
      alt: 'Classic five-dial Porsche cockpit with mint-lit analog gauges and houndstooth seats',
    },
  };

  const SILHOUETTE_PRICING = {
    'Carrera Coupe': { base: 425000, weight: 1140 },
    Clubsport: { base: 495000, weight: 1065 },
    Targa: { base: 440000, weight: 1195 },
  };

  const ENGINE_SPECS = {
    '3.8L Touring': { delta: 0, output: '310 hp', weightDelta: 0, window: 'Q3 2027 · 10 months' },
    '4.0L Clubsport': { delta: 38000, output: '360 hp', weightDelta: -12, window: 'Q4 2027 · 12 months' },
  };

  const SEARCH_INDEX = [
    { title: '964 Mint Edition', sub: '3.8L Flat-Six · 310 hp · $425,000', tag: 'Touring', target: '#collection' },
    { title: 'Slate Touring', sub: '3.6L Flat-Six · 295 hp · $390,000', tag: 'Touring', target: '#collection' },
    { title: 'Obsidian Clubsport', sub: '4.0L ITB Six · 360 hp · $495,000', tag: 'Clubsport', target: '#collection' },
    { title: 'Pine Targa', sub: '3.8L Air-Cooled · 305 hp · $440,000', tag: 'Targa', target: '#collection' },
    { title: 'Powertrain Engineering', sub: 'Titanium rods · 8,400 rpm naturally aspirated', tag: 'About', target: '#about', craft: 'powertrain' },
    { title: 'Carbon Shell Bodywork', sub: 'Autoclave pre-preg panels · 1,065 kg', tag: 'About', target: '#about', craft: 'bodywork' },
    { title: 'Five-Dial Analog Cabin', sub: 'Spun aluminum gauges and aniline leather', tag: 'About', target: '#about', craft: 'cabin' },
    { title: 'Commission Studio', sub: 'Configure silhouette, paint, and powertrain', tag: 'Allocate', target: '#commission' },
  ];

  const STORAGE_KEY = 'atelier964_commission_draft_v1';
  const announcer = document.getElementById('live-announcer');

  function announce(msg) {
    if (announcer) announcer.textContent = msg;
  }

  // Reveal observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Modal & Drawer helpers
  const searchTrigger = document.getElementById('search-trigger');
  const searchBackdrop = document.getElementById('search-backdrop');
  const searchDialog = document.getElementById('search-dialog');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('quick-search-input');
  const searchResults = document.getElementById('search-results');
  const searchEmpty = document.getElementById('search-empty');
  const searchReset = document.getElementById('search-reset');

  const menuToggle = document.getElementById('menu-toggle');
  const navDrawer = document.getElementById('nav-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');

  const bagTrigger = document.getElementById('bag-trigger');
  const bagDrawer = document.getElementById('bag-drawer');
  const bagBackdrop = document.getElementById('bag-backdrop');
  const bagClose = document.getElementById('bag-close');
  const bagBody = document.getElementById('bag-body');
  const bagBadge = document.getElementById('bag-badge');
  const bagTotal = document.getElementById('bag-total');
  const bagProceed = document.getElementById('bag-proceed');

  let savedSpecs = [];

  function closeAllOverlays() {
    searchDialog.hidden = true;
    searchBackdrop.hidden = true;
    navDrawer.hidden = true;
    navDrawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    bagDrawer.hidden = true;
    bagDrawer.setAttribute('aria-hidden', 'true');
    bagBackdrop.hidden = true;
  }

  function renderSearch(query) {
    const q = (query || '').trim().toLowerCase();
    const hits = SEARCH_INDEX.filter((item) =>
      !q || item.title.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)
    );
    searchResults.innerHTML = '';
    if (!hits.length) {
      searchEmpty.hidden = false;
      return;
    }
    searchEmpty.hidden = true;
    hits.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-result-btn';
      btn.innerHTML = `<span><strong>${item.title}</strong><span class="search-result-sub">${item.sub}</span></span><span class="search-result-tag">${item.tag}</span>`;
      btn.addEventListener('click', () => {
        closeAllOverlays();
        if (item.craft) setCraftPillar(item.craft);
        document.querySelector(item.target)?.scrollIntoView();
      });
      searchResults.appendChild(btn);
    });
  }

  function openSearch() {
    closeAllOverlays();
    searchBackdrop.hidden = false;
    searchDialog.hidden = false;
    renderSearch(searchInput.value);
    searchInput.focus();
  }

  searchTrigger.addEventListener('click', openSearch);
  searchClose.addEventListener('click', closeAllOverlays);
  searchBackdrop.addEventListener('click', closeAllOverlays);
  searchInput.addEventListener('input', () => renderSearch(searchInput.value));
  searchReset.addEventListener('click', () => {
    searchInput.value = '';
    renderSearch('');
    searchInput.focus();
  });

  menuToggle.addEventListener('click', () => {
    closeAllOverlays();
    drawerBackdrop.hidden = false;
    navDrawer.hidden = false;
    navDrawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    drawerClose.focus();
  });
  drawerClose.addEventListener('click', closeAllOverlays);
  drawerBackdrop.addEventListener('click', closeAllOverlays);
  navDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeAllOverlays));

  function renderBag() {
    bagBody.innerHTML = '';
    if (!savedSpecs.length) {
      bagBody.innerHTML = '<p class="bag-item-meta">No chassis spec folios saved yet. Select "Save spec" on any build in Collection.</p>';
      bagBadge.hidden = true;
      bagTotal.textContent = '$0';
      return;
    }
    bagBadge.hidden = false;
    bagBadge.textContent = String(savedSpecs.length);
    let total = 0;
    savedSpecs.forEach((spec, idx) => {
      total += spec.price;
      const row = document.createElement('div');
      row.className = 'bag-item';
      row.innerHTML = `
        <div>
          <p class="bag-item-title">${spec.name}</p>
          <p class="bag-item-meta">${spec.meta} · $${spec.price.toLocaleString('en-US')}</p>
        </div>
        <button type="button" class="icon-close-btn" aria-label="Remove ${spec.name}">×</button>
      `;
      row.querySelector('button').addEventListener('click', () => {
        savedSpecs.splice(idx, 1);
        renderBag();
        announce(`Removed ${spec.name} from saved specs.`);
      });
      bagBody.appendChild(row);
    });
    bagTotal.textContent = `$${total.toLocaleString('en-US')}`;
  }

  bagTrigger.addEventListener('click', () => {
    closeAllOverlays();
    renderBag();
    bagBackdrop.hidden = false;
    bagDrawer.hidden = false;
    bagDrawer.setAttribute('aria-hidden', 'false');
    bagClose.focus();
  });
  bagClose.addEventListener('click', closeAllOverlays);
  bagBackdrop.addEventListener('click', closeAllOverlays);
  bagProceed.addEventListener('click', closeAllOverlays);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'SELECT') {
      e.preventDefault();
      openSearch();
    }
  });

  // Collection filter tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const chassisCards = document.querySelectorAll('.chassis-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      let count = 0;
      chassisCards.forEach((card) => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.hidden = !match;
        if (match) {
          card.classList.add('is-visible');
          count++;
        }
      });
      announce(`Showing ${count} ${cat === 'all' ? '' : cat + ' '}commissions.`);
    });
  });

  // Craft tabs
  const craftTabs = document.querySelectorAll('.craft-tab');
  const craftBadge = document.getElementById('craft-badge');
  const craftTitle = document.getElementById('craft-title');
  const craftCopy = document.getElementById('craft-copy');
  const craftImg = document.getElementById('craft-img');

  function setCraftPillar(key) {
    const data = CRAFT_PILLARS[key];
    if (!data) return;
    craftTabs.forEach((t) => {
      const active = t.dataset.craft === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    craftBadge.textContent = data.badge;
    craftTitle.textContent = data.title;
    craftCopy.textContent = data.copy;
    data.rows.forEach((pair, i) => {
      document.getElementById(`craft-k${i + 1}`).textContent = pair[0];
      document.getElementById(`craft-v${i + 1}`).textContent = pair[1];
    });
    craftImg.src = data.img;
    craftImg.alt = data.alt;
    announce(`Loaded ${data.title}`);
  }

  craftTabs.forEach((tab) => {
    tab.addEventListener('click', () => setCraftPillar(tab.dataset.craft));
  });

  // Journal accordions
  document.querySelectorAll('.journal-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.querySelector('.journal-chevron').textContent = expanded ? '+' : '−';
      if (panel) panel.hidden = expanded;
    });
  });

  // Commission Configurator + Save Spec + Persistence
  const cfgSilhouette = document.getElementById('cfg-silhouette');
  const cfgEngine = document.getElementById('cfg-engine');
  const cfgName = document.getElementById('cfg-name');
  const cfgEmail = document.getElementById('cfg-email');
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const commissionForm = document.getElementById('commission-form');
  const cfgReset = document.getElementById('cfg-reset');
  const formError = document.getElementById('form-error');
  const receiptBox = document.getElementById('receipt-box');
  const receiptMsg = document.getElementById('receipt-msg');
  const printBtn = document.getElementById('print-spec');

  let selectedPaint = { name: 'Mint Green', hex: '#84C6A9' };

  function updateSummary() {
    const sil = cfgSilhouette.value;
    const eng = cfgEngine.value;
    const sData = SILHOUETTE_PRICING[sil];
    const eData = ENGINE_SPECS[eng];
    const total = sData.base + eData.delta;
    const weight = sData.weight + eData.weightDelta;

    document.getElementById('sum-silhouette').textContent = sil;
    document.getElementById('sum-engine').textContent = eng;
    document.getElementById('sum-weight').textContent = `${weight.toLocaleString('en-US')} kg`;
    document.getElementById('sum-output').textContent = eData.output;
    document.getElementById('sum-window').textContent = eData.window;
    document.getElementById('sum-price').textContent = `$${total.toLocaleString('en-US')}`;
    document.getElementById('sum-paint-name').textContent = selectedPaint.name;
    document.getElementById('sum-paint-dot').style.backgroundColor = selectedPaint.hex;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        silhouette: sil,
        engine: eng,
        paint: selectedPaint,
      }));
    } catch {}
  }

  function selectPaint(paintName) {
    swatchBtns.forEach((b) => {
      const match = b.dataset.paint === paintName;
      b.classList.toggle('is-selected', match);
      b.setAttribute('aria-checked', String(match));
      if (match) selectedPaint = { name: b.dataset.paint, hex: b.dataset.hex };
    });
    updateSummary();
  }

  swatchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectPaint(btn.dataset.paint);
      announce(`Selected ${btn.dataset.paint} finish.`);
    });
  });

  cfgSilhouette.addEventListener('change', updateSummary);
  cfgEngine.addEventListener('change', updateSummary);

  document.querySelectorAll('[data-configure]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cfgSilhouette.value = btn.dataset.silhouette;
      cfgEngine.value = btn.dataset.engine;
      selectPaint(btn.dataset.paint);
      document.getElementById('commission').scrollIntoView();
      announce(`Loaded ${btn.dataset.silhouette} in ${btn.dataset.paint} into configurator.`);
    });
  });

  document.querySelectorAll('[data-save-spec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (!savedSpecs.some((s) => s.id === id)) {
        savedSpecs.push({
          id,
          name: btn.dataset.name,
          price: Number(btn.dataset.price),
          meta: btn.dataset.meta,
        });
      }
      renderBag();
      btn.textContent = 'Saved to folio';
      announce(`Saved ${btn.dataset.name} to spec folio.`);
    });
  });

  commissionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = cfgName.value.trim();
    const email = cfgEmail.value.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formError.hidden = false;
      return;
    }
    formError.hidden = true;
    receiptMsg.textContent = `Logged ${cfgSilhouette.value} in ${selectedPaint.name} (${cfgEngine.value}) for ${name}.`;
    receiptBox.hidden = false;
    announce('Allocation request logged.');
  });

  cfgReset.addEventListener('click', () => {
    cfgSilhouette.value = 'Carrera Coupe';
    cfgEngine.value = '3.8L Touring';
    selectPaint('Mint Green');
    cfgName.value = '';
    cfgEmail.value = '';
    formError.hidden = true;
    receiptBox.hidden = true;
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  });

  printBtn.addEventListener('click', () => window.print());

  // Restore saved draft
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved.silhouette && SILHOUETTE_PRICING[saved.silhouette]) cfgSilhouette.value = saved.silhouette;
      if (saved.engine && ENGINE_SPECS[saved.engine]) cfgEngine.value = saved.engine;
      if (saved.paint?.name) selectPaint(saved.paint.name);
    }
  } catch {}

  updateSummary();
  renderBag();
})();
