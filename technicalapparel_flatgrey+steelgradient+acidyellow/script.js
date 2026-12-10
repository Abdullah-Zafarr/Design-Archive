(() => {
  'use strict';

  const GARMENTS = {
    '01': {
      code: 'NS-FW26-01 · ANTWERP ARCHIVE',
      temp: '148 °C BOND',
      title: '01 Monolith Coat',
      finish: 'Matte Pitch Merino · Unlined Ultrasonic Edge',
      gsm: '420 gsm',
      freq: '20 kHz',
      stitch: '0',
      water: '18,000 mm',
      desc: 'Full-length architectural overcoat cut from two-layer bonded merino gabardine with an uninterrupted lapel fold and concealed magnetic placket.',
    },
    '02': {
      code: 'NS-FW26-02 · ANTWERP ARCHIVE',
      temp: '154 °C BOND',
      title: '02 Bonded Field Jacket',
      finish: 'Three-Layer Technical Twill · Laser Vents',
      gsm: '360 gsm',
      freq: '22 kHz',
      stitch: '0',
      water: '22,000 mm',
      desc: 'Boxy shoulder-dropped field shell featuring welded chest bellows pockets and articulated elbow creases pressed on heated aluminum forms.',
    },
    '03': {
      code: 'NS-FW26-03 · ANTWERP ARCHIVE',
      temp: '142 °C BOND',
      title: '03 Welded Trouser',
      finish: 'High-Twist Virgin Wool · Zero Side Seam',
      gsm: '310 gsm',
      freq: '18 kHz',
      stitch: '0',
      water: '12,000 mm',
      desc: 'Single-piece wrapped trouser silhouette joined along a rear ultrasonic seam line with bonded knife pleats and internal grip waistband.',
    },
    '04': {
      code: 'NS-FW26-04 · ANTWERP ARCHIVE',
      temp: '146 °C BOND',
      title: '04 Collarless Blazer',
      finish: 'Compressed Double-Face Cashmere Wool',
      gsm: '380 gsm',
      freq: '20 kHz',
      stitch: '0',
      water: '10,000 mm',
      desc: 'Minimalist round-neck jacket sculpted without shoulder padding using differential ultrasonic seam tension along the armhole.',
    },
    '05': {
      code: 'NS-FW26-05 · ANTWERP ARCHIVE',
      temp: '160 °C BOND',
      title: '05 Membrane Shell',
      finish: 'Micro-Porous Polyurethane Laminate',
      gsm: '215 gsm',
      freq: '24 kHz',
      stitch: '0',
      water: '28,000 mm',
      desc: 'Featherweight storm outer layer welded at 24 kHz with micro-perforated underarm acoustic vents and zero external hardware.',
    },
    '06': {
      code: 'NS-FW26-06 · ANTWERP ARCHIVE',
      temp: '138 °C BOND',
      title: '06 Ribless Knit',
      finish: 'Whole-Garment 3D Tubular Merino',
      gsm: '290 gsm',
      freq: '18 kHz',
      stitch: '0',
      water: '8,000 mm',
      desc: 'Continuous knitted tunic formed on flatbed tubular looms with laser-trimmed cuffs and bonded neck stabilization tape.',
    },
    '07': {
      code: 'NS-FW26-07 · ANTWERP ARCHIVE',
      temp: '158 °C BOND',
      title: '07 Storm Cape',
      finish: 'Bonded Coated Cotton Gabardine',
      gsm: '340 gsm',
      freq: '22 kHz',
      stitch: '0',
      water: '24,000 mm',
      desc: 'Wide drape storm poncho anchored by four concealed rare-earth chest clasps and a sculpted upright hood collar.',
    },
  };

  const STORAGE_LIST = 'nostitch_fw26_archive_v1';
  const STORAGE_RSVP = 'nostitch_fw26_rsvp_v1';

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

  // Garment Selector + Keyboard Arrows
  let activeId = '01';
  const garmentTabs = [...document.querySelectorAll('.garment-tab')];
  const gCode = document.getElementById('g-code');
  const gTemp = document.getElementById('g-temp');
  const gTitle = document.getElementById('g-title');
  const gFinish = document.getElementById('g-finish');
  const gGsm = document.getElementById('g-gsm');
  const gFreq = document.getElementById('g-freq');
  const gStitch = document.getElementById('g-stitch');
  const gWater = document.getElementById('g-water');
  const gDesc = document.getElementById('g-desc');

  const selectGarment = (id) => {
    activeId = id;
    const g = GARMENTS[id];
    garmentTabs.forEach((t) => {
      const on = t.dataset.garment === id;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    gCode.textContent = g.code;
    gTemp.textContent = g.temp;
    gTitle.textContent = g.title;
    gFinish.textContent = g.finish;
    gGsm.textContent = g.gsm;
    gFreq.textContent = g.freq;
    gStitch.textContent = g.stitch;
    gWater.textContent = g.water;
    gDesc.textContent = g.desc;
  };

  garmentTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectGarment(tab.dataset.garment));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight'
          ? (idx + 1) % garmentTabs.length
          : (idx - 1 + garmentTabs.length) % garmentTabs.length;
        garmentTabs[nextIdx].focus();
        selectGarment(garmentTabs[nextIdx].dataset.garment);
      }
    });
  });

  // Persistent Archive List Drawer
  const archiveOpen = document.getElementById('archive-open');
  const archiveClose = document.getElementById('archive-close');
  const archiveBackdrop = document.getElementById('archive-backdrop');
  const archiveDrawer = document.getElementById('archive-drawer');
  const archiveCount = document.getElementById('archive-count');
  const archiveListEl = document.getElementById('archive-list');
  const archiveClear = document.getElementById('archive-clear');
  const addArchiveBtn = document.getElementById('add-archive');
  const archiveFeedback = document.getElementById('archive-feedback');

  let archiveIds = [];
  try {
    archiveIds = JSON.parse(localStorage.getItem(STORAGE_LIST) || '[]');
    if (!Array.isArray(archiveIds)) archiveIds = [];
  } catch { archiveIds = []; }

  const saveList = () => {
    try { localStorage.setItem(STORAGE_LIST, JSON.stringify(archiveIds)); } catch {}
  };

  const renderArchive = () => {
    archiveCount.textContent = String(archiveIds.length);
    if (archiveIds.length === 0) {
      archiveListEl.innerHTML = '<p style="margin:0;font-size:14px;color:#9C9C9C;">No garments requested yet. Choose any prototype from 01–07 to add.</p>';
      return;
    }
    archiveListEl.innerHTML = '';
    archiveIds.forEach((id) => {
      const g = GARMENTS[id];
      if (!g) return;
      const row = document.createElement('div');
      row.className = 'archive-item';
      row.innerHTML = `<div><strong>${g.title}</strong><span>${g.gsm} · ${g.freq} weld</span></div>`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'rm-btn';
      rm.textContent = 'Remove';
      rm.addEventListener('click', () => {
        archiveIds = archiveIds.filter((x) => x !== id);
        saveList();
        renderArchive();
      });
      row.appendChild(rm);
      archiveListEl.appendChild(row);
    });
  };

  addArchiveBtn.addEventListener('click', () => {
    if (!archiveIds.includes(activeId)) {
      archiveIds.push(activeId);
      saveList();
      renderArchive();
      archiveFeedback.textContent = `${GARMENTS[activeId].title} added to archive list.`;
    } else {
      archiveFeedback.textContent = `${GARMENTS[activeId].title} is already in your archive list.`;
    }
  });

  archiveClear.addEventListener('click', () => {
    archiveIds = [];
    saveList();
    renderArchive();
  });

  const toggleArchive = (open) => {
    archiveDrawer.hidden = !open;
    if (open) archiveClose.focus();
  };
  archiveOpen.addEventListener('click', () => toggleArchive(true));
  archiveClose.addEventListener('click', () => toggleArchive(false));
  archiveBackdrop.addEventListener('click', () => toggleArchive(false));
  renderArchive();

  // RSVP Form
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpError = document.getElementById('rsvp-error');
  const rsvpDone = document.getElementById('rsvp-done');
  const rsvpSummary = document.getElementById('rsvp-summary');
  const rsvpReset = document.getElementById('rsvp-reset');
  const rsvpName = document.getElementById('rsvp-name');
  const rsvpEmail = document.getElementById('rsvp-email');
  const rsvpSlot = document.getElementById('rsvp-slot');

  const showRsvpDone = (p) => {
    rsvpForm.hidden = true;
    rsvpDone.hidden = false;
    rsvpSummary.textContent = `${p.name} (${p.email}) — ${p.slot} confirmed at Antwerp gallery.`;
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_RSVP) || 'null');
    if (saved && saved.email) showRsvpDone(saved);
  } catch {}

  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = rsvpName.value.trim();
    const email = rsvpEmail.value.trim();
    const slot = rsvpSlot.value;
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      rsvpError.textContent = 'Enter your name and a valid email address.';
      return;
    }
    rsvpError.textContent = '';
    const payload = { name, email, slot };
    try { localStorage.setItem(STORAGE_RSVP, JSON.stringify(payload)); } catch {}
    showRsvpDone(payload);
  });

  rsvpReset.addEventListener('click', () => {
    try { localStorage.removeItem(STORAGE_RSVP); } catch {}
    rsvpDone.hidden = true;
    rsvpForm.hidden = false;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!archiveDrawer.hidden) toggleArchive(false);
      if (!mobileMenu.hidden) setMenu(false);
    }
  });

  // Scroll Reveals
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
