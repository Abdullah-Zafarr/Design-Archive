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

})();
