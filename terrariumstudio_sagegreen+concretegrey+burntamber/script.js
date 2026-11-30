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

})();
