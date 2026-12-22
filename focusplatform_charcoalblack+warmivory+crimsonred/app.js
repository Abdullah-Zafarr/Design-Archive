(() => {
  'use strict';

  const STORAGE_KEYS = {
    stats: 'gif_timer_stats_v1',
    rituals: 'gif_rituals_v1',
    brief: 'gif_brief_email_v1',
  };

  /* ── Data ─────────────────────────────────────────────────── */
  const HERO_SLIDES = [
    {
      kicker: 'A GUIDE TO',
      line1: 'GET IN',
      line2: 'THE',
      serif: 'FLOW',
      subhead: 'Build focus, cut distractions, and do your best work.',
      ctaLabel: 'EXPLORE',
      ctaHref: '#tools',
    },
    {
      kicker: 'DEEP SESSIONS',
      line1: 'WORK',
      line2: 'MUCH',
      serif: 'DEEPER',
      subhead: 'Anchor long blocks to wall-clock time and log every finished sprint.',
      ctaLabel: 'OPEN TIMER',
      ctaHref: '#tools',
    },
    {
      kicker: 'DAILY SYSTEM',
      line1: 'STAY IN',
      line2: 'THE',
      serif: 'FLOW',
      subhead: 'Run five repeatable rituals before opening messages or news feeds.',
      ctaLabel: 'BUILD ROUTINE',
      ctaHref: '#routine',
    },
  ];

  const TIMER_PRESETS = {
    deep: { label: 'Deep block', minutes: 50 },
    pomodoro: { label: 'Pomodoro', minutes: 25 },
    sprint: { label: 'Sprint', minutes: 15 },
    break: { label: 'Break', minutes: 5 },
  };

  const DEFAULT_RITUALS = [
    { id: 'r1', title: 'Clear desk and silence phone', category: 'Morning', minutes: 5, done: false },
    { id: 'r2', title: 'Write the single daily outcome', category: 'Morning', minutes: 5, done: false },
    { id: 'r3', title: 'Block 90 minutes before inbox', category: 'Deep Work', minutes: 90, done: false },
    { id: 'r4', title: 'Close chat and batch replies', category: 'Deep Work', minutes: 15, done: false },
    { id: 'r5', title: 'Log tomorrow’s first task', category: 'Reset', minutes: 10, done: false },
  ];

  const GUIDES = {
    audit: {
      kicker: 'Field guide 01',
      title: 'Notification Audit',
      lead: 'Strip every non-human alert across phone and desktop in twelve minutes so attention stays intact.',
      steps: [
        'Open phone settings and disable every badge count except phone calls and calendar reminders.',
        'Turn off promotional, news, social, and delivery alerts across all browsers and apps.',
        'Move work chat to manual check windows: late morning and late afternoon only.',
        'Enable grayscale or a bare home screen inside your focus mode schedule.',
        'Allow direct calls from two emergency contacts so urgent issues still break through.',
        'Test one full work block tomorrow and note how many times you reached for the screen.',
      ],
    },
    'block-map': {
      kicker: 'Field guide 02',
      title: '90-Minute Block Map',
      lead: 'Divide one high-value deliverable across warm-up, deep middle, and clean wrap notes.',
      steps: [
        'Minute 0 to 5: Write one concrete finish line at the top of your scratchpad.',
        'Minute 5 to 15: Open only the files needed for this task and close unrelated tabs.',
        'Minute 15 to 70: Work on the core problem without checking messages or secondary links.',
        'Minute 70 to 80: Check output quality and fix glaring gaps before losing context.',
        'Minute 80 to 90: Save state, record the next immediate step, and step away from the desk.',
      ],
    },
    'desk-reset': {
      kicker: 'Field guide 03',
      title: 'Desk Reset Protocol',
      lead: 'Close every open loop in ten minutes at the end of the day so tomorrow starts on the right file.',
      steps: [
        'Clear cups, loose paper, and extra cables so only primary tools remain on the surface.',
        'Write down the single task that matters most tomorrow and leave its document open.',
        'Archive processed inbox threads into action or reference folders; do not leave half-reads.',
        'Power down notifications and put the phone charger outside arm’s reach for the evening.',
      ],
    },
  };

  const SEARCH_ITEMS = [
    { title: 'Focus Sprint Timer', desc: 'Wall-clock countdown with presets and session log', kind: 'Tool', action: () => scrollToHash('#tools') },
    { title: 'Deep 50m preset', desc: 'Extended uninterrupted work block', kind: 'Timer', action: () => { selectPreset('deep'); scrollToHash('#tools'); } },
    { title: 'Pomodoro 25m preset', desc: 'Standard twenty-five minute focus block', kind: 'Timer', action: () => { selectPreset('pomodoro'); scrollToHash('#tools'); } },
    { title: 'Daily Focus Routine', desc: 'Checklist of five baseline habits with local save', kind: 'Routine', action: () => scrollToHash('#routine') },
    { title: 'Notification Audit', desc: 'Strip non-human alerts in twelve minutes', kind: 'Guide', action: () => openGuide('audit') },
    { title: '90-Minute Block Map', desc: 'Structure warm-up, deep middle, and wrap notes', kind: 'Guide', action: () => openGuide('block-map') },
    { title: 'Desk Reset Protocol', desc: 'Ten-minute end-of-day shutdown sequence', kind: 'Guide', action: () => openGuide('desk-reset') },
    { title: 'Weekly Focus Brief', desc: 'Sunday experiment signup preview', kind: 'Brief', action: () => scrollToHash('#resources') },
  ];

  /* ── Safe Storage ─────────────────────────────────────────── */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota errors */
    }
  }

  function scrollToHash(hash) {
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ── Header scroll state ──────────────────────────────────── */
  const header = document.getElementById('site-header');
  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  /* ── Hero Slider ──────────────────────────────────────────── */
  let activeSlide = 0;
  const heroKicker = document.getElementById('hero-kicker');
  const heroLine1 = document.getElementById('hero-line-1');
  const heroLine2 = document.getElementById('hero-line-2');
  const heroLineSerif = document.getElementById('hero-line-serif');
  const heroSubhead = document.getElementById('hero-subhead');
  const heroCta = document.getElementById('hero-cta');
  const heroCtaLabel = document.getElementById('hero-cta-label');
  const heroCounter = document.getElementById('hero-counter');
  const heroProgressbar = document.getElementById('hero-progressbar');
  const heroTrackFill = document.getElementById('hero-track-fill');
  const railTabs = Array.from(document.querySelectorAll('.rail-item'));

  function setSlide(index) {
    activeSlide = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    const s = HERO_SLIDES[activeSlide];
    if (heroKicker) heroKicker.textContent = s.kicker;
    if (heroLine1) heroLine1.textContent = s.line1;
    if (heroLine2) heroLine2.textContent = s.line2;
    if (heroLineSerif) heroLineSerif.textContent = s.serif;
    if (heroSubhead) heroSubhead.textContent = s.subhead;
    if (heroCta) heroCta.setAttribute('href', s.ctaHref);
    if (heroCtaLabel) heroCtaLabel.textContent = s.ctaLabel;
    if (heroCounter) heroCounter.textContent = `${String(activeSlide + 1).padStart(2, '0')} / 0${HERO_SLIDES.length}`;
    if (heroProgressbar) heroProgressbar.setAttribute('aria-valuenow', String(activeSlide + 1));
    if (heroTrackFill) heroTrackFill.style.transform = `scaleX(${(activeSlide + 1) / HERO_SLIDES.length})`;

    railTabs.forEach((tab, i) => {
      const active = i === activeSlide;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  railTabs.forEach((tab) => {
    tab.addEventListener('click', () => setSlide(Number(tab.dataset.slide || 0)));
  });
  document.getElementById('hero-prev')?.addEventListener('click', () => setSlide(activeSlide - 1));
  document.getElementById('hero-next')?.addEventListener('click', () => setSlide(activeSlide + 1));

  /* ── Focus Sprint Timer (Date.now() anchored) ─────────────── */
  const RING_CIRCUMFERENCE = 2 * Math.PI * 122;
  const presetTabs = Array.from(document.querySelectorAll('.preset-tab'));
  const timerRing = document.getElementById('timer-ring-progress');
  const timerDisplay = document.getElementById('timer-display');
  const timerModeLabel = document.getElementById('timer-mode-label');
  const timerStatus = document.getElementById('timer-status');
  const timerStartBtn = document.getElementById('timer-start-btn');
  const timerResetBtn = document.getElementById('timer-reset-btn');
  const timerLogBtn = document.getElementById('timer-log-btn');
  const timerBanner = document.getElementById('timer-complete-banner');
  const timerBannerText = document.getElementById('timer-complete-text');
  const sessionNoteInput = document.getElementById('session-note');
  const statSessions = document.getElementById('stat-sessions');
  const statMinutes = document.getElementById('stat-minutes');
  const statPreset = document.getElementById('stat-preset');
  const sprintLogList = document.getElementById('sprint-log-list');
  const clearHistoryBtn = document.getElementById('clear-history-btn');

  let timerStats = loadJSON(STORAGE_KEYS.stats, { sessions: 0, minutes: 0, log: [] });
  let currentPreset = 'deep';
  let totalDurationMs = TIMER_PRESETS.deep.minutes * 60 * 1000;
  let remainingMs = totalDurationMs;
  let running = false;
  let endAt = 0;
  let tickId = null;

  if (timerRing) {
    timerRing.style.strokeDasharray = String(RING_CIRCUMFERENCE);
  }

  function formatMs(ms) {
    const clamped = Math.max(0, Math.ceil(ms / 1000));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function renderTimer() {
    if (timerDisplay) timerDisplay.textContent = formatMs(remainingMs);
    if (timerRing) {
      const ratio = totalDurationMs > 0 ? Math.max(0, Math.min(1, remainingMs / totalDurationMs)) : 0;
      timerRing.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
    }
    if (timerStartBtn) {
      timerStartBtn.textContent = running ? 'Pause session' : remainingMs < totalDurationMs && remainingMs > 0 ? 'Resume session' : 'Start session';
    }
  }

  function renderStats() {
    if (statSessions) statSessions.textContent = String(timerStats.sessions);
    if (statMinutes) statMinutes.textContent = String(timerStats.minutes);
    if (statPreset) statPreset.textContent = `${TIMER_PRESETS[currentPreset].minutes}m`;

    if (!sprintLogList) return;
    sprintLogList.innerHTML = '';
    if (!timerStats.log.length) {
      const empty = document.createElement('li');
      empty.className = 'log-empty';
      empty.textContent = 'Completed sprints appear here.';
      sprintLogList.appendChild(empty);
      return;
    }

    timerStats.log.slice(0, 5).forEach((entry) => {
      const li = document.createElement('li');
      li.className = 'log-item';
      const note = document.createElement('span');
      note.className = 'log-item-note';
      note.textContent = entry.note;
      const meta = document.createElement('span');
      meta.className = 'log-item-meta mono tabular';
      meta.textContent = `${entry.minutes}m · ${entry.at}`;
      li.append(note, meta);
      sprintLogList.appendChild(li);
    });
  }

  function stopTicker() {
    if (tickId !== null) {
      clearInterval(tickId);
      tickId = null;
    }
  }

  function completeSession(manual) {
    stopTicker();
    running = false;
    remainingMs = 0;
    const mins = TIMER_PRESETS[currentPreset].minutes;
    const noteText = (sessionNoteInput?.value || '').trim() || TIMER_PRESETS[currentPreset].label;
    const stamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    timerStats.sessions += 1;
    timerStats.minutes += mins;
    timerStats.log.unshift({ note: noteText, minutes: mins, at: stamp });
    timerStats.log = timerStats.log.slice(0, 12);
    saveJSON(STORAGE_KEYS.stats, timerStats);

    if (timerStatus) timerStatus.textContent = 'Complete';
    if (timerBanner && timerBannerText) {
      timerBannerText.textContent = manual
        ? `${mins}m session logged. Ready for the next block.`
        : `${mins}m block complete. Take a short break before resuming.`;
      timerBanner.hidden = false;
    }

    renderTimer();
    renderStats();
  }

  function syncWallClock() {
    if (!running) return;
    remainingMs = endAt - Date.now();
    if (remainingMs <= 0) {
      completeSession(false);
    } else {
      renderTimer();
    }
  }

  function toggleTimer() {
    if (running) {
      syncWallClock();
      running = false;
      stopTicker();
      if (timerStatus) timerStatus.textContent = 'Paused';
      renderTimer();
      return;
    }
    if (remainingMs <= 0) {
      remainingMs = totalDurationMs;
    }
    if (timerBanner) timerBanner.hidden = true;
    running = true;
    endAt = Date.now() + remainingMs;
    if (timerStatus) timerStatus.textContent = 'In focus';
    stopTicker();
    tickId = window.setInterval(syncWallClock, 250);
    renderTimer();
  }

  function resetTimer() {
    stopTicker();
    running = false;
    remainingMs = totalDurationMs;
    if (timerStatus) timerStatus.textContent = 'Ready';
    if (timerBanner) timerBanner.hidden = true;
    renderTimer();
  }

  function selectPreset(presetKey) {
    if (!TIMER_PRESETS[presetKey]) return;
    currentPreset = presetKey;
    totalDurationMs = TIMER_PRESETS[presetKey].minutes * 60 * 1000;
    if (timerModeLabel) timerModeLabel.textContent = TIMER_PRESETS[presetKey].label;
    presetTabs.forEach((tab) => {
      const active = tab.dataset.preset === presetKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    resetTimer();
    renderStats();
  }

  presetTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectPreset(tab.dataset.preset));
  });
  timerStartBtn?.addEventListener('click', toggleTimer);
  timerResetBtn?.addEventListener('click', resetTimer);
  timerLogBtn?.addEventListener('click', () => completeSession(true));
  clearHistoryBtn?.addEventListener('click', () => {
    timerStats = { sessions: 0, minutes: 0, log: [] };
    saveJSON(STORAGE_KEYS.stats, timerStats);
    renderStats();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') syncWallClock();
  });

  renderTimer();
  renderStats();

  /* ── Daily Focus Routine Builder ──────────────────────────── */
  const routineList = document.getElementById('routine-list');
  const routineEmpty = document.getElementById('routine-empty');
  const routineCount = document.getElementById('routine-count');
  const routineProgressFill = document.getElementById('routine-progress-fill');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const routineResetBtn = document.getElementById('routine-reset-btn');
  const routineShowAllBtn = document.getElementById('routine-show-all-btn');
  const routineForm = document.getElementById('routine-form');
  const ritualTitleInput = document.getElementById('ritual-title');
  const ritualCategoryInput = document.getElementById('ritual-category');
  const ritualMinutesInput = document.getElementById('ritual-minutes');
  const routineFormError = document.getElementById('routine-form-error');

  let rituals = loadJSON(STORAGE_KEYS.rituals, DEFAULT_RITUALS);
  if (!Array.isArray(rituals) || rituals.length === 0) {
    rituals = DEFAULT_RITUALS.map((r) => ({ ...r }));
  }
  let activeFilter = 'all';

  function setRoutineFilter(filter) {
    activeFilter = filter;
    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderRituals();
  }

  function renderRituals() {
    if (!routineList) return;
    const doneTotal = rituals.filter((r) => r.done).length;
    const ratio = rituals.length > 0 ? doneTotal / rituals.length : 0;
    if (routineCount) routineCount.textContent = `${doneTotal} / ${rituals.length} complete`;
    if (routineProgressFill) routineProgressFill.style.transform = `scaleX(${ratio})`;

    const visible = activeFilter === 'all'
      ? rituals
      : rituals.filter((r) => r.category === activeFilter);

    routineList.innerHTML = '';
    if (routineEmpty) routineEmpty.hidden = visible.length > 0;
    routineList.hidden = visible.length === 0;

    visible.forEach((item) => {
      const li = document.createElement('li');
      li.className = `routine-item${item.done ? ' is-done' : ''}`;

      const checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'routine-check';
      checkBtn.setAttribute('aria-pressed', String(item.done));
      checkBtn.setAttribute('aria-label', `${item.done ? 'Unmark' : 'Mark'} ${item.title} complete`);
      if (item.done) {
        checkBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
      }

      const labelBtn = document.createElement('button');
      labelBtn.type = 'button';
      labelBtn.className = 'routine-label';
      labelBtn.textContent = item.title;

      const toggle = () => {
        item.done = !item.done;
        saveJSON(STORAGE_KEYS.rituals, rituals);
        renderRituals();
      };
      checkBtn.addEventListener('click', toggle);
      labelBtn.addEventListener('click', toggle);

      const phase = document.createElement('span');
      phase.className = 'routine-phase';
      phase.textContent = item.category;

      const mins = document.createElement('span');
      mins.className = 'routine-mins mono tabular';
      mins.textContent = `${item.minutes} min`;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'routine-delete';
      delBtn.setAttribute('aria-label', `Remove ${item.title}`);
      delBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';
      delBtn.addEventListener('click', () => {
        rituals = rituals.filter((r) => r.id !== item.id);
        saveJSON(STORAGE_KEYS.rituals, rituals);
        renderRituals();
      });

      li.append(checkBtn, labelBtn, phase, mins, delBtn);
      routineList.appendChild(li);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => setRoutineFilter(tab.dataset.filter || 'all'));
  });
  routineShowAllBtn?.addEventListener('click', () => setRoutineFilter('all'));
  routineResetBtn?.addEventListener('click', () => {
    rituals.forEach((r) => { r.done = false; });
    saveJSON(STORAGE_KEYS.rituals, rituals);
    renderRituals();
  });

  routineForm?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const title = (ritualTitleInput?.value || '').trim();
    const category = ritualCategoryInput?.value || 'Deep Work';
    const minutes = Number(ritualMinutesInput?.value || 0);

    if (title.length < 3) {
      if (routineFormError) {
        routineFormError.textContent = 'Enter a ritual title of at least 3 characters.';
        routineFormError.hidden = false;
      }
      ritualTitleInput?.focus();
      return;
    }
    if (!Number.isFinite(minutes) || minutes < 1 || minutes > 180) {
      if (routineFormError) {
        routineFormError.textContent = 'Enter a duration between 1 and 180 minutes.';
        routineFormError.hidden = false;
      }
      ritualMinutesInput?.focus();
      return;
    }

    if (routineFormError) routineFormError.hidden = true;
    rituals.push({
      id: `r-${Date.now()}`,
      title,
      category,
      minutes: Math.round(minutes),
      done: false,
    });
    saveJSON(STORAGE_KEYS.rituals, rituals);
    if (ritualTitleInput) ritualTitleInput.value = '';
    setRoutineFilter(activeFilter === 'all' || activeFilter === category ? activeFilter : 'all');
  });

  renderRituals();

  /* ── Drawers & Search Overlay ─────────────────────────────── */
  let lastTrigger = null;

  function openDrawer(id, triggerEl) {
    const el = document.getElementById(id);
    if (!el) return;
    lastTrigger = triggerEl || document.activeElement;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    if (id === 'nav-drawer') {
      document.getElementById('menu-toggle')?.setAttribute('aria-expanded', 'true');
    } else if (id === 'search-dialog') {
      document.getElementById('search-toggle')?.setAttribute('aria-expanded', 'true');
    }
    const firstFocusable = el.querySelector('input, button, a[href]');
    firstFocusable?.focus();
  }

  function closeDrawer(id) {
    const el = document.getElementById(id);
    if (!el || el.hidden) return;
    el.hidden = true;
    document.body.style.overflow = '';
    if (id === 'nav-drawer') {
      document.getElementById('menu-toggle')?.setAttribute('aria-expanded', 'false');
    } else if (id === 'search-dialog') {
      document.getElementById('search-toggle')?.setAttribute('aria-expanded', 'false');
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.getElementById('menu-toggle')?.addEventListener('click', (ev) => {
    openDrawer('nav-drawer', ev.currentTarget);
  });
  document.getElementById('search-toggle')?.addEventListener('click', (ev) => {
    renderSearchResults('');
    openDrawer('search-dialog', ev.currentTarget);
  });

  document.querySelectorAll('[data-close-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => closeDrawer(btn.dataset.closeDrawer));
  });
  document.querySelectorAll('.drawer-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) closeDrawer(backdrop.id);
    });
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape') return;
    ['nav-drawer', 'search-dialog', 'guide-drawer'].forEach((id) => {
      const el = document.getElementById(id);
      if (el && !el.hidden) closeDrawer(id);
    });
  });

  /* ── Search Overlay Logic ─────────────────────────────────── */
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  function renderSearchResults(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? SEARCH_ITEMS.filter((item) =>
          item.title.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q)
        )
      : SEARCH_ITEMS;

    searchResults.innerHTML = '';
    if (!matches.length) {
      const empty = document.createElement('li');
      empty.className = 'log-empty';
      empty.style.color = '#B8B1A7';
      empty.style.padding = '16px 8px';
      empty.textContent = `No matches for "${query.trim()}".`;
      searchResults.appendChild(empty);
      return;
    }

    matches.forEach((item) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-result-btn';
      btn.innerHTML = `<span><span class="search-result-title">${item.title}</span><span class="search-result-desc">${item.desc}</span></span><span class="search-result-kind mono">${item.kind}</span>`;
      btn.addEventListener('click', () => {
        closeDrawer('search-dialog');
        item.action();
      });
      li.appendChild(btn);
      searchResults.appendChild(li);
    });
  }

  searchInput?.addEventListener('input', (ev) => renderSearchResults(ev.target.value));

  /* ── Guide Reader Drawer & Blob Download ──────────────────── */
  let activeGuideKey = 'audit';
  const guideKicker = document.getElementById('guide-drawer-kicker');
  const guideTitle = document.getElementById('guide-drawer-title');
  const guideLead = document.getElementById('guide-drawer-lead');
  const guideSteps = document.getElementById('guide-drawer-steps');
  const guideDownloadBtn = document.getElementById('guide-download-btn');

  function openGuide(key, triggerEl) {
    const guide = GUIDES[key];
    if (!guide) return;
    activeGuideKey = key;
    if (guideKicker) guideKicker.textContent = guide.kicker;
    if (guideTitle) guideTitle.textContent = guide.title;
    if (guideLead) guideLead.textContent = guide.lead;
    if (guideSteps) {
      guideSteps.innerHTML = '';
      guide.steps.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        guideSteps.appendChild(li);
      });
    }
    openDrawer('guide-drawer', triggerEl);
  }

  document.querySelectorAll('[data-open-guide]').forEach((btn) => {
    btn.addEventListener('click', (ev) => openGuide(btn.dataset.openGuide, ev.currentTarget));
  });

  guideDownloadBtn?.addEventListener('click', () => {
    const guide = GUIDES[activeGuideKey];
    if (!guide) return;
    const lines = [
      `${guide.title.toUpperCase()} — GET IN THE FLOW`,
      '',
      guide.lead,
      '',
      ...guide.steps.map((s, i) => `${String(i + 1).padStart(2, '0')}. ${s}`),
      '',
      'Source: getintheflow.example (local browser export)',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeGuideKey}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  });

  /* ── Weekly Brief Form ────────────────────────────────────── */
  const briefForm = document.getElementById('brief-form');
  const briefEmailInput = document.getElementById('brief-email');
  const briefError = document.getElementById('brief-error');
  const briefConfirm = document.getElementById('brief-confirm');
  const briefConfirmEmail = document.getElementById('brief-confirm-email');
  const briefResetBtn = document.getElementById('brief-reset-btn');

  function showBriefConfirmed(email) {
    if (briefForm) briefForm.hidden = true;
    if (briefConfirmEmail) briefConfirmEmail.textContent = email;
    if (briefConfirm) briefConfirm.hidden = false;
  }

  function showBriefForm() {
    if (briefConfirm) briefConfirm.hidden = true;
    if (briefForm) briefForm.hidden = false;
    if (briefError) briefError.hidden = true;
  }

  const savedEmail = loadJSON(STORAGE_KEYS.brief, '');
  if (savedEmail) showBriefConfirmed(savedEmail);

  briefForm?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const email = (briefEmailInput?.value || '').trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      if (briefError) {
        briefError.textContent = 'Enter a valid email address such as name@domain.example.';
        briefError.hidden = false;
      }
      briefEmailInput?.focus();
      return;
    }
    if (briefError) briefError.hidden = true;
    saveJSON(STORAGE_KEYS.brief, email);
    showBriefConfirmed(email);
  });

  briefResetBtn?.addEventListener('click', () => {
    saveJSON(STORAGE_KEYS.brief, '');
    if (briefEmailInput) briefEmailInput.value = '';
    showBriefForm();
    briefEmailInput?.focus();
  });
})();
