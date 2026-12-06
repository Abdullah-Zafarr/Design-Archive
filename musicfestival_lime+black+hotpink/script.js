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

  // Ticket Bag Drawer
  const openBagBtn = document.getElementById('openBagBtn');
  const closeBagBtn = document.getElementById('closeBagBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const bagDrawer = document.getElementById('bagDrawer');
  const bagBody = document.getElementById('bagBody');
  const bagTotal = document.getElementById('bagTotal');
  const bagCountBadge = document.getElementById('bagCountBadge');
  let lastTrigger = null;

  function loadBag() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_BAG) || '[]');
    } catch {
      return [];
    }
  }

  function saveBag(items) {
    try {
      localStorage.setItem(STORAGE_BAG, JSON.stringify(items));
    } catch {}
    renderBag();
  }

  function renderBag() {
    const items = loadBag();
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    bagCountBadge.textContent = String(count);
    bagCountBadge.hidden = count === 0;

    if (items.length === 0) {
      bagBody.innerHTML = '<p style="opacity:0.75">No festival passes in your bag yet.</p>';
      bagTotal.textContent = 'EUR 0';
      return;
    }

    let total = 0;
    bagBody.innerHTML = items.map((item) => {
      total += item.price * item.qty;
      return `
        <div class="drawer-item">
          <div>
            <strong>${item.title}</strong>
            <div style="font-size:12px;opacity:0.75">EUR ${item.price}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <button class="icon-close" data-qty="${item.key}:-1" type="button" aria-label="Decrease quantity">−</button>
            <span style="font-family:var(--font-mono);font-variant-numeric:tabular-nums">${item.qty}</span>
            <button class="icon-close" data-qty="${item.key}:1" type="button" aria-label="Increase quantity">+</button>
          </div>
        </div>`;
    }).join('');
    bagTotal.textContent = `EUR ${total}`;

    bagBody.querySelectorAll('[data-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, delta] = btn.dataset.qty.split(':');
        const next = loadBag()
          .map((it) => it.key === k ? { ...it, qty: it.qty + Number(delta) } : it)
          .filter((it) => it.qty > 0);
        saveBag(next);
      });
    });
  }

  function openBag(trigger) {
    lastTrigger = trigger;
    drawerBackdrop.hidden = false;
    bagDrawer.hidden = false;
    closeBagBtn.focus();
  }

  function closeBag() {
    drawerBackdrop.hidden = true;
    bagDrawer.hidden = true;
    lastTrigger?.focus();
  }

  document.querySelectorAll('.btn-pass').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.pass;
      const p = PASSES[key];
      const items = loadBag();
      const found = items.find((i) => i.key === key);
      if (found) found.qty += 1;
      else items.push({ key, title: p.title, price: p.price, qty: 1 });
      saveBag(items);
      openBag(btn);
    });
  });

  openBagBtn.addEventListener('click', () => openBag(openBagBtn));
  closeBagBtn.addEventListener('click', closeBag);
  drawerBackdrop.addEventListener('click', closeBag);
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    closeBag();
    document.getElementById('drop').scrollIntoView({ behavior: 'smooth' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !bagDrawer.hidden) closeBag();
  });

  // Form
  const dropForm = document.getElementById('dropForm');
  const dropConfirm = document.getElementById('dropConfirm');
  const dropError = document.getElementById('dropError');

  dropForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('crewName').value.trim();
    const email = document.getElementById('crewEmail').value.trim();
    const tier = document.getElementById('crewTier').value;
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      dropError.textContent = 'Enter a crew name and valid email address.';
      dropError.hidden = false;
      return;
    }
    dropError.hidden = true;
    document.getElementById('dropConfirmName').textContent = name;
    document.getElementById('dropConfirmMeta').textContent = `${tier} · Early access dispatch sent to ${email}.`;
    dropForm.hidden = true;
    dropConfirm.hidden = false;
  });

  document.getElementById('dropResetBtn').addEventListener('click', () => {
    dropForm.reset();
    dropConfirm.hidden = true;
    dropForm.hidden = false;
  });

  // Scroll reveals
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

  renderLineup();
  updatePlannerSummary();
  renderBag();
})();
