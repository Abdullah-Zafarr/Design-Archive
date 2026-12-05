(() => {
  const COHORTS = {
    spring: {
      title: 'Spring Cedar',
      season: 'APRIL 14 – 21',
      availability: '4 rooms open · JPY 240,000',
      price: 240000,
      note: 'Morning mist over the cedar veranda, hand-whisked Uji tea at 06:00, and unhurried stillness around the dry moss basin.',
      bells: [
        ['05:30', 'First bronze bell and cold spring wash'],
        ['06:15', 'Seated breath in the cedar hall'],
        ['12:00', 'Silent shojin broth and sesame rice'],
        ['16:30', 'Origami study and ink brush notes'],
        ['20:45', 'Lantern walk and final ember gong'],
      ],
    },
    autumn: {
      title: 'Autumn Maple',
      season: 'NOVEMBER 08 – 15',
      availability: '2 rooms open · JPY 265,000',
      price: 265000,
      note: 'Crisp crimson maple courtyard walks, roasted hojicha service, and evening charcoal brazier sittings.',
      bells: [
        ['05:45', 'Copper bell and warm ginger infusion'],
        ['06:30', 'Courtyard breath facing Higashiyama'],
        ['12:15', 'Chestnut rice and mountain root broth'],
        ['16:00', 'Gold-leaf paper folding workshop'],
        ['20:30', 'Silent lantern corridor reflection'],
      ],
    },
    winter: {
      title: 'Winter Snow',
      season: 'JANUARY 18 – 25',
      availability: '6 rooms open · JPY 230,000',
      price: 230000,
      note: 'Deep snowfall hush across tatami halls, cedar soaking bath at dusk, and prolonged silent contemplation.',
      bells: [
        ['06:00', 'Snow bell and hot spring tea'],
        ['06:45', 'Hearth breath and seated posture'],
        ['12:00', 'Simmered yuba and roasted sesame'],
        ['15:45', 'Echizen washi calligraphy hour'],
        ['20:00', 'Hinoki soaking tub and ember rest'],
      ],
    },
  };

  const STORAGE_SATCHEL = 'hush_satchel_v1';
  const STORAGE_DRAFT = 'hush_inquiry_draft_v1';

  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  }, { passive: true });

  menuToggle.addEventListener('click', () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Roving cohort tablist
  let activeCohort = 'spring';
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const cohortSeason = document.getElementById('cohortSeason');
  const cohortAvailability = document.getElementById('cohortAvailability');
  const cohortNote = document.getElementById('cohortNote');
  const bellLedger = document.getElementById('bellLedger');
  const satchelLive = document.getElementById('satchelLive');

  function selectCohort(key) {
    const data = COHORTS[key];
    if (!data) return;
    activeCohort = key;
    tabs.forEach((t) => {
      const sel = t.dataset.cohort === key;
      t.classList.toggle('is-selected', sel);
      t.setAttribute('aria-selected', String(sel));
      t.tabIndex = sel ? 0 : -1;
    });
    cohortSeason.textContent = data.season;
    cohortAvailability.textContent = data.availability;
    cohortNote.textContent = data.note;
    bellLedger.innerHTML = data.bells.map(([time, desc]) =>
      `<div class="bell-row"><dt>${time}</dt><dd>${desc}</dd></div>`
    ).join('');
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectCohort(tab.dataset.cohort));
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== -1) {
        e.preventDefault();
        tabs[next].focus();
        selectCohort(tabs[next].dataset.cohort);
      }
    });
  });

  // Wall-clock Date.now() 4-4-6-2 breath pacer
  const PHASES = [
    { name: 'Inhale', ms: 4000 },
    { name: 'Hold', ms: 4000 },
    { name: 'Exhale', ms: 6000 },
    { name: 'Rest', ms: 2000 },
  ];
  const TOTAL_CYCLE = 16000;
  const CIRC = 2 * Math.PI * 84;
  const pacerCircle = document.getElementById('pacerCircle');
  const pacerPhase = document.getElementById('pacerPhase');
  const pacerSeconds = document.getElementById('pacerSeconds');
  const pacerCycles = document.getElementById('pacerCycles');
  const pacerToggle = document.getElementById('pacerToggle');
  const pacerReset = document.getElementById('pacerReset');

  let pacerRunning = false;
  let pacerStart = 0;
  let pacerElapsedOffset = 0;
  let rafId = 0;

  function renderPacer() {
    const now = pacerRunning ? Date.now() - pacerStart + pacerElapsedOffset : pacerElapsedOffset;
    const cycleCount = Math.floor(now / TOTAL_CYCLE);
    let pos = now % TOTAL_CYCLE;
    let phase = PHASES[0];
    for (const p of PHASES) {
      if (pos < p.ms) {
        phase = p;
        break;
      }
      pos -= p.ms;
    }
    const rem = (phase.ms - pos) / 1000;
    const frac = (now % TOTAL_CYCLE) / TOTAL_CYCLE;
    pacerPhase.textContent = pacerRunning || pacerElapsedOffset > 0 ? phase.name : 'Ready';
    pacerSeconds.textContent = rem.toFixed(1).padStart(4, '0');
    pacerCycles.textContent = `${cycleCount} ${cycleCount === 1 ? 'cycle' : 'cycles'}`;
    pacerCircle.style.strokeDashoffset = String(CIRC * (1 - frac));
    if (pacerRunning) rafId = requestAnimationFrame(renderPacer);
  }

  pacerToggle.addEventListener('click', () => {
    if (!pacerRunning) {
      pacerStart = Date.now();
      pacerRunning = true;
      pacerToggle.textContent = 'Pause';
      rafId = requestAnimationFrame(renderPacer);
    } else {
      pacerElapsedOffset += Date.now() - pacerStart;
      pacerRunning = false;
      pacerToggle.textContent = 'Resume';
      cancelAnimationFrame(rafId);
      renderPacer();
    }
  });

  pacerReset.addEventListener('click', () => {
    pacerRunning = false;
    pacerElapsedOffset = 0;
    cancelAnimationFrame(rafId);
    pacerToggle.textContent = 'Start cycle';
    pacerPhase.textContent = 'Ready';
    pacerSeconds.textContent = '04.0';
    pacerCycles.textContent = '0 cycles';
    pacerCircle.style.strokeDashoffset = String(CIRC);
  });

  document.addEventListener('visibilitychange', () => {
    if (pacerRunning && !document.hidden) renderPacer();
  });

  // Persistent Satchel Drawer
  const openBagBtn = document.getElementById('openBagBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const satchelDrawer = document.getElementById('satchelDrawer');
  const drawerBody = document.getElementById('drawerBody');
  const drawerTotal = document.getElementById('drawerTotal');
  const bagCountBadge = document.getElementById('bagCountBadge');
  const addCohortBtn = document.getElementById('addCohortBtn');
  const proceedInquiryBtn = document.getElementById('proceedInquiryBtn');
  let lastTrigger = null;

  function loadSatchel() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_SATCHEL) || '[]');
    } catch {
      return [];
    }
  }

  function saveSatchel(items) {
    try {
      localStorage.setItem(STORAGE_SATCHEL, JSON.stringify(items));
    } catch {}
    renderSatchel();
  }

  function renderSatchel() {
    const items = loadSatchel();
    const qty = items.reduce((sum, i) => sum + i.qty, 0);
    bagCountBadge.textContent = String(qty);
    bagCountBadge.hidden = qty === 0;

    if (items.length === 0) {
      drawerBody.innerHTML = '<p style="opacity:0.75">Your retreat satchel is empty. Select a cohort to hold dates.</p>';
      drawerTotal.textContent = 'JPY 0';
      return;
    }

    let total = 0;
    drawerBody.innerHTML = items.map((item) => {
      total += item.price * item.qty;
      return `
        <div class="drawer-item">
          <div>
            <strong>${item.title}</strong>
            <div style="font-size:12px;opacity:0.75">${item.season}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <button class="icon-btn" data-qty="${item.key}:-1" type="button" aria-label="Decrease guests">−</button>
            <span style="font-family:var(--font-mono);font-variant-numeric:tabular-nums">${item.qty}</span>
            <button class="icon-btn" data-qty="${item.key}:1" type="button" aria-label="Increase guests">+</button>
          </div>
        </div>`;
    }).join('');
    drawerTotal.textContent = `JPY ${total.toLocaleString('en-US')}`;

    drawerBody.querySelectorAll('[data-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, delta] = btn.dataset.qty.split(':');
        const next = loadSatchel()
          .map((it) => it.key === k ? { ...it, qty: it.qty + Number(delta) } : it)
          .filter((it) => it.qty > 0);
        saveSatchel(next);
      });
    });
  }

  function openDrawer(trigger) {
    lastTrigger = trigger;
    drawerBackdrop.hidden = false;
    satchelDrawer.hidden = false;
    closeDrawerBtn.focus();
  }

  function closeDrawer() {
    drawerBackdrop.hidden = true;
    satchelDrawer.hidden = true;
    lastTrigger?.focus();
  }

  addCohortBtn.addEventListener('click', () => {
    const data = COHORTS[activeCohort];
    const items = loadSatchel();
    const existing = items.find((i) => i.key === activeCohort);
    if (existing) existing.qty += 1;
    else items.push({ key: activeCohort, title: data.title, season: data.season, price: data.price, qty: 1 });
    saveSatchel(items);
    satchelLive.textContent = `${data.title} held in satchel.`;
  });

  openBagBtn.addEventListener('click', () => openDrawer(openBagBtn));
  closeDrawerBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);
  proceedInquiryBtn.addEventListener('click', () => {
    closeDrawer();
    document.getElementById('reserve').scrollIntoView({ behavior: 'smooth' });
  });

  // Detail & Search Modals
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModalBtn');

  function openModal(title, html, trigger) {
    lastTrigger = trigger;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
    closeModalBtn.focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    lastTrigger?.focus();
  }

  document.getElementById('openDetailModal').addEventListener('click', (e) => {
    openModal(
      'Echizen Gold-Leaf Study',
      '<p style="margin:14px 0 0;opacity:0.84">Hand-beaten gold leaf pressed onto 120 gsm kozo paper. Each guest folds one crane on the fourth afternoon of silence.</p><img src="assets/heron-fold-detail.jpg" alt="Close-up of golden origami paper folds" />',
      e.currentTarget
    );
  });

  document.getElementById('searchToggle').addEventListener('click', (e) => {
    openModal(
      'Sanctuary Index',
      `<div class="search-list">
        <a class="search-link" href="#silence"><span>01 / Seven-Day Cadence & Breath Pacer</span><span>→</span></a>
        <a class="search-link" href="#sanctuary"><span>02 / Kyoto Sanctuary Ledger</span><span>→</span></a>
        <a class="search-link" href="#reserve"><span>03 / Private Sitting Request</span><span>→</span></a>
      </div>`,
      e.currentTarget
    );
    modalBody.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeModal));
  });

  closeModalBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!satchelDrawer.hidden) closeDrawer();
      if (!modalBackdrop.hidden) closeModal();
    }
  });

  // Form validation & draft persistence
  const form = document.getElementById('retreatForm');
  const formConfirm = document.getElementById('formConfirm');
  const formError = document.getElementById('formError');
  const guestName = document.getElementById('guestName');
  const guestEmail = document.getElementById('guestEmail');
  const guestCohort = document.getElementById('guestCohort');
  const guestNotes = document.getElementById('guestNotes');

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_DRAFT) || '{}');
    if (saved.name) guestName.value = saved.name;
    if (saved.email) guestEmail.value = saved.email;
    if (saved.cohort) guestCohort.value = saved.cohort;
    if (saved.notes) guestNotes.value = saved.notes;
  } catch {}

  [guestName, guestEmail, guestCohort, guestNotes].forEach((el) => {
    el.addEventListener('input', () => {
      try {
        localStorage.setItem(STORAGE_DRAFT, JSON.stringify({
          name: guestName.value,
          email: guestEmail.value,
          cohort: guestCohort.value,
          notes: guestNotes.value,
        }));
      } catch {}
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = guestName.value.trim();
    const email = guestEmail.value.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formError.textContent = 'Enter your name and a valid email address.';
      formError.hidden = false;
      return;
    }
    formError.hidden = true;
    document.getElementById('confirmName').textContent = name;
    document.getElementById('confirmDetails').textContent = `${guestCohort.value} · Confirmation copy queued for ${email}.`;
    form.hidden = true;
    formConfirm.hidden = false;
  });

  document.getElementById('printSlipBtn').addEventListener('click', () => window.print());
  document.getElementById('resetFormBtn').addEventListener('click', () => {
    form.reset();
    formConfirm.hidden = true;
    form.hidden = false;
    try { localStorage.removeItem(STORAGE_DRAFT); } catch {}
  });

  // Scroll-spy & reveals
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

  const navLinks = [...document.querySelectorAll('.main-nav a')];
  const spyObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === id));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  ['top', 'silence', 'sanctuary', 'reserve', 'footer'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spyObs.observe(el);
  });

  renderSatchel();
})();
