(() => {
  'use strict';

  const ROOM_RATES = {
    'Psathi Suite': 340,
    'Aliki Loft': 265,
    'Chora Studio': 210,
    'Mavrospilia Terrace': 310,
    'Prassa Courtyard': 230,
    'Klima Veranda': 355,
  };

  const MONTH_DATA = {
    May: { factor: 1.0, note: 'May waters run calm at 21 °C with uncrowded paths to Chora.' },
    June: { factor: 1.05, note: 'June days stay bright past 20:30 with steady harbour breezes.' },
    July: { factor: 1.15, note: 'July brings peak summer sun and late courtyard dining under olive trees.' },
    August: { factor: 1.2, note: 'August meltemi winds cool the ridge; west terraces stay sheltered.' },
    September: { factor: 1.05, note: 'September holds 25 °C sea warmth with quiet beaches after noon.' },
    October: { factor: 1.0, note: 'October harvest light softens the limestone ridge through closing week.' },
  };

  const RHYTHM_DATA = {
    breakfast: {
      badge: '08:30 – 11:00',
      title: 'Courtyard Breakfast',
      copy: 'Baked ladenia flatbread, thick sheep yogurt with Kimolos thyme honey, black figs from Chora orchards, warm sourdough, and pressed filter coffee served on the stone bench terrace.',
      facts: [
        { label: 'Kitchen note', value: 'Zero buffet trays; plated to order' },
        { label: 'Microclimate', value: '23 °C · east wall shade' },
        { label: 'Harbour watch', value: '09:10 ferry arrival visible below' },
      ],
    },
    swim: {
      badge: '13:30 – 17:00',
      title: 'Harbour Swim & Prassa Cove',
      copy: 'Take the coastal lane east to Prassa chalk-sand cove or walk down to Aliki salt marsh when northern gusts pick up. Linen beach towels and glass water flasks wait in every room.',
      facts: [
        { label: 'Sea clarity', value: '24 °C Aegean surface' },
        { label: 'Wind shelter', value: 'Aliki & Bonatsa leeward bays' },
        { label: 'Distance', value: '11 min scooter · 4 min quay' },
      ],
    },
    aperitivo: {
      badge: '19:30 – 20:45',
      title: 'Wall Bench Aperitivo',
      copy: 'Chilled Cycladic Assyrtiko, pickled sea-fennel capers, and warm olives served along the sunlit plaster wall as the evening ferry clears Poliegos island.',
      facts: [
        { label: 'Cellar pour', value: 'Volcanic Cycladic whites' },
        { label: 'Light angle', value: 'Golden west ridge glare' },
        { label: 'Table count', value: '12 courtyard seats' },
      ],
    },
    dinner: {
      badge: '21:00 – 23:00',
      title: 'Courtyard Table Dinner',
      copy: 'Line-caught Aegean sea bream over olive-wood embers, charred zucchini blossoms, caper-leaf salad, and baked quince for twelve tables under the bougainvillea.',
      facts: [
        { label: 'Catch source', value: 'Psathi morning caïque boats' },
        { label: 'Service note', value: 'Two seatings · house guests first' },
        { label: 'Night air', value: '20 °C calm harbour breeze' },
      ],
    },
  };

  const SEARCH_INDEX = [
    { title: 'Psathi Suite', sub: '48 m² · 18 m² sea terrace · €340 / night', tag: 'Suite', target: '#reserve', room: 'Psathi Suite' },
    { title: 'Aliki Loft', sub: '36 m² · 12 m² loggia · €265 / night', tag: 'Sea Terrace', target: '#reserve', room: 'Aliki Loft' },
    { title: 'Chora Studio', sub: '29 m² · 9 m² patio · €210 / night', tag: 'Courtyard', target: '#reserve', room: 'Chora Studio' },
    { title: 'Mavrospilia Terrace', sub: '42 m² · 16 m² sunset deck · €310 / night', tag: 'Sea Terrace', target: '#reserve', room: 'Mavrospilia Terrace' },
    { title: 'Prassa Courtyard', sub: '32 m² · 11 m² arbor · €230 / night', tag: 'Courtyard', target: '#reserve', room: 'Prassa Courtyard' },
    { title: 'Klima Veranda', sub: '46 m² · 20 m² pergola · €355 / night', tag: 'Suite', target: '#reserve', room: 'Klima Veranda' },
    { title: '08:30 Courtyard Breakfast', sub: 'Ladenia flatbread, thyme honey, Chora figs', tag: 'Food', target: '#rhythm', rhythm: 'breakfast' },
    { title: '13:30 Harbour Swim', sub: 'Prassa white-pebble cove & Aliki shelter', tag: 'Swim', target: '#rhythm', rhythm: 'swim' },
    { title: '19:30 Wall Bench Aperitivo', sub: 'Chilled Assyrtiko and sea-fennel capers', tag: 'Aperitivo', target: '#rhythm', rhythm: 'aperitivo' },
    { title: '21:00 Courtyard Dinner', sub: 'Wood-fired sea bream under bougainvillea', tag: 'Food', target: '#rhythm', rhythm: 'dinner' },
    { title: 'Pollonia to Psathi Ferry', sub: '25 min local crossing · 4 min uphill walk', tag: 'The island', target: '#island' },
    { title: 'Reserve May to October', sub: 'Stay calculator and seasonal booking inquiry', tag: 'Book', target: '#reserve' },
  ];

  // Elements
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
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const filterTabs = document.querySelectorAll('.filter-tab');
  const roomCards = document.querySelectorAll('.room-card');
  const selectRoomButtons = document.querySelectorAll('[data-select-room]');

  const rhythmTabs = document.querySelectorAll('.rhythm-tab');
  const rhythmBadge = document.getElementById('rhythm-badge');
  const rhythmTitle = document.getElementById('rhythm-title');
  const rhythmCopy = document.getElementById('rhythm-copy');
  const rhythmFact1Label = document.getElementById('rhythm-fact-1-label');
  const rhythmFact1Val = document.getElementById('rhythm-fact-1-val');
  const rhythmFact2Label = document.getElementById('rhythm-fact-2-label');
  const rhythmFact2Val = document.getElementById('rhythm-fact-2-val');
  const rhythmFact3Label = document.getElementById('rhythm-fact-3-label');
  const rhythmFact3Val = document.getElementById('rhythm-fact-3-val');

  const reserveForm = document.getElementById('reserve-form');
  const monthSelect = document.getElementById('checkin-month');
  const nightsDec = document.getElementById('nights-dec');
  const nightsInc = document.getElementById('nights-inc');
  const nightsVal = document.getElementById('nights-val');
  const roomSelect = document.getElementById('room-select');
  const addonBreakfast = document.getElementById('addon-breakfast');
  const addonShuttle = document.getElementById('addon-shuttle');
  const guestName = document.getElementById('guest-name');
  const guestEmail = document.getElementById('guest-email');
  const formError = document.getElementById('form-error');

  const summaryView = document.getElementById('summary-view');
  const receiptView = document.getElementById('receipt-view');
  const summaryRoom = document.getElementById('summary-room');
  const summaryMeta = document.getElementById('summary-meta');
  const summaryRoomLabel = document.getElementById('summary-room-label');
  const summaryRoomTotal = document.getElementById('summary-room-total');
  const summaryBreakfastTotal = document.getElementById('summary-breakfast-total');
  const summaryShuttleTotal = document.getElementById('summary-shuttle-total');
  const summaryGrandTotal = document.getElementById('summary-grand-total');
  const summarySeasonNote = document.getElementById('summary-season-note');

  const receiptCode = document.getElementById('receipt-code');
  const receiptGuest = document.getElementById('receipt-guest');
  const receiptSummary = document.getElementById('receipt-summary');
  const receiptEmail = document.getElementById('receipt-email');
  const receiptTotal = document.getElementById('receipt-total');
  const receiptReset = document.getElementById('receipt-reset');

  let nights = 4;

  function formatEuro(amount) {
    return `€${Math.round(amount).toLocaleString('en-US')}`;
  }

  // --------------------------------------------------------------------------
  // Quick Search Dialog
  // --------------------------------------------------------------------------
  function renderSearchResults(query) {
    const term = query.trim().toLowerCase();
    const matches = SEARCH_INDEX.filter((item) => {
      if (!term) return true;
      return (
        item.title.toLowerCase().includes(term) ||
        item.sub.toLowerCase().includes(term) ||
        item.tag.toLowerCase().includes(term)
      );
    });

    searchResults.innerHTML = '';
    if (matches.length === 0) {
      searchEmpty.hidden = false;
      return;
    }

    searchEmpty.hidden = true;
    matches.slice(0, 6).forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-result-btn';
      btn.innerHTML = `
        <span>
          <span class="search-result-title">${item.title}</span>
          <span class="search-result-sub">${item.sub}</span>
        </span>
        <span class="search-result-tag">${item.tag}</span>
      `;
      btn.addEventListener('click', () => {
        closeSearch();
        if (item.room) {
          selectRoom(item.room, true);
        } else if (item.rhythm) {
          activateRhythm(item.rhythm);
          document.querySelector(item.target)?.scrollIntoView();
        } else {
          document.querySelector(item.target)?.scrollIntoView();
        }
      });
      searchResults.appendChild(btn);
    });
  }

  function openSearch() {
    searchBackdrop.hidden = false;
    searchDialog.hidden = false;
    renderSearchResults(searchInput.value);
    searchInput.focus();
  }

  function closeSearch() {
    searchBackdrop.hidden = true;
    searchDialog.hidden = true;
    searchTrigger.focus();
  }

  searchTrigger?.addEventListener('click', openSearch);
  searchClose?.addEventListener('click', closeSearch);
  searchBackdrop?.addEventListener('click', closeSearch);
  searchInput?.addEventListener('input', (e) => renderSearchResults(e.target.value));
  searchReset?.addEventListener('click', () => {
    searchInput.value = '';
    renderSearchResults('');
    searchInput.focus();
  });

  // --------------------------------------------------------------------------
  // Mobile Drawer
  // --------------------------------------------------------------------------
  function openDrawer() {
    drawerBackdrop.hidden = false;
    navDrawer.classList.add('is-open');
    navDrawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    drawerClose.focus();
  }

  function closeDrawer() {
    drawerBackdrop.hidden = true;
    navDrawer.classList.remove('is-open');
    navDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  menuToggle?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!searchDialog.hidden) closeSearch();
      if (navDrawer.classList.contains('is-open')) closeDrawer();
    }
  });

  // --------------------------------------------------------------------------
  // Room Filter & Selection
  // --------------------------------------------------------------------------
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      roomCards.forEach((card) => {
        const show = category === 'all' || card.dataset.category === category;
        card.hidden = !show;
      });
    });
  });

  function selectRoom(roomName, shouldScroll) {
    if (ROOM_RATES[roomName]) {
      roomSelect.value = roomName;
    }
    roomCards.forEach((card) => {
      card.classList.toggle('is-selected', card.dataset.room === roomName);
    });
    updateEstimate();
    if (shouldScroll) {
      document.getElementById('reserve')?.scrollIntoView();
    }
  }

  selectRoomButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectRoom(btn.dataset.selectRoom, true);
    });
  });

  // --------------------------------------------------------------------------
  // Courtyard Rhythm Tabs
  // --------------------------------------------------------------------------
  function activateRhythm(key) {
    const data = RHYTHM_DATA[key];
    if (!data) return;

    rhythmTabs.forEach((tab) => {
      const active = tab.dataset.rhythm === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    rhythmBadge.textContent = data.badge;
    rhythmTitle.textContent = data.title;
    rhythmCopy.textContent = data.copy;
    rhythmFact1Label.textContent = data.facts[0].label;
    rhythmFact1Val.textContent = data.facts[0].value;
    rhythmFact2Label.textContent = data.facts[1].label;
    rhythmFact2Val.textContent = data.facts[1].value;
    rhythmFact3Label.textContent = data.facts[2].label;
    rhythmFact3Val.textContent = data.facts[2].value;
  }

  rhythmTabs.forEach((tab) => {
    tab.addEventListener('click', () => activateRhythm(tab.dataset.rhythm));
  });

  // --------------------------------------------------------------------------
  // Stay Calculator & Inquiry Receipt
  // --------------------------------------------------------------------------
  function updateEstimate() {
    const roomName = roomSelect.value;
    const month = monthSelect.value;
    const baseRate = ROOM_RATES[roomName] || 265;
    const monthInfo = MONTH_DATA[month] || MONTH_DATA.May;

    const nightlyRate = Math.round(baseRate * monthInfo.factor);
    const roomSubtotal = nightlyRate * nights;
    const breakfastSubtotal = addonBreakfast.checked ? 32 * nights : 0;
    const shuttleSubtotal = addonShuttle.checked ? 20 : 0;
    const grandTotal = roomSubtotal + breakfastSubtotal + shuttleSubtotal;

    nightsVal.textContent = String(nights);
    summaryRoom.textContent = roomName;
    summaryMeta.textContent = `${month} · ${nights} ${nights === 1 ? 'night' : 'nights'} · 2 guests`;
    summaryRoomLabel.textContent = `Room rate (${nights} × ${formatEuro(nightlyRate)})`;
    summaryRoomTotal.textContent = formatEuro(roomSubtotal);
    summaryBreakfastTotal.textContent = formatEuro(breakfastSubtotal);
    summaryShuttleTotal.textContent = formatEuro(shuttleSubtotal);
    summaryGrandTotal.textContent = formatEuro(grandTotal);
    summarySeasonNote.textContent = monthInfo.note;

    return { roomName, month, grandTotal };
  }

  nightsDec?.addEventListener('click', () => {
    if (nights > 2) {
      nights -= 1;
      updateEstimate();
    }
  });

  nightsInc?.addEventListener('click', () => {
    if (nights < 14) {
      nights += 1;
      updateEstimate();
    }
  });

  monthSelect?.addEventListener('change', updateEstimate);
  roomSelect?.addEventListener('change', () => {
    selectRoom(roomSelect.value, false);
  });
  addonBreakfast?.addEventListener('change', updateEstimate);
  addonShuttle?.addEventListener('change', updateEstimate);

  reserveForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = guestName.value.trim();
    const email = guestEmail.value.trim();

    if (!name || !email || !email.includes('@')) {
      formError.textContent = 'Enter a guest name and valid email address to log your inquiry.';
      formError.hidden = false;
      if (!name) guestName.focus();
      else guestEmail.focus();
      return;
    }

    formError.hidden = true;
    const { roomName, month, grandTotal } = updateEstimate();
    const monthCode = month.slice(0, 3).toUpperCase();
    const nightCode = String(nights).padStart(2, '0');
    const hash = String(((name.length * 37) + grandTotal) % 90 + 10);

    receiptCode.textContent = `ASP-${monthCode}-${nightCode}${hash}`;
    receiptGuest.textContent = name;
    receiptSummary.textContent = `${roomName} · ${month} · ${nights} nights`;
    receiptEmail.textContent = email;
    receiptTotal.textContent = formatEuro(grandTotal);

    summaryView.hidden = true;
    receiptView.hidden = false;
  });

  receiptReset?.addEventListener('click', () => {
    receiptView.hidden = true;
    summaryView.hidden = false;
  });

  // Initial sync
  selectRoom('Psathi Suite', false);

