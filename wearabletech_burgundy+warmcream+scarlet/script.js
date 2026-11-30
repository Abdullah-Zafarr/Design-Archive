(() => {
  const STORAGE_KEY = 'strand_wearables_kit_v1';

  const announcer = document.getElementById('live-announcer');
  const menuToggle = document.getElementById('menu-toggle');
  const navDrawer = document.getElementById('nav-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');

  const kitToggle = document.getElementById('kit-toggle');
  const kitDrawer = document.getElementById('kit-drawer');
  const kitBackdrop = document.getElementById('kit-backdrop');
  const kitClose = document.getElementById('kit-close');
  const kitBadge = document.getElementById('kit-badge');
  const kitDrawerCount = document.getElementById('kit-drawer-count');
  const kitItemsEl = document.getElementById('kit-items');
  const kitSubtotalEl = document.getElementById('kit-subtotal');
  const kitProceed = document.getElementById('kit-proceed');

  const filterButtons = [...document.querySelectorAll('.filter-pill')];
  const productCards = [...document.querySelectorAll('.product-card')];
  const searchInput = document.getElementById('catalog-search');
  const searchCount = document.getElementById('search-count');
  const emptyState = document.getElementById('empty-search-state');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  const tabButtons = [...document.querySelectorAll('.dossier-tab')];
  const tabPanels = [...document.querySelectorAll('.dossier-panel')];
  const diagramStageLabel = document.getElementById('diagram-stage-label');
  const diagramStageCode = document.getElementById('diagram-stage-code');
  const diagramCaption = document.getElementById('diagram-caption');

  const sizingForm = document.getElementById('sizing-form');
  const sizingModule = document.getElementById('sizing-module');
  const sizingTotal = document.getElementById('sizing-total');
  const sizingEmail = document.getElementById('sizing-email');
  const orderReceipt = document.getElementById('order-receipt');
  const receiptCopy = document.getElementById('receipt-copy');
  const printSpecBtn = document.getElementById('print-spec-btn');
  const resetFormBtn = document.getElementById('reset-form-btn');

  const topbarLinks = [...document.querySelectorAll('.topbar-nav a[href^="#"]')];

  const DIAGRAM_STAGE_META = {
    'tab-valve': {
      label: 'FIG. 01 — PIEZO NOZZLE ASSEMBLY',
      code: '18 BAR · 4.2 MS',
      caption: 'Concentric cuff geometry channels recoil along the forearm bones rather than straining the wrist joint.',
    },
    'tab-matrix': {
      label: 'FIG. 02 — UHMWPE TENDON MATRIX',
      code: '118 G · 2.4 KN',
      caption: 'Raised matte elastomeric ribs track finger flexion angles while ventilating 62 CFM across the palm.',
    },
    'tab-imu': {
      label: 'FIG. 03 — PALM FLEXION TELEMETRY',
      code: '500 HZ · IP68',
      caption: 'Dual-tap wrist IMU filters accidental hand motion before energizing the pneumatic solenoid bank.',
    },
  };

  let activeCategory = 'all';
  let activeQuery = '';
  let lastTrigger = null;
  let kit = [];

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) kit = saved;
  } catch {
    kit = [];
  }

  function announce(msg) {
    if (!announcer) return;
    announcer.textContent = '';
    requestAnimationFrame(() => {
      announcer.textContent = msg;
    });
  }

  function saveKit() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(kit));
    } catch {}
  }

  function setDrawerState(drawer, backdrop, trigger, open) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    backdrop.hidden = !open;
    if (trigger) trigger.setAttribute('aria-expanded', String(open));
    if (open) {
      lastTrigger = trigger || document.activeElement;
      drawer.querySelector('button')?.focus();
    } else if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  menuToggle?.addEventListener('click', () => {
    const opening = !navDrawer.classList.contains('is-open');
    if (opening && kitDrawer.classList.contains('is-open')) {
      setDrawerState(kitDrawer, kitBackdrop, kitToggle, false);
    }
    setDrawerState(navDrawer, drawerBackdrop, menuToggle, opening);
  });

  drawerClose?.addEventListener('click', () => setDrawerState(navDrawer, drawerBackdrop, menuToggle, false));
  drawerBackdrop?.addEventListener('click', () => setDrawerState(navDrawer, drawerBackdrop, menuToggle, false));
  navDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerState(navDrawer, drawerBackdrop, menuToggle, false));
  });

  kitToggle?.addEventListener('click', () => {
    const opening = !kitDrawer.classList.contains('is-open');
    if (opening && navDrawer.classList.contains('is-open')) {
      setDrawerState(navDrawer, drawerBackdrop, menuToggle, false);
    }
    setDrawerState(kitDrawer, kitBackdrop, kitToggle, opening);
  });

  kitClose?.addEventListener('click', () => setDrawerState(kitDrawer, kitBackdrop, kitToggle, false));
  kitBackdrop?.addEventListener('click', () => setDrawerState(kitDrawer, kitBackdrop, kitToggle, false));
  kitProceed?.addEventListener('click', () => setDrawerState(kitDrawer, kitBackdrop, kitToggle, false));

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      if (navDrawer?.classList.contains('is-open')) {
        setDrawerState(navDrawer, drawerBackdrop, menuToggle, false);
      }
      if (kitDrawer?.classList.contains('is-open')) {
        setDrawerState(kitDrawer, kitBackdrop, kitToggle, false);
      }
    } else if (
      ev.key === '/' &&
      document.activeElement !== searchInput &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
    ) {
      ev.preventDefault();
      searchInput?.focus();
    }
  });

  function applyCatalogFilter() {
    let visibleCount = 0;
    const q = activeQuery.trim().toLowerCase();

    productCards.forEach((card) => {
      const cat = card.dataset.category || '';
      const text = `${card.textContent} ${card.dataset.tags || ''}`.toLowerCase();
      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const matchesQuery = !q || text.includes(q);
      const show = matchesCat && matchesQuery;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
    if (searchCount) {
      searchCount.innerHTML = `${visibleCount} ${visibleCount === 1 ? 'module' : 'modules'} · <kbd>/</kbd>`;
    }
    announce(`${visibleCount} wearable modules visible.`);
  }

  function wireTablistRoving(tabs, onActivate) {
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => onActivate(tab));
      tab.addEventListener('keydown', (ev) => {
        let nextIdx = -1;
        if (ev.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (ev.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (ev.key === 'Home') nextIdx = 0;
        else if (ev.key === 'End') nextIdx = tabs.length - 1;
        if (nextIdx >= 0) {
          ev.preventDefault();
          tabs[nextIdx].focus();
          onActivate(tabs[nextIdx]);
        }
      });
    });
  }

  wireTablistRoving(filterButtons, (selected) => {
    activeCategory = selected.dataset.category || 'all';
    filterButtons.forEach((btn) => {
      const active = btn === selected;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
    });
    applyCatalogFilter();
  });

  searchInput?.addEventListener('input', (ev) => {
    activeQuery = ev.target.value;
    applyCatalogFilter();
  });

  resetFiltersBtn?.addEventListener('click', () => {
    activeCategory = 'all';
    activeQuery = '';
    if (searchInput) searchInput.value = '';
    filterButtons.forEach((btn) => {
      const active = btn.dataset.category === 'all';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
    });
    applyCatalogFilter();
  });

  document.querySelectorAll('.swatch-row').forEach((row) => {
    const buttons = [...row.querySelectorAll('.swatch-btn')];
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        announce(`Selected ${btn.dataset.color || 'finish'} colorway.`);
      });
    });
  });

  function renderKit() {
    const totalCount = kit.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = kit.reduce((sum, item) => sum + item.price * item.qty, 0);
    if (kitBadge) kitBadge.textContent = String(totalCount);
    if (kitDrawerCount) kitDrawerCount.textContent = String(totalCount);
    if (kitSubtotalEl) kitSubtotalEl.textContent = `$${subtotal}`;

    if (!kitItemsEl) return;
    if (kit.length === 0) {
      kitItemsEl.innerHTML = '<p class="kit-empty">Your kit is empty. Select hardware modules below or configure a custom palm fit.</p>';
      return;
    }

    kitItemsEl.innerHTML = '';
    kit.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'kit-item';
      row.innerHTML = `
        <div>
          <p class="kit-item-title">${item.title} (${item.color})</p>
          <p class="kit-item-price">$${item.price} each</p>
        </div>
        <div class="kit-qty-controls">
          <button type="button" class="kit-qty-btn" data-act="dec" data-idx="${index}" aria-label="Decrease quantity of ${item.title}">-</button>
          <span class="kit-qty-val">${item.qty}</span>
          <button type="button" class="kit-qty-btn" data-act="inc" data-idx="${index}" aria-label="Increase quantity of ${item.title}">+</button>
        </div>
      `;
      kitItemsEl.appendChild(row);
    });
  }

  kitItemsEl?.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.kit-qty-btn');
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const act = btn.dataset.act;
    const item = kit[idx];
    if (!item) return;

    if (act === 'inc') item.qty += 1;
    else if (act === 'dec') {
      item.qty -= 1;
      if (item.qty <= 0) kit.splice(idx, 1);
    }
    saveKit();
    renderKit();
    announce('Hardware kit updated.');
  });

  document.querySelectorAll('.add-kit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const selectedSwatch = card?.querySelector('.swatch-btn.is-selected');
      const color = selectedSwatch?.dataset.color || 'Standard';
      const id = `${btn.dataset.id}-${color.toLowerCase()}`;
      const title = btn.dataset.title || 'Hardware Module';
      const price = Number(btn.dataset.price || 0);

      const existing = kit.find((entry) => entry.id === id);
      if (existing) existing.qty += 1;
      else kit.push({ id, title, color, price, qty: 1 });

      saveKit();
      renderKit();
      announce(`Added ${title} in ${color} to hardware kit.`);
      setDrawerState(kitDrawer, kitBackdrop, kitToggle, true);
    });
  });

  wireTablistRoving(tabButtons, (selected) => {
    const panelId = selected.getAttribute('aria-controls');
    tabButtons.forEach((btn) => {
      const active = btn === selected;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
    });
    tabPanels.forEach((panel) => {
      panel.hidden = panel.id !== panelId;
    });
    const meta = DIAGRAM_STAGE_META[selected.id];
    if (meta) {
      if (diagramStageLabel) diagramStageLabel.textContent = meta.label;
      if (diagramStageCode) diagramStageCode.textContent = meta.code;
      if (diagramCaption) diagramCaption.textContent = meta.caption;
    }
    announce(`Switched dossier view to ${selected.textContent}.`);
  });

  sizingModule?.addEventListener('change', () => {
    if (sizingTotal) sizingTotal.textContent = `$${sizingModule.value}`;
  });

  sizingForm?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const modLabel = sizingModule?.options[sizingModule.selectedIndex]?.text || 'STRAND Hardware';
    const palm = sizingForm.querySelector('input[name="palm"]:checked')?.value || '20 cm';
    const hand = sizingForm.querySelector('input[name="hand"]:checked')?.value || 'Right';
    const email = sizingEmail?.value.trim() || 'lab@strandwearables.example';
    if (receiptCopy) {
      receiptCopy.textContent = `${modLabel} · ${palm} palm · ${hand} wrist cuff queued for ${email}.`;
    }
    if (orderReceipt) orderReceipt.hidden = false;
    announce('Wrist calibration allocation logged.');
  });

  printSpecBtn?.addEventListener('click', () => {
    window.print();
  });

  resetFormBtn?.addEventListener('click', () => {
    sizingForm?.reset();
    if (sizingTotal && sizingModule) sizingTotal.textContent = `$${sizingModule.value}`;
    if (orderReceipt) orderReceipt.hidden = true;
    announce('Calibration form reset.');
  });

  if ('IntersectionObserver' in window && topbarLinks.length > 0) {
    const sections = topbarLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          topbarLinks.forEach((link) => {
            link.classList.toggle('is-current', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  renderKit();
})();
