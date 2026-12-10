(() => {
  'use strict';

  const EDITIONS = {
    glacier: {
      code: 'CX-04-GLC · 142 / 500 REMAINING',
      title: 'CARBEX 04 — Glacier Teal',
      sub: 'Ballistic ripstop quarter panels, washed slate suede mudguard, and semi-translucent ice tread.',
      weight: '318 g',
      stack: '34 mm',
      drop: '6 mm',
    },
    acid: {
      code: 'CX-04-ACD · 068 / 500 REMAINING',
      title: 'CARBEX 04 — Acid Tread',
      sub: 'High-visibility lime torsion ribs under matte teal ballistic mesh and reflective heel webbing.',
      weight: '312 g',
      stack: '34 mm',
      drop: '6 mm',
    },
    chalk: {
      code: 'CX-04-CHK · 204 / 500 REMAINING',
      title: 'CARBEX 04 — Chalk Concrete',
      sub: 'Uncoated off-white nubuck overlays paired with deep teal carbon shank and neutral grey lugs.',
      weight: '324 g',
      stack: '35 mm',
      drop: '6 mm',
    },
  };

  const ZONES = {
    heel: '52C compression EVA cradle surrounds a 44C rebound core to absorb stair and concrete heel strikes without wallow.',
    shank: 'Full-length forked carbon torsion plate bridges midfoot arch drop and prevents twist on uneven curbs.',
    forefoot: '4.5 mm multi-directional diamond tread geometry channels standing water away from push-off flex grooves.',
  };

  const STORAGE_CART = 'carbex_drop04_cart_v1';
  const STORAGE_RES = 'carbex_drop04_reserve_v1';

  const header = document.getElementById('site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 28);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile Menu
  const menuOpen = document.getElementById('menu-open');
  const menuClose = document.getElementById('menu-close');
  const mobileMenu = document.getElementById('mobile-menu');
  const setMenu = (open) => {
    mobileMenu.hidden = !open;
    menuOpen.setAttribute('aria-expanded', String(open));
  };
  menuOpen.addEventListener('click', () => setMenu(true));
  menuClose.addEventListener('click', () => setMenu(false));
  mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Configurator State
  let activeEdition = 'glacier';
  let activeSize = 'EU 42 / US 9';

  const editionBtns = document.querySelectorAll('[data-edition]');
  const editionCodeEl = document.getElementById('edition-code');
  const editionTitleEl = document.getElementById('edition-title');
  const editionSubEl = document.getElementById('edition-sub');
  const specWeight = document.getElementById('spec-weight');
  const specStack = document.getElementById('spec-stack');
  const specDrop = document.getElementById('spec-drop');

  editionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeEdition = btn.dataset.edition;
      editionBtns.forEach((b) => {
        const match = b === btn;
        b.classList.toggle('is-active', match);
        b.setAttribute('aria-selected', String(match));
      });
      const data = EDITIONS[activeEdition];
      editionCodeEl.textContent = data.code;
      editionTitleEl.textContent = data.title;
      editionSubEl.textContent = data.sub;
      specWeight.textContent = data.weight;
      specStack.textContent = data.stack;
      specDrop.textContent = data.drop;
    });
  });

  // Outsole Zone Selector (sync SVG + tabs)
  const zoneBtns = document.querySelectorAll('.zone-btn');
  const soleZones = document.querySelectorAll('.sole-zone');
  const zoneDescEl = document.getElementById('zone-desc');

  const selectZone = (zone) => {
    zoneBtns.forEach((b) => {
      const on = b.dataset.zone === zone;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    soleZones.forEach((z) => z.classList.toggle('is-active', z.dataset.zone === zone));
    zoneDescEl.textContent = ZONES[zone];
  };
  zoneBtns.forEach((b) => b.addEventListener('click', () => selectZone(b.dataset.zone)));
  soleZones.forEach((z) => z.addEventListener('click', () => selectZone(z.dataset.zone)));

})();