// Live status announcer
  const liveAnnouncer = document.getElementById('live-announcer');
  function announce(message) {
    if (!liveAnnouncer || !message) return;
    liveAnnouncer.textContent = '';
    requestAnimationFrame(() => {
      liveAnnouncer.textContent = message;
    });
  }

// Roving tabindex keyboard navigation for tablists
  function wireRovingTablist(containerSelector, buttonSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    const buttons = [...container.querySelectorAll(buttonSelector)];
    const syncRoving = () => {
      buttons.forEach((btn) => {
        btn.setAttribute('tabindex', btn.getAttribute('aria-selected') === 'true' ? '0' : '-1');
      });
    };
    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', syncRoving);
      btn.addEventListener('keydown', (event) => {
        let nextIdx = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextIdx = (idx + 1) % buttons.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextIdx = (idx - 1 + buttons.length) % buttons.length;
        } else if (event.key === 'Home') {
          nextIdx = 0;
        } else if (event.key === 'End') {
          nextIdx = buttons.length - 1;
        }
        if (nextIdx !== null) {
          event.preventDefault();
          buttons[nextIdx].click();
          buttons[nextIdx].focus();
        }
      });
    });
    syncRoving();
  }
  wireRovingTablist('.filter-bar', '.filter-tab');
  wireRovingTablist('.rhythm-tablist', '.rhythm-tab');

