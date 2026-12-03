(() => {
  const BOWLS = [
    {
      id: 'tonkotsu',
      broth: 'tonkotsu',
      code: 'BROTH 01 · PORK FEMUR',
      name: 'Midnight Tonkotsu',
      basePrice: 1200,
      desc: 'Eighteen-hour emulsified pork femur broth, seared pork belly chashu, toasted sesame, and thin scallions.',
      keywords: 'tonkotsu pork chashu sesame scallion classic',
    },
    {
      id: 'black-garlic',
      broth: 'black-garlic',
      code: 'BROTH 02 · KURO MAYU',
      name: 'Black Garlic Tonkotsu',
      basePrice: 1400,
      desc: 'Charred black-garlic oil ladled over dense pork broth with braised belly, kikurage mushroom, and cracked pepper.',
      keywords: 'black garlic kuro mayu tonkotsu pork mushroom',
    },
    {
      id: 'shoyu',
      broth: 'shoyu',
      code: 'BROTH 03 · CEDAR TARE',
      name: 'Shinjuku Shoyu',
      basePrice: 1150,
      desc: 'Aged cedar-barrel soy tare blended into chicken and dried sardine double dashi with fermented bamboo shoots.',
      keywords: 'shoyu soy chicken niboshi sardine bamboo',
    },
    {
      id: 'yuzu-shio',
      broth: 'yuzu-shio',
      code: 'BROTH 04 · CITRUS KELP',
      name: 'Kochi Yuzu Shio',
      basePrice: 1250,
      desc: 'Clear sea-salt and Rishiri kombu broth finished with cold-pressed Kochi yuzu peel and roasted chicken thigh.',
      keywords: 'yuzu shio salt citrus kelp chicken light',
    },
  ];

  const FIRMNESS_LEVELS = ['Barikata', 'Katame', 'Futsu'];
  const ADDONS = [
    { id: 'chashu', label: 'Extra Chashu', price: 350 },
    { id: 'ajitama', label: 'Ajitama Egg', price: 180 },
  ];

  const STORAGE_TRAY = 'yoru_ramen_tray_v1';
  const STORAGE_RESERVE = 'yoru_ramen_reserve_draft_v1';

  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const navDrawer = document.getElementById('navDrawer');
  const navBackdrop = document.getElementById('navBackdrop');
  const closeNavBtn = document.getElementById('closeNavBtn');
  const headerSearchBtn = document.getElementById('headerSearchBtn');
  const menuSearch = document.getElementById('menuSearch');
  const bowlGrid = document.getElementById('bowlGrid');
  const menuEmpty = document.getElementById('menuEmpty');
  const menuLive = document.getElementById('menuLive');
  const tabs = [...document.querySelectorAll('[role="tab"]')];

  const trayBtn = document.getElementById('trayBtn');
  const trayCountBadge = document.getElementById('trayCountBadge');
  const trayBackdrop = document.getElementById('trayBackdrop');
  const trayDrawer = document.getElementById('trayDrawer');
  const closeTrayBtn = document.getElementById('closeTrayBtn');
  const trayBody = document.getElementById('trayBody');
  const trayTotal = document.getElementById('trayTotal');
  const clearTrayBtn = document.getElementById('clearTrayBtn');
  const trayToReserveBtn = document.getElementById('trayToReserveBtn');

  let activeBroth = 'all';
  let searchQuery = '';
  let lastOpener = null;

  const cardState = new Map(
    BOWLS.map((b) => [b.id, { firmness: 'Katame', addons: new Set() }])
  );

  function formatYen(amount) {
    return `¥${amount.toLocaleString('en-US')}`;
  }

  window.addEventListener(
    'scroll',
    () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    },
    { passive: true }
  );

  // Navigation Drawer
  function openNavDrawer() {
    lastOpener = menuToggle;
    navBackdrop.hidden = false;
    navDrawer.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    closeNavBtn.focus();
  }

  function closeNavDrawer() {
    if (navDrawer.hidden) return;
    navBackdrop.hidden = true;
    navDrawer.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    if (lastOpener) {
      lastOpener.focus();
      lastOpener = null;
    }
  }

  menuToggle.addEventListener('click', () => {
    if (navDrawer.hidden) openNavDrawer();
    else closeNavDrawer();
  });
  closeNavBtn.addEventListener('click', closeNavDrawer);
  navBackdrop.addEventListener('click', closeNavDrawer);
  navDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navBackdrop.hidden = true;
      navDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Header Search Scroll & Focus
  headerSearchBtn.addEventListener('click', () => {
    const menuSection = document.getElementById('menu');
    menuSection.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      menuSearch.focus({ preventScroll: true });
    }, 320);
  });

  // Tray Storage Helpers
  function loadTray() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_TRAY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveTray(items) {
    try {
      localStorage.setItem(STORAGE_TRAY, JSON.stringify(items));
    } catch {}
    renderTray();
  }

  function renderTray() {
    const items = loadTray();
    const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
    trayCountBadge.textContent = String(totalQty);
    trayCountBadge.hidden = totalQty === 0;

    if (items.length === 0) {
      trayBody.innerHTML = '<p class="tray-empty">Your order tray is empty. Select a broth and noodle firmness from the bar.</p>';
      trayTotal.textContent = '¥0';
      return;
    }

    let subtotal = 0;
    trayBody.innerHTML = items
      .map((item) => {
        subtotal += item.unitPrice * item.qty;
        const addonText = item.addons.length ? ` · ${item.addons.join(', ')}` : '';
        return `
          <div class="tray-item">
            <div>
              <p class="tray-item-title">${item.name}</p>
              <div class="tray-item-meta">${item.firmness}${addonText}</div>
              <div class="tray-item-meta">${formatYen(item.unitPrice)} each</div>
            </div>
            <div class="tray-item-controls">
              <button class="qty-btn" type="button" data-tray-delta="-1" data-tray-key="${item.key}" aria-label="Decrease quantity of ${item.name}">−</button>
              <span class="qty-val">${item.qty}</span>
              <button class="qty-btn" type="button" data-tray-delta="1" data-tray-key="${item.key}" aria-label="Increase quantity of ${item.name}">+</button>
              <button class="remove-btn" type="button" data-tray-remove="${item.key}" aria-label="Remove ${item.name}">Remove</button>
            </div>
          </div>`;
      })
      .join('');

    trayTotal.textContent = formatYen(subtotal);

    trayBody.querySelectorAll('[data-tray-delta]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.trayKey;
        const delta = Number(btn.dataset.trayDelta);
        const next = loadTray()
          .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
          .filter((item) => item.qty > 0);
        saveTray(next);
      });
    });

    trayBody.querySelectorAll('[data-tray-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.trayRemove;
        const next = loadTray().filter((item) => item.key !== key);
        saveTray(next);
      });
    });
  }

  function openTrayDrawer(trigger) {
    lastOpener = trigger;
    trayBackdrop.hidden = false;
    trayDrawer.hidden = false;
    trayBtn.setAttribute('aria-expanded', 'true');
    closeTrayBtn.focus();
  }

  function closeTrayDrawer() {
    if (trayDrawer.hidden) return;
    trayBackdrop.hidden = true;
    trayDrawer.hidden = true;
    trayBtn.setAttribute('aria-expanded', 'false');
    if (lastOpener) {
      lastOpener.focus();
      lastOpener = null;
    }
  }

  trayBtn.addEventListener('click', () => openTrayDrawer(trayBtn));
  closeTrayBtn.addEventListener('click', closeTrayDrawer);
  trayBackdrop.addEventListener('click', closeTrayDrawer);
  clearTrayBtn.addEventListener('click', () => saveTray([]));
  trayToReserveBtn.addEventListener('click', () => {
    closeTrayDrawer();
    document.getElementById('reserve').scrollIntoView({ behavior: 'smooth' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!trayDrawer.hidden) closeTrayDrawer();
      if (!navDrawer.hidden) closeNavDrawer();
    }
  });

  // Broth Filtering & Bowl Cards
  function getBowlPrice(bowl, state) {
    let extra = 0;
    ADDONS.forEach((addon) => {
      if (state.addons.has(addon.id)) extra += addon.price;
    });
    return bowl.basePrice + extra;
  }

  function renderBowls() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = BOWLS.filter((bowl) => {
      const matchesBroth = activeBroth === 'all' || bowl.broth === activeBroth;
      const hay = `${bowl.name} ${bowl.desc} ${bowl.keywords}`.toLowerCase();
      const matchesQuery = !query || hay.includes(query);
      return matchesBroth && matchesQuery;
    });

    menuEmpty.hidden = filtered.length > 0;

    bowlGrid.innerHTML = filtered
      .map((bowl) => {
        const state = cardState.get(bowl.id);
        const total = getBowlPrice(bowl, state);

        const firmnessHtml = FIRMNESS_LEVELS.map((level) => {
          const active = state.firmness === level;
          return `<button class="firm-btn${active ? ' is-active' : ''}" type="button" data-bowl="${bowl.id}" data-firmness="${level}" aria-pressed="${active}">${level}</button>`;
        }).join('');

        const addonsHtml = ADDONS.map((addon) => {
          const checked = state.addons.has(addon.id);
          return `
            <label class="addon-check">
              <input type="checkbox" data-bowl="${bowl.id}" data-addon="${addon.id}" ${checked ? 'checked' : ''} />
              <span>${addon.label}</span>
              <span class="addon-price">+${formatYen(addon.price)}</span>
            </label>`;
        }).join('');

        return `
          <article class="bowl-card">
            <div>
              <div class="bowl-head">
                <span class="bowl-code">${bowl.code}</span>
                <span class="bowl-price" data-price-for="${bowl.id}">${formatYen(total)}</span>
              </div>
              <h3>${bowl.name}</h3>
              <p class="bowl-desc">${bowl.desc}</p>
            </div>

            <div class="bowl-options">
              <div>
                <span class="option-label">Noodle Firmness</span>
                <div class="firmness-group">${firmnessHtml}</div>
              </div>
              <div>
                <span class="option-label">Counter Add-Ons</span>
                <div class="addon-group">${addonsHtml}</div>
              </div>
              <button class="btn-add-tray" type="button" data-add-bowl="${bowl.id}">
                Add to Tray · ${formatYen(total)}
              </button>
            </div>
          </article>`;
      })
      .join('');

    bowlGrid.querySelectorAll('[data-firmness]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.bowl;
        const level = btn.dataset.firmness;
        const state = cardState.get(id);
        state.firmness = level;
        const group = btn.parentElement;
        group.querySelectorAll('[data-firmness]').forEach((sibling) => {
          const active = sibling.dataset.firmness === level;
          sibling.classList.toggle('is-active', active);
          sibling.setAttribute('aria-pressed', String(active));
        });
      });
    });

    bowlGrid.querySelectorAll('[data-addon]').forEach((input) => {
      input.addEventListener('change', () => {
        const id = input.dataset.bowl;
        const addonId = input.dataset.addon;
        const bowl = BOWLS.find((b) => b.id === id);
        const state = cardState.get(id);
        if (input.checked) state.addons.add(addonId);
        else state.addons.delete(addonId);

        const nextTotal = getBowlPrice(bowl, state);
        const priceEl = bowlGrid.querySelector(`[data-price-for="${id}"]`);
        const addBtn = bowlGrid.querySelector(`[data-add-bowl="${id}"]`);
        if (priceEl) priceEl.textContent = formatYen(nextTotal);
        if (addBtn) addBtn.textContent = `Add to Tray · ${formatYen(nextTotal)}`;
      });
    });

    bowlGrid.querySelectorAll('[data-add-bowl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.addBowl;
        const bowl = BOWLS.find((b) => b.id === id);
        const state = cardState.get(id);
        const selectedAddons = ADDONS.filter((a) => state.addons.has(a.id)).map((a) => a.label);
        const unitPrice = getBowlPrice(bowl, state);
        const key = `${bowl.id}__${state.firmness}__${selectedAddons.join('+')}`;

        const items = loadTray();
        const existing = items.find((item) => item.key === key);
        if (existing) {
          existing.qty += 1;
        } else {
          items.push({
            key,
            id: bowl.id,
            name: bowl.name,
            firmness: state.firmness,
            addons: selectedAddons,
            unitPrice,
            qty: 1,
          });
        }
        saveTray(items);
        menuLive.textContent = `${bowl.name} (${state.firmness}) added to tray.`;
      });
    });
  }

  function selectBrothTab(broth) {
    activeBroth = broth;
    tabs.forEach((tab) => {
      const selected = tab.dataset.broth === broth;
      tab.classList.toggle('is-selected', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    });
    renderBowls();
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectBrothTab(tab.dataset.broth));
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== -1) {
        e.preventDefault();
        tabs[next].focus();
        selectBrothTab(tabs[next].dataset.broth);
      }
    });
  });

  menuSearch.addEventListener('input', () => {
    searchQuery = menuSearch.value;
    renderBowls();
  });

  // Seat Reservation Form & Draft Persistence
  const reserveForm = document.getElementById('reserveForm');
  const reserveTicket = document.getElementById('reserveTicket');
  const reserveError = document.getElementById('reserveError');
  const resSlot = document.getElementById('resSlot');
  const resParty = document.getElementById('resParty');
  const resCounter = document.getElementById('resCounter');
  const resName = document.getElementById('resName');
  const resEmail = document.getElementById('resEmail');

  try {
    const draft = JSON.parse(localStorage.getItem(STORAGE_RESERVE) || '{}');
    if (draft.slot) resSlot.value = draft.slot;
    if (draft.party) resParty.value = draft.party;
    if (draft.counter) resCounter.value = draft.counter;
    if (draft.name) resName.value = draft.name;
    if (draft.email) resEmail.value = draft.email;
  } catch {}

  [resSlot, resParty, resCounter, resName, resEmail].forEach((field) => {
    field.addEventListener('input', () => {
      try {
        localStorage.setItem(
          STORAGE_RESERVE,
          JSON.stringify({
            slot: resSlot.value,
            party: resParty.value,
            counter: resCounter.value,
            name: resName.value,
            email: resEmail.value,
          })
        );
      } catch {}
    });
  });

  reserveForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const guest = resName.value.trim();
    const email = resEmail.value.trim();

    if (!guest || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      reserveError.textContent = 'Enter a guest name and valid email address.';
      reserveError.hidden = false;
      return;
    }

    reserveError.hidden = true;
    const partyNum = Number(resParty.value);
    const codeSeed = (guest.length * 137 + Number(resSlot.value.replace(':', '')) + partyNum * 29) % 9000 + 1000;

    document.getElementById('ticketGuest').textContent = guest;
    document.getElementById('ticketSlot').textContent = resSlot.value;
    document.getElementById('ticketParty').textContent = `${partyNum} ${partyNum === 1 ? 'Guest' : 'Guests'}`;
    document.getElementById('ticketCounter').textContent = resCounter.value;
    document.getElementById('ticketCode').textContent = `YR-${codeSeed}`;
    document.getElementById('ticketEmailNote').textContent = `Confirmation copy prepared for ${email}. Counter holds for 15 minutes past ${resSlot.value}.`;

    reserveForm.hidden = true;
    reserveTicket.hidden = false;
  });

  document.getElementById('printTicketBtn').addEventListener('click', () => {
    window.print();
  });

  document.getElementById('resetReserveBtn').addEventListener('click', () => {
    reserveForm.reset();
    reserveTicket.hidden = true;
    reserveForm.hidden = false;
    try {
      localStorage.removeItem(STORAGE_RESERVE);
    } catch {}
  });

  // Active Navigation Highlight & Scroll Reveals
  const navLinks = [...document.querySelectorAll('.main-nav a[data-nav]')];
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.nav === id);
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  ['menu', 'locations', 'reserve'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  renderBowls();
  renderTray();
})();
