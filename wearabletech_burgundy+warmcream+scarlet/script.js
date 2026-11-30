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

})();
