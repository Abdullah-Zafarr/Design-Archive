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

})();
