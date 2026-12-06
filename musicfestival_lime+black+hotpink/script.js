(() => {
  const LINEUP = {
    fri: [
      { id: 'fri-1', time: '18:00', artist: 'Banda Tejo', stage: 'River Deck' },
      { id: 'fri-2', time: '19:30', artist: 'Clara M', stage: 'Main Bowl' },
      { id: 'fri-3', time: '21:15', artist: 'Klangwerk 9', stage: 'Warehouse 04' },
      { id: 'fri-4', time: '22:45', artist: 'Tamaris Live', stage: 'Main Bowl' },
      { id: 'fri-5', time: '00:30', artist: 'Submarino', stage: 'Warehouse 04' },
    ],
    sat: [
      { id: 'sat-1', time: '17:30', artist: 'Miradouro Brass', stage: 'River Deck' },
      { id: 'sat-2', time: '19:45', artist: 'Nuno V', stage: 'Main Bowl' },
      { id: 'sat-3', time: '19:45', artist: 'Helena Voss', stage: 'Warehouse 04' },
      { id: 'sat-4', time: '22:30', artist: 'Riot Static', stage: 'Main Bowl' },
      { id: 'sat-5', time: '01:00', artist: 'Lisboa 04 AM', stage: 'River Deck' },
    ],
    sun: [
      { id: 'sun-1', time: '16:30', artist: 'Fado Electric', stage: 'River Deck' },
      { id: 'sun-2', time: '19:00', artist: 'Sol & Tape', stage: 'Main Bowl' },
      { id: 'sun-3', time: '21:00', artist: 'Avenida Noise', stage: 'Warehouse 04' },
      { id: 'sun-4', time: '23:00', artist: 'Vela Finale', stage: 'Main Bowl' },
    ],
  };

  const PASSES = {
    single: { title: 'Single Day Pass', price: 79 },
    weekend: { title: '3-Day Weekend Pass', price: 189 },
    camp: { title: 'Weekend + Riverside Camp', price: 249 },
  };

  const STORAGE_SETS = 'loudhouse_sets_v1';
  const STORAGE_BAG = 'loudhouse_bag_v1';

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

  mobileDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Timetable state
  let activeDay = 'fri';
  let activeStage = 'all';

  function loadSavedSets() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_SETS) || '[]'));
    } catch {
      return new Set();
    }
  }

  function saveSetIds(setObj) {
    try {
      localStorage.setItem(STORAGE_SETS, JSON.stringify([...setObj]));
    } catch {}
  }

  const ledgerEl = document.getElementById('lineupLedger');
  const savedCountLabel = document.getElementById('savedCountLabel');
  const clashWarning = document.getElementById('clashWarning');

  function updatePlannerSummary() {
    const saved = loadSavedSets();
    savedCountLabel.textContent = `${saved.size} ${saved.size === 1 ? 'set' : 'sets'} saved to your weekend plan`;

    const allActs = [...LINEUP.fri, ...LINEUP.sat, ...LINEUP.sun].filter((a) => saved.has(a.id));
    const slotCount = {};
    let clashMsg = '';
    for (const act of allActs) {
      const slot = `${act.id.slice(0, 3)}-${act.time}`;
      slotCount[slot] = (slotCount[slot] || 0) + 1;
      if (slotCount[slot] > 1) {
        clashMsg = `Time overlap at ${act.time}`;
      }
    }
    clashWarning.textContent = clashMsg;
    clashWarning.hidden = !clashMsg;
  }

  function renderLineup() {
    const saved = loadSavedSets();
    const list = LINEUP[activeDay].filter((a) => activeStage === 'all' || a.stage === activeStage);
    ledgerEl.innerHTML = list.map((act) => {
      const isSaved = saved.has(act.id);
      return `
        <div class="act-row fill-hover">
          <span class="act-time">${act.time}</span>
          <span class="act-name">${act.artist}</span>
          <span class="act-stage">${act.stage}</span>
          <button class="save-set-btn ${isSaved ? 'is-saved' : ''}" data-act="${act.id}" type="button">
            ${isSaved ? 'Saved' : 'Save set'}
          </button>
        </div>`;
    }).join('');

    ledgerEl.querySelectorAll('.save-set-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = loadSavedSets();
        const id = btn.dataset.act;
        if (next.has(id)) next.delete(id);
        else next.add(id);
        saveSetIds(next);
        renderLineup();
        updatePlannerSummary();
      });
    });
  }

  const dayTabs = [...document.querySelectorAll('[role="tab"]')];
  dayTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      activeDay = tab.dataset.day;
      dayTabs.forEach((t) => {
        const sel = t === tab;
        t.classList.toggle('is-selected', sel);
        t.setAttribute('aria-selected', String(sel));
      });
      renderLineup();
    });
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowRight') next = (idx + 1) % dayTabs.length;
      if (e.key === 'ArrowLeft') next = (idx - 1 + dayTabs.length) % dayTabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = dayTabs.length - 1;
      if (next !== -1) {
        e.preventDefault();
        dayTabs[next].focus();
        dayTabs[next].click();
      }
    });
  });

  document.querySelectorAll('.stage-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStage = btn.dataset.stage;
      document.querySelectorAll('.stage-btn').forEach((b) => b.classList.toggle('is-selected', b === btn));
      renderLineup();
    });
  });

})();
