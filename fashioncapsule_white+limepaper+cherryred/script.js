(() => {
  'use strict';

  const FRAMES = {
    '01': { title: 'Utility Flight Shell', city: 'TOKYO', mat: '320 gsm Polyamide' },
    '02': { title: 'Raw Silk Column', city: 'BERLIN', mat: '180 gsm Mulberry Silk' },
    '03': { title: 'Double-Pleat Trouser', city: 'NEW YORK', mat: '240 gsm Virgin Wool' },
    '04': { title: 'Boxy Field Anorak', city: 'BERLIN', mat: '290 gsm Waxed Poplin' },
    '05': { title: 'Draped Cupro Shirt', city: 'TOKYO', mat: '155 gsm Bemberg Cupro' },
    '06': { title: 'Bonded Summer Trench', city: 'NEW YORK', mat: '310 gsm Bonded Cotton' },
  };

  const CITIES = {
    berlin: {
      district: 'MITTE GALLERY DISTRICT · BERLIN',
      title: 'M.ARLOWE Berlin Print Room',
      copy: 'Full outerwear rack, silk archive table, and 200 numbered copies of Noise Edition Issue 01 bound on uncoated 140 gsm paper.',
      hours: 'Tue–Sat · 11:00–19:00',
      stock: 'Frames 01–06 in stock',
      email: 'berlin@marlowe.example',
    },
    tokyo: {
      district: 'JINGUMAE ANNEX · TOKYO',
      title: 'M.ARLOWE Tokyo Listening Salon',
      copy: 'Acoustic concrete alcove housing the cherry nylon flight series and custom Bemberg cupro dye swatches.',
      hours: 'Wed–Sun · 12:00–20:00',
      stock: 'Frames 01, 04, 05 in stock',
      email: 'tokyo@marlowe.example',
    },
    newyork: {
      district: 'CROSBY STREET · NEW YORK',
      title: 'M.ARLOWE New York Showroom',
      copy: 'Private press appointments, high-twist wool tailoring fittings, and editorial archive spreads on display.',
      hours: 'Mon–Fri · 10:00–18:00',
      stock: 'Frames 02, 03, 06 in stock',
      email: 'newyork@marlowe.example',
    },
  };

  const SCENES = [
    { time: '00:00 — 00:22', title: 'Scene 01 · Berlin Roof Courtyard', desc: 'Static 35mm tripod shot opening on lime paper backdrops as utility nylon catches afternoon wind.' },
    { time: '00:22 — 00:46', title: 'Scene 02 · Tokyo Dusk Crossing', desc: 'Handheld dolly frame tracking cherry-red chest pocket flaps under sodium street lamps.' },
    { time: '00:46 — 01:08', title: 'Scene 03 · New York Freight Lift', desc: 'Close crop on raw mulberry silk selvedge seams and wide double-pleat wool motion.' },
    { time: '01:08 — 01:28', title: 'Scene 04 · Noise Edition Close', desc: 'Type lockup over uncoated paper proofs before full-bleed Issue 01 studio credits.' },
  ];

  const STORAGE_DOSSIER = 'marlowe_nrd26_dossier_v1';
  const STORAGE_REQ = 'marlowe_nrd26_request_v1';

  const topBar = document.getElementById('top-bar');
  const onScroll = () => topBar.classList.toggle('is-scrolled', window.scrollY > 28);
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

  // Frame Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const frameCards = document.querySelectorAll('.frame-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;
      filterBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      frameCards.forEach((card) => {
        card.hidden = cat !== 'all' && card.dataset.cat !== cat;
      });
    });
  });

})();
