(() => {
  const announcer = document.getElementById('live-announcer');
  function announce(msg) {
    if (announcer) announcer.textContent = msg;
  }

  /* 1. Hero Edition Switcher (01 / 03) */
  const hero = document.getElementById('top');
  const pagerCount = document.getElementById('pager-count');
  const heroEyebrow = document.getElementById('hero-eyebrow');
  const heroLead = document.getElementById('hero-lead');
  const prevBtn = document.getElementById('pager-prev');
  const nextBtn = document.getElementById('pager-next');

  const EDITIONS = [
    {
      code: '01',
      eyebrow: 'NATURE, REIMAGINED',
      lead: 'Thoughtfully designed terrariums<br>for a calmer, greener tomorrow.<br>Bring nature home — effortlessly.',
    },
    {
      code: '02',
      eyebrow: 'SOLIS EDITION · AMBER LIGHT',
      lead: 'Closed borosilicate ecosystems<br>tuned for dappled afternoon sun.<br>Self-sustaining stillness indoors.',
    },
    {
      code: '03',
      eyebrow: 'BASALT EDITION · RAW STONE',
      lead: 'Hand-cast concrete vessels paired<br>with cushion moss and cedar drift.<br>Quiet mass for modern rooms.',
    },
  ];

  let editionIdx = 0;
  function renderEdition(idx) {
    editionIdx = (idx + EDITIONS.length) % EDITIONS.length;
    const item = EDITIONS[editionIdx];
    hero.dataset.edition = item.code;
    pagerCount.textContent = `${item.code} / 03`;
    heroEyebrow.textContent = item.eyebrow;
    heroLead.innerHTML = item.lead;
    announce(`Showing study ${item.code} of 03: ${item.eyebrow}`);
  }

  prevBtn?.addEventListener('click', () => renderEdition(editionIdx - 1));
  nextBtn?.addEventListener('click', () => renderEdition(editionIdx + 1));

  /* 2. Mobile Navigation Drawer with Focus Restore */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('nav-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close');
  let lastFocused = null;

  function openDrawer() {
    lastFocused = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    closeBtn.focus();
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    if (lastFocused instanceof HTMLElement) lastFocused.focus();
  }

  menuBtn?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* 3. Roving Tablist Utility */
  function wireRovingTabs(tabs, onActivate) {
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => onActivate(tab));
      tab.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          tabs[next].focus();
          onActivate(tabs[next]);
        }
      });
    });
  }

  /* 4. Collection Filter & Expandable Studio Editions */
  const filterTabs = [...document.querySelectorAll('.filter-tab')];
  const vesselCards = [...document.querySelectorAll('.vessel-card')];
  const filterStatus = document.getElementById('filter-status');
  const toggleBtn = document.getElementById('toggle-all-vessels');
  let showAllExtra = false;
  let activeFilter = 'all';

  function applyFilter() {
    let visibleCount = 0;
    vesselCards.forEach((card) => {
      const cat = card.dataset.category;
      const isExtra = card.classList.contains('is-extra');
      const matches = activeFilter === 'all' || cat === activeFilter;
      const show = matches && (!isExtra || showAllExtra || activeFilter !== 'all');
      card.hidden = !show;
      if (show) visibleCount++;
    });

    if (toggleBtn) {
      toggleBtn.hidden = activeFilter !== 'all';
      toggleBtn.setAttribute('aria-expanded', String(showAllExtra));
      toggleBtn.textContent = showAllExtra ? 'Show 4 flagship vessels' : 'View all 6 studio vessels';
    }

    filterStatus.textContent = `${visibleCount} ${visibleCount === 1 ? 'vessel' : 'vessels'} shown`;
    announce(`Collection filtered: ${visibleCount} vessels shown`);
  }

  wireRovingTabs(filterTabs, (tab) => {
    filterTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    activeFilter = tab.dataset.filter || 'all';
    applyFilter();
  });

  toggleBtn?.addEventListener('click', () => {
    showAllExtra = !showAllExtra;
    applyFilter();
  });

  /* 5. Biome Anatomy Strata Tabs */
  const strataTabs = [...document.querySelectorAll('.strata-tab')];
  const strataHeading = document.getElementById('strata-heading');
  const strataText = document.getElementById('strata-text');
  const strataM1 = document.getElementById('strata-m1');
  const strataM2 = document.getElementById('strata-m2');
  const strataM3 = document.getElementById('strata-m3');

  const STRATA_DATA = {
    dome: {
      heading: '4 mm Hand-Blown Borosilicate Cylinder',
      text: 'Low-iron optical clarity lets ambient daylight enter without green glass distortion while a precision-ground lip seals humidity against the concrete collar.',
      m1: '4.0 mm',
      m2: '0.4 mm',
      m3: '< 2% / mo',
    },
    canopy: {
      heading: 'Leucobryum Cushion Moss & Asparagus Fern',
      text: 'Slow-growth forest flora rooted in clean cedar driftwood. Selected for compact canopy geometry that stays balanced inside closed humid air.',
      m1: '78% RH',
      m2: '18–23 °C',
      m3: '14 Days',
    },
    charcoal: {
      heading: 'Activated Hardwood Charcoal & Pumice Screen',
      text: 'A 15 mm carbon barrier above crushed lava rock traps organic tannins, keeps stagnant water sweet, and buffers root respiration.',
      m1: '15 mm',
      m2: 'pH 6.4',
      m3: '3–6 mm grit',
    },
    concrete: {
      heading: 'Mineral Cast Concrete Plinth (#A7A7A7)',
      text: 'Poured in small studio batches and cured for twenty-one days. Dense stone mass anchors the tall glass silhouette against accidental knocks.',
      m1: '21 Days',
      m2: '3.8 kg',
      m3: 'Matte Raw',
    },
  };

  wireRovingTabs(strataTabs, (tab) => {
    strataTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    const key = tab.dataset.strata;
    const data = STRATA_DATA[key];
    if (data) {
      strataHeading.textContent = data.heading;
      strataText.textContent = data.text;
      strataM1.textContent = data.m1;
      strataM2.textContent = data.m2;
      strataM3.textContent = data.m3;
      announce(`Inspecting ${data.heading}`);
    }
  });

  /* 6. Commission Configurator & LocalStorage Persistence */
  const STORAGE_KEY = 'verdane_commission_draft_v1';
  const vesselSelect = document.getElementById('vessel-select');
  const finishChips = [...document.querySelectorAll('.finish-chip')];
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  const qtyVal = document.getElementById('qty-val');
  const kitToggle = document.getElementById('kit-toggle');
  const kitLabel = document.getElementById('kit-label');
  const emailInput = document.getElementById('client-email');
  const emailError = document.getElementById('email-error');
  const summaryTotal = document.getElementById('summary-total');
  const form = document.getElementById('commission-form');
  const receiptPanel = document.getElementById('receipt-panel');
  const receiptCode = document.getElementById('receipt-code');
  const receiptSummary = document.getElementById('receipt-summary');
  const printBtn = document.getElementById('print-receipt');
  const resetBtn = document.getElementById('reset-commission');

  const state = {
    vessel: 'Solis Cylinder Cloche',
    finish: 'Raw Ash Grey',
    qty: 1,
    kit: false,
    email: '',
  };

  function getUnitPrice() {
    const opt = vesselSelect.selectedOptions[0];
    return Number(opt?.dataset.price || 240);
  }

  function saveDraft() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function updateSummary() {
    const total = getUnitPrice() * state.qty + (state.kit ? 32 : 0);
    summaryTotal.textContent = `$${total}`;
    qtyVal.textContent = String(state.qty);
    kitToggle.classList.toggle('is-active', state.kit);
    kitToggle.setAttribute('aria-pressed', String(state.kit));
    kitLabel.textContent = state.kit ? 'Brass Mister Included' : 'Include Brass Mister';
    saveDraft();
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved.vessel) vesselSelect.value = saved.vessel;
      if (saved.finish) state.finish = saved.finish;
      if (Number.isInteger(saved.qty) && saved.qty >= 1 && saved.qty <= 8) state.qty = saved.qty;
      if (typeof saved.kit === 'boolean') state.kit = saved.kit;
      if (saved.email) emailInput.value = saved.email;
    }
  } catch {}

  finishChips.forEach((chip) => {
    const active = chip.dataset.finish === state.finish;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', String(active));
    chip.addEventListener('click', () => {
      state.finish = chip.dataset.finish;
      finishChips.forEach((c) => {
        const isOn = c === chip;
        c.classList.toggle('is-active', isOn);
        c.setAttribute('aria-pressed', String(isOn));
      });
      updateSummary();
    });
  });

  vesselSelect?.addEventListener('change', () => {
    state.vessel = vesselSelect.value;
    updateSummary();
  });

  qtyMinus?.addEventListener('click', () => {
    if (state.qty > 1) {
      state.qty -= 1;
      updateSummary();
    }
  });

  qtyPlus?.addEventListener('click', () => {
    if (state.qty < 8) {
      state.qty += 1;
      updateSummary();
    }
  });

  kitToggle?.addEventListener('click', () => {
    state.kit = !state.kit;
    updateSummary();
  });

  emailInput?.addEventListener('input', () => {
    state.email = emailInput.value.trim();
    emailError.hidden = true;
    saveDraft();
  });

  document.querySelectorAll('[data-select-vessel]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.selectVessel;
      vesselSelect.value = name;
      state.vessel = name;
      updateSummary();
      document.getElementById('commission')?.scrollIntoView({ behavior: 'smooth' });
      announce(`Selected ${name} in reservation form`);
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = emailInput.value.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      emailError.hidden = false;
      emailInput.focus();
      return;
    }
    state.email = val;
    const total = getUnitPrice() * state.qty + (state.kit ? 32 : 0);
    const code = `VER-${String(Math.floor(1000 + Math.random() * 8999))}`;
    receiptCode.textContent = code;
    receiptSummary.textContent =
      `${state.qty} x ${state.vessel} in ${state.finish}${state.kit ? ' with Brass Mister Care Kit' : ''} — $${total} reserved for ${val}.`;
    form.hidden = true;
    receiptPanel.hidden = false;
    announce(`Reservation specification ${code} saved`);
  });

  resetBtn?.addEventListener('click', () => {
    receiptPanel.hidden = true;
    form.hidden = false;
  });

  printBtn?.addEventListener('click', () => window.print());
  updateSummary();

  /* 7. Scroll Reveal & Nav Scroll-Spy */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const navAnchors = [...document.querySelectorAll('.nav-link')];
  const sections = ['top', 'collection', 'biomes', 'commission']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navAnchors.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
})();
