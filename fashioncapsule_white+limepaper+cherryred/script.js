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

  // Dossier Saved Frames
  const dossierOpen = document.getElementById('dossier-open');
  const dossierClose = document.getElementById('dossier-close');
  const dossierOverlay = document.getElementById('dossier-overlay');
  const dossierDrawer = document.getElementById('dossier-drawer');
  const dossierCount = document.getElementById('dossier-count');
  const dossierList = document.getElementById('dossier-list');
  const dossierClear = document.getElementById('dossier-clear');
  const saveBtns = document.querySelectorAll('.save-frame-btn');

  let savedIds = [];
  try {
    savedIds = JSON.parse(localStorage.getItem(STORAGE_DOSSIER) || '[]');
    if (!Array.isArray(savedIds)) savedIds = [];
  } catch { savedIds = []; }

  const persistDossier = () => {
    try { localStorage.setItem(STORAGE_DOSSIER, JSON.stringify(savedIds)); } catch {}
  };

  const syncDossierUI = () => {
    dossierCount.textContent = String(savedIds.length);
    saveBtns.forEach((btn) => {
      const id = btn.dataset.save;
      const isSaved = savedIds.includes(id);
      btn.classList.toggle('is-saved', isSaved);
      btn.textContent = isSaved ? 'Saved' : 'Save Frame';
    });
    if (savedIds.length === 0) {
      dossierList.innerHTML = '<p style="margin:0;font-size:14px;color:#404438;">No frames saved yet. Select Save Frame on any lookbook card.</p>';
      return;
    }
    dossierList.innerHTML = '';
    savedIds.forEach((id) => {
      const f = FRAMES[id];
      if (!f) return;
      const item = document.createElement('div');
      item.className = 'saved-item';
      item.innerHTML = `<div><strong>Frame ${id} — ${f.title}</strong><span>${f.city} · ${f.mat}</span></div>`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'save-frame-btn';
      rm.textContent = 'Remove';
      rm.addEventListener('click', () => {
        savedIds = savedIds.filter((x) => x !== id);
        persistDossier();
        syncDossierUI();
      });
      item.appendChild(rm);
      dossierList.appendChild(item);
    });
  };

  saveBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.save;
      if (savedIds.includes(id)) {
        savedIds = savedIds.filter((x) => x !== id);
      } else {
        savedIds.push(id);
      }
      persistDossier();
      syncDossierUI();
    });
  });

  dossierClear.addEventListener('click', () => {
    savedIds = [];
    persistDossier();
    syncDossierUI();
  });

  const toggleDossier = (open) => {
    dossierDrawer.hidden = !open;
    if (open) dossierClose.focus();
  };
  dossierOpen.addEventListener('click', () => toggleDossier(true));
  dossierClose.addEventListener('click', () => toggleDossier(false));
  dossierOverlay.addEventListener('click', () => toggleDossier(false));
  syncDossierUI();

  // Atelier City Switcher
  const cityBtns = document.querySelectorAll('.city-btn');
  const cityDistrict = document.getElementById('city-district');
  const cityTitle = document.getElementById('city-title');
  const cityCopy = document.getElementById('city-copy');
  const cityHours = document.getElementById('city-hours');
  const cityStock = document.getElementById('city-stock');
  const cityEmail = document.getElementById('city-email');

  cityBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = CITIES[btn.dataset.city];
      cityBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      cityDistrict.textContent = data.district;
      cityTitle.textContent = data.title;
      cityCopy.textContent = data.copy;
      cityHours.textContent = data.hours;
      cityStock.textContent = data.stock;
      cityEmail.textContent = data.email;
    });
  });

  // Campaign Film Storyboard Modal
  const campaignOpen = document.getElementById('campaign-open');
  const campaignClose = document.getElementById('campaign-close');
  const campaignModal = document.getElementById('campaign-modal');
  const reelSteps = document.querySelectorAll('.reel-step');
  const reelTime = document.getElementById('reel-time');
  const reelScene = document.getElementById('reel-scene');
  const reelDesc = document.getElementById('reel-desc');

  const toggleCampaign = (open) => {
    campaignModal.hidden = !open;
    if (open) campaignClose.focus();
  };
  campaignOpen.addEventListener('click', () => toggleCampaign(true));
  campaignClose.addEventListener('click', () => toggleCampaign(false));
  campaignModal.addEventListener('click', (e) => {
    if (e.target === campaignModal) toggleCampaign(false);
  });

  reelSteps.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.scene);
      const s = SCENES[idx];
      reelSteps.forEach((b) => b.classList.toggle('is-active', b === btn));
      reelTime.textContent = s.time;
      reelScene.textContent = s.title;
      reelDesc.textContent = s.desc;
    });
  });

  // Request Form
  const reqForm = document.getElementById('req-form');
  const reqError = document.getElementById('req-error');
  const reqDone = document.getElementById('req-done');
  const reqSummary = document.getElementById('req-summary');
  const reqReset = document.getElementById('req-reset');
  const reqName = document.getElementById('req-name');
  const reqEmail = document.getElementById('req-email');
  const reqCity = document.getElementById('req-city');

  const showDone = (payload) => {
    reqForm.hidden = true;
    reqDone.hidden = false;
    reqSummary.textContent = `${payload.name} (${payload.email}) — Print copy reserved at ${payload.city}.`;
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_REQ) || 'null');
    if (saved && saved.email) showDone(saved);
  } catch {}

  reqForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = reqName.value.trim();
    const email = reqEmail.value.trim();
    const city = reqCity.value;
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      reqError.textContent = 'Enter your name and a valid email address.';
      return;
    }
    reqError.textContent = '';
    const payload = { name, email, city };
    try { localStorage.setItem(STORAGE_REQ, JSON.stringify(payload)); } catch {}
    showDone(payload);
  });
  reqReset.addEventListener('click', () => {
    try { localStorage.removeItem(STORAGE_REQ); } catch {}
    reqDone.hidden = true;
    reqForm.hidden = false;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!campaignModal.hidden) toggleCampaign(false);
      if (!dossierDrawer.hidden) toggleDossier(false);
      if (!mobileMenu.hidden) setMenu(false);
    }
  });

  // Reveals
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    reveals.forEach((el) => io.observe(el));
    requestAnimationFrame(() => {
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
          el.classList.add('is-visible');
        }
      });
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