// Global slash shortcut to open room & island search
  document.addEventListener('keydown', (event) => {
    const tag = document.activeElement?.tagName;
    if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
      event.preventDefault();
      searchTrigger?.click();
    }
  });

// Restore focus to opener when Escape closes modal or drawer
  let lastTriggerEl = null;
  searchTrigger?.addEventListener('click', () => {
    lastTriggerEl = searchTrigger;
  });
  menuToggle?.addEventListener('click', () => {
    lastTriggerEl = menuToggle;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lastTriggerEl) {
      const target = lastTriggerEl;
      lastTriggerEl = null;
      requestAnimationFrame(() => target.focus());
    }
  });

// Persist stay calculator selections in localStorage
  const ASPRO_STORAGE_KEY = 'aspro_kimolos_stay_v1';
  function saveStayDraft() {
    try {
      const payload = {
        room: roomSelect?.value || 'Psathi Suite',
        month: monthSelect?.value || 'May',
        nights,
        breakfast: Boolean(addonBreakfast?.checked),
        shuttle: Boolean(addonShuttle?.checked),
      };
      localStorage.setItem(ASPRO_STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  }
  try {
    const savedRaw = localStorage.getItem(ASPRO_STORAGE_KEY);
    if (savedRaw) {
      const saved = JSON.parse(savedRaw);
      if (saved.month && monthSelect) monthSelect.value = saved.month;
      if (typeof saved.nights === 'number' && saved.nights >= 2 && saved.nights <= 14) {
        nights = saved.nights;
      }
      if (typeof saved.breakfast === 'boolean' && addonBreakfast) addonBreakfast.checked = saved.breakfast;
      if (typeof saved.shuttle === 'boolean' && addonShuttle) addonShuttle.checked = saved.shuttle;
      if (saved.room && ROOM_RATES[saved.room]) selectRoom(saved.room, false);
    }
  } catch {}
  reserveForm?.addEventListener('change', saveStayDraft);
  nightsDec?.addEventListener('click', saveStayDraft);
  nightsInc?.addEventListener('click', saveStayDraft);

// IntersectionObserver scroll-spy for pill navigation
  const navPills = [...document.querySelectorAll('.nav-pill')];
  if ('IntersectionObserver' in window && navPills.length) {
    const sectionIds = ['rooms', 'rhythm', 'island', 'reserve'];
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const href = '#' + entry.target.id;
            navPills.forEach((link) => {
              link.classList.toggle('is-current', link.getAttribute('href') === href);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );
    sectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
  }

// Announce filter, rhythm tab, and inquiry updates
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const visibleCount = document.querySelectorAll('.room-card:not([hidden])').length;
      announce(`Showing ${visibleCount} rooms for ${tab.textContent.trim()}`);
    });
  });
  document.querySelectorAll('.rhythm-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      announce(`Courtyard schedule switched to ${tab.textContent.trim()}`);
    });
  });
  reserveForm?.addEventListener('submit', () => {
    if (receiptView && !receiptView.hidden && receiptCode) {
      announce(`Inquiry logged with code ${receiptCode.textContent}`);
    }
  });

// Print seasonal stay inquiry
  document.getElementById('print-receipt-btn')?.addEventListener('click', () => {
    window.print();
  });
})();
