(() => {
  'use strict';

  const DISPATCHES = [
    {
      plate: 'PLATE 01',
      kicker: 'NIGHT ARCHITECTURE / 12 MIN READ',
      title: 'Sodium Vapor and Brutalist Courtyards',
      author: 'By Lukas Brenner / Recorded 02:40 CET',
      paragraphs: [
        'Low-pressure sodium lamps emit an almost monochromatic 589-nanometer amber glow that collapses color nuance into sharp planes of shadow and concrete grain.',
        'Across post-war utility depots in Berlin-Mitte, sound architects repurposed turbine halls whose bare reinforced ribs decay low frequencies evenly across thirty-meter spans.'
      ],
      specs: [
        { label: 'Location', value: 'Berlin-Mitte' },
        { label: 'Spectrum', value: '589 nm Amber' },
        { label: 'Decay RT60', value: '2.4 sec' }
      ]
    },
    {
      plate: 'PLATE 02',
      kicker: 'SOUND SYSTEMS / 10 MIN READ',
      title: 'Horn-Loaded Cabinets at 28 Hertz',
      author: 'By Kenji Takahashi / Recorded 01:15 JST',
      paragraphs: [
        'Tucked down six concrete steps off Yasukuni-dori, twelve-layer Finnish birch horns fill a twenty-seat room with tactile sub-bass without driving tweeters into fatigue.',
        'Owners adjust crossover slopes by ear between pressings, favoring warm 1970s discrete transistors over modern Class-D switching amplifiers.'
      ],
      specs: [
        { label: 'Location', value: 'Shinjuku, Tokyo' },
        { label: 'Crossover', value: '28 Hz - 18 kHz' },
        { label: 'Wood Stock', value: '18 mm Birch' }
      ]
    },
    {
      plate: 'PLATE 03',
      kicker: 'VISUAL CULTURE / 08 MIN READ',
      title: 'Cyanotype Photograms Under Blacklight',
      author: 'By Mara Solberg / Recorded 23:50 GMT',
      paragraphs: [
        'Working directly on light-sensitive ferric paper in a windowless Deptford cellar, printmakers expose pressed nocturnal iris stems under ultraviolet tubes for eleven minutes.',
        'A second pass through a single-drum risograph layers fluorescent vermilion veins across the deep Prussian-blue contact silhouette.'
      ],
      specs: [
        { label: 'Location', value: 'Deptford, London' },
        { label: 'Exposure', value: '11 min UV-A' },
        { label: 'Overprint', value: 'Spot Vermilion' }
      ]
    },
    {
      plate: 'PLATE 04',
      kicker: 'LATE PRESS / 07 MIN READ',
      title: '03:00 AM Broadsheets and Night Editions',
      author: 'By Bram Vermeer / Recorded 03:05 CET',
      paragraphs: [
        'While commuter presses wrap morning dailies, three Rotterdam collectives ink single-fold broadsheets tracking dockyard gigs, radio schedules, and essays.',
        'Printed in runs of 400 on uncoated newsprint, copies reach coffee counters and late-shift bakeries before sunrise.'
      ],
      specs: [
        { label: 'Location', value: 'Rotterdam' },
        { label: 'Print Run', value: '400 Copies' },
        { label: 'Press Time', value: '02:30 - 04:00' }
      ]
    },
    {
      plate: 'PLATE 05',
      kicker: 'SOUND SYSTEMS / 09 MIN READ',
      title: 'Cassette Delays in Abandoned Radio Booths',
      author: 'By Fiona MacLeod / Recorded 00:45 GMT',
      paragraphs: [
        'Using modified four-track chrome cassettes spliced into four-second physical loops, field artists capture harbor wind and transformer hum along the Clyde.',
        'Each pass degrades upper harmonics organically, leaving a velvet pulse suited to late-night broadcast beds.'
      ],
      specs: [
        { label: 'Location', value: 'Clydebank, Glasgow' },
        { label: 'Tape Speed', value: '3.75 ips' },
        { label: 'Loop Span', value: '4.2 sec' }
      ]
    },
    {
      plate: 'PLATE 06',
      kicker: 'VISUAL CULTURE / 11 MIN READ',
      title: 'Kinetic Type in Late-Night Cinema Trailers',
      author: 'By Claire Moreau / Recorded 01:55 CET',
      paragraphs: [
        'Between 1968 and 1984, repertory midnight houses commissioned condensed grotesque title cards inked directly onto 35mm leader.',
        'Tight letterspacing and stark black-on-red contrast turned lobby broadsheets into visual overtures before the projector struck.'
      ],
      specs: [
        { label: 'Location', value: 'Quartier Latin, Paris' },
        { label: 'Gauge', value: '35 mm Optical' },
        { label: 'Frame Rate', value: '24 fps' }
      ]
    }
  ];

  const TRACKS = [
    {
      title: '01 / Sub-Bass Concrete',
      meta: 'BERLIN / 55 HZ FUNDAMENTAL / 04:12',
      carrier: 55.0,
      harmonic: 110.0,
      cutoff: 340,
      drift: 0.18
    },
    {
      title: '02 / Sodium Vapor Rain',
      meta: 'TOKYO / 73.4 HZ FUNDAMENTAL / 06:48',
      carrier: 73.4,
      harmonic: 146.8,
      cutoff: 520,
      drift: 0.24
    },
    {
      title: '03 / Tape Loop Choir',
      meta: 'LONDON / 65.4 HZ FUNDAMENTAL / 05:15',
      carrier: 65.4,
      harmonic: 196.0,
      cutoff: 430,
      drift: 0.14
    },
    {
      title: '04 / Harbor Foghorn Study',
      meta: 'ROTTERDAM / 49.0 HZ FUNDAMENTAL / 07:04',
      carrier: 49.0,
      harmonic: 98.0,
      cutoff: 280,
      drift: 0.11
    }
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const announcer = document.getElementById('live-announcer');

  function announce(msg) {
    if (announcer) announcer.textContent = msg;
  }

  /* ---------------------------------------------------------
     1. Header Scroll Condensation
     --------------------------------------------------------- */
  const header = document.getElementById('site-header');
  function syncHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  /* ---------------------------------------------------------
     2. Navigation Drawer
     --------------------------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  let lastTrigger = null;

  function openDrawer() {
    if (!drawer || !drawerBackdrop) return;
    lastTrigger = document.activeElement;
    drawerBackdrop.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    drawer.classList.add('is-open');
    menuToggle?.setAttribute('aria-expanded', 'true');
    drawerClose?.focus();
  }

  function closeDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (lastTrigger instanceof HTMLElement) lastTrigger.focus();
  }

  menuToggle?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  /* ---------------------------------------------------------
     3. Scroll Reveals
     --------------------------------------------------------- */
  const revealEls = [...document.querySelectorAll('.reveal')];
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------------------------------------------------------
     4. Dispatches Filter, Search & Show-All Toggle
     --------------------------------------------------------- */
  const filterTabs = [...document.querySelectorAll('.filter-tab')];
  const cards = [...document.querySelectorAll('.dispatch-card')];
  const searchInput = document.getElementById('dispatch-search');
  const dispatchCount = document.getElementById('dispatch-count');
  const dispatchEmpty = document.getElementById('dispatch-empty');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const toggleAllBtn = document.getElementById('toggle-all-dispatches');

  let activeCategory = 'all';
  let showAll = false;

  function applyDispatchFilters() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const isFiltering = activeCategory !== 'all' || query.length > 0;
    let visibleCount = 0;

    cards.forEach((card) => {
      const cat = card.dataset.category || '';
      const text = card.textContent?.toLowerCase() || '';
      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const matchesQuery = !query || text.includes(query);
      const isExtra = card.classList.contains('is-extra');
      const allowedByLimit = isFiltering || showAll || !isExtra;
      const visible = matchesCat && matchesQuery && allowedByLimit;

      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (dispatchCount) {
      dispatchCount.textContent = String(visibleCount).padStart(2, '0');
    }
    if (dispatchEmpty) {
      dispatchEmpty.hidden = visibleCount > 0;
    }
    if (toggleAllBtn) {
      toggleAllBtn.hidden = isFiltering;
      toggleAllBtn.textContent = showAll ? 'Show Featured Four' : 'View All Six Dispatches';
      toggleAllBtn.setAttribute('aria-expanded', String(showAll));
    }
  }

  function setCategory(cat) {
    activeCategory = cat;
    filterTabs.forEach((tab) => {
      const selected = tab.dataset.filter === cat;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
    applyDispatchFilters();
  }

  filterTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => setCategory(tab.dataset.filter || 'all'));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = e.key === 'ArrowRight'
          ? filterTabs[(idx + 1) % filterTabs.length]
          : filterTabs[(idx - 1 + filterTabs.length) % filterTabs.length];
        next.focus();
        setCategory(next.dataset.filter || 'all');
      }
    });
  });

  document.querySelectorAll('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const cat = link.getAttribute('data-filter-jump');
      if (cat) setCategory(cat);
    });
  });

  searchInput?.addEventListener('input', applyDispatchFilters);
  toggleAllBtn?.addEventListener('click', () => {
    showAll = !showAll;
    applyDispatchFilters();
  });
  resetFiltersBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    setCategory('all');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'SELECT') {
      e.preventDefault();
      searchInput?.focus();
    }
    if (e.key === 'Escape') {
      if (drawer?.classList.contains('is-open')) closeDrawer();
      if (readerModal && !readerModal.hidden) closeReader();
    }
  });

  applyDispatchFilters();

  /* ---------------------------------------------------------
     5. Dispatch Reader Modal
     --------------------------------------------------------- */
  const readerModal = document.getElementById('reader-modal');
  const readerBackdrop = document.getElementById('reader-backdrop');
  const readerClose = document.getElementById('reader-close');
  const readerPlate = document.getElementById('reader-plate');
  const readerMeta = document.getElementById('reader-meta');
  const readerTitle = document.getElementById('reader-title');
  const readerAuthor = document.getElementById('reader-author');
  const readerCopy = document.getElementById('reader-copy');
  const readerSpecs = document.getElementById('reader-specs');
  let modalTrigger = null;

  function openReader(id) {
    const item = DISPATCHES[id];
    if (!item || !readerModal || !readerBackdrop) return;
    modalTrigger = document.activeElement;
    if (readerPlate) readerPlate.textContent = item.plate;
    if (readerMeta) readerMeta.textContent = item.kicker;
    if (readerTitle) readerTitle.textContent = item.title;
    if (readerAuthor) readerAuthor.textContent = item.author;
    if (readerCopy) {
      readerCopy.innerHTML = item.paragraphs.map((p) => `<p>${p}</p>`).join('');
    }
    if (readerSpecs) {
      readerSpecs.innerHTML = item.specs
        .map((s) => `<div><dt>${s.label}</dt><dd>${s.value}</dd></div>`)
        .join('');
    }
    readerBackdrop.hidden = false;
    readerModal.hidden = false;
    readerClose?.focus();
  }

  function closeReader() {
    if (!readerModal || !readerBackdrop) return;
    readerModal.hidden = true;
    readerBackdrop.hidden = true;
    if (modalTrigger instanceof HTMLElement) modalTrigger.focus();
  }

  document.querySelectorAll('[data-open-dispatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-open-dispatch'));
      openReader(id);
    });
  });
  readerClose?.addEventListener('click', closeReader);
  readerBackdrop?.addEventListener('click', closeReader);

  /* ---------------------------------------------------------
     6. Night Sound Index — Web Audio Drone Synthesizer
     --------------------------------------------------------- */
  const trackRows = [...document.querySelectorAll('.track-row')];
  const playBtn = document.getElementById('sound-play-btn');
  const btnLabel = document.getElementById('sound-btn-label');
  const stateLabel = document.getElementById('sound-state-label');
  const nowTitle = document.getElementById('sound-now-title');
  const nowMeta = document.getElementById('sound-now-meta');
  const specCarrier = document.getElementById('spec-carrier');
  const specHarmonic = document.getElementById('spec-harmonic');
  const specFilter = document.getElementById('spec-filter');
  const specDrift = document.getElementById('spec-drift');
  const playerPanel = document.querySelector('.sound-player-panel');
  const scopeBars = [...document.querySelectorAll('#scope-bars span')];

  let activeTrack = 0;
  let isPlaying = false;
  let audioCtx = null;
  let oscMain = null;
  let oscHarm = null;
  let lfoOsc = null;
  let filterNode = null;
  let masterGain = null;
  let scopeTimer = null;

  function updateTrackUI(idx) {
    const t = TRACKS[idx];
    if (!t) return;
    if (nowTitle) nowTitle.textContent = t.title;
    if (nowMeta) nowMeta.textContent = t.meta;
    if (specCarrier) specCarrier.textContent = `${t.carrier.toFixed(1)} Hz`;
    if (specHarmonic) specHarmonic.textContent = `${t.harmonic.toFixed(1)} Hz`;
    if (specFilter) specFilter.textContent = `${t.cutoff} Hz`;
    if (specDrift) specDrift.textContent = `${t.drift.toFixed(2)} Hz`;

    trackRows.forEach((row, i) => {
      const active = i === idx;
      row.classList.toggle('is-active', active);
      row.setAttribute('aria-checked', String(active));
    });
  }

  function startScopeAnimation() {
    if (prefersReducedMotion) return;
    stopScopeAnimation();
    scopeTimer = window.setInterval(() => {
      scopeBars.forEach((bar, i) => {
        const wave = 24 + Math.abs(Math.sin(Date.now() * 0.004 + i * 0.45)) * 68;
        bar.style.height = `${Math.round(wave)}%`;
      });
    }, 120);
  }

  function stopScopeAnimation() {
    if (scopeTimer) {
      clearInterval(scopeTimer);
      scopeTimer = null;
    }
    scopeBars.forEach((bar, i) => {
      bar.style.height = `${18 + ((i * 7) % 24)}%`;
    });
  }

  function startAudio() {
    const t = TRACKS[activeTrack];
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;

    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    stopAudioNodes();

    oscMain = audioCtx.createOscillator();
    oscHarm = audioCtx.createOscillator();
    lfoOsc = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    filterNode = audioCtx.createBiquadFilter();
    masterGain = audioCtx.createGain();

    oscMain.type = 'sawtooth';
    oscMain.frequency.value = t.carrier;
    oscHarm.type = 'triangle';
    oscHarm.frequency.value = t.harmonic;

    lfoOsc.type = 'sine';
    lfoOsc.frequency.value = t.drift;
    lfoGain.gain.value = 45;

    filterNode.type = 'lowpass';
    filterNode.frequency.value = t.cutoff;
    filterNode.Q.value = 3.2;

    masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.35);

    lfoOsc.connect(lfoGain);
    lfoGain.connect(filterNode.frequency);
    oscMain.connect(filterNode);
    oscHarm.connect(filterNode);
    filterNode.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    oscMain.start();
    oscHarm.start();
    lfoOsc.start();
  }

  function stopAudioNodes() {
    try {
      oscMain?.stop();
      oscHarm?.stop();
      lfoOsc?.stop();
    } catch {}
    oscMain = null;
    oscHarm = null;
    lfoOsc = null;
  }

  function setPlaying(next) {
    isPlaying = next;
    playerPanel?.classList.toggle('is-playing', isPlaying);
    playBtn?.setAttribute('aria-pressed', String(isPlaying));
    if (btnLabel) btnLabel.textContent = isPlaying ? 'Mute Signal' : 'Play Signal';
    if (stateLabel) stateLabel.textContent = isPlaying ? 'SIGNAL ACTIVE' : 'SIGNAL STANDBY';

    if (isPlaying) {
      startAudio();
      startScopeAnimation();
      announce(`Playing ${TRACKS[activeTrack].title}`);
    } else {
      stopAudioNodes();
      stopScopeAnimation();
      announce('Signal muted');
    }
  }

  playBtn?.addEventListener('click', () => setPlaying(!isPlaying));

  trackRows.forEach((row) => {
    row.addEventListener('click', () => {
      activeTrack = Number(row.dataset.trackIndex || 0);
      updateTrackUI(activeTrack);
      if (isPlaying) startAudio();
    });
  });

  updateTrackUI(0);
  stopScopeAnimation();

  /* ---------------------------------------------------------
     7. Print Edition Reservation Form
     --------------------------------------------------------- */
  const reserveForm = document.getElementById('reserve-form');
  const emailInput = document.getElementById('reader-email');
  const editionSelect = document.getElementById('edition-select');
  const formError = document.getElementById('form-error');
  const confirmation = document.getElementById('reserve-confirmation');
  const confirmCode = document.getElementById('confirm-code');
  const confirmDetail = document.getElementById('confirm-detail');
  const reserveReset = document.getElementById('reserve-reset');

  function showReservation(ref, editionText, email) {
    if (!reserveForm || !confirmation) return;
    reserveForm.hidden = true;
    confirmation.hidden = false;
    if (confirmCode) confirmCode.textContent = ref;
    if (confirmDetail) {
      confirmDetail.textContent = `Reserved ${editionText} for ${email}. Dispatch notification opens October 14.`;
    }
  }

  try {
    const saved = localStorage.getItem('nocturne_issue04_reservation');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed?.ref && parsed?.email && parsed?.edition) {
        showReservation(parsed.ref, parsed.edition, parsed.email);
      }
    }
  } catch {}

  reserveForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = (emailInput?.value || '').trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      if (formError) formError.hidden = false;
      emailInput?.focus();
      return;
    }
    if (formError) formError.hidden = true;
    const editionText = editionSelect?.options[editionSelect.selectedIndex]?.text || 'Softcover Issue 04';
    const ref = `REF NOC-04-${String(Math.floor(1000 + Math.random() * 8999))}`;
    try {
      localStorage.setItem('nocturne_issue04_reservation', JSON.stringify({ ref, edition: editionText, email }));
    } catch {}
    showReservation(ref, editionText, email);
    announce(`Reservation confirmed with ${ref}`);
  });

  reserveReset?.addEventListener('click', () => {
    try { localStorage.removeItem('nocturne_issue04_reservation'); } catch {}
    if (confirmation) confirmation.hidden = true;
    if (reserveForm) reserveForm.hidden = false;
    if (emailInput) emailInput.value = '';
    emailInput?.focus();
  });
})();
