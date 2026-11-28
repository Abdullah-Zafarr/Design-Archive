(() => {
  'use strict';

  const TINS = {
    samidori: { name: 'Samidori First Flush', price: 42 },
    okumidori: { name: 'Okumidori Stone-Milled', price: 38 },
    gokou: { name: 'Gokou Koicha Reserve', price: 52 },
    asahi: { name: 'Asahi Single Estate', price: 58 },
    hikari: { name: 'Uji Hikari Shade-Grown', price: 36 },
    kuradashi: { name: 'Kuradashi Autumn Cellared', price: 46 },
  };

  const PREP_MODES = {
    koicha: {
      tabId: 'tab-koicha',
      ratio: '3 g : 35 ml',
      title: 'Koicha Thick Kneaded',
      desc: 'Folded slowly along the chawan base with a 64-tine bamboo whisk rather than whipped. Produces a glossy, coat-the-spoon emulsion with concentrated sweetness and zero foam.',
      temp: '76 °C',
      cadence: '45 sec slow figure-eight',
      chasen: '64-tine heavy bamboo',
      cultivars: 'Samidori · Gokou · Asahi',
      bowlNote: 'Served in warmed Raku chawan',
      tip: 'Pre-warm the bowl with 80 °C water and wipe dry with linen before sifting.',
      scores: { umami: 9.4, sweetness: 8.8, astringency: 1.4 },
    },
    usucha: {
      tabId: 'tab-usucha',
      ratio: '2 g : 70 ml',
      title: 'Usucha Micro-Foam',
      desc: 'Whisked briskly from the wrist in tight W-strokes, finishing with slow surface circles to tighten jade micro-foam across the center.',
      temp: '78 °C',
      cadence: '20 sec brisk W-stroke',
      chasen: '100-tine fine bamboo',
      cultivars: 'Okumidori · Uji Hikari',
      bowlNote: 'Served in wide shallow Hagi bowl',
      tip: 'Keep whisk tines hovering just off the clay floor so foam stays fine and even.',
      scores: { umami: 7.8, sweetness: 8.2, astringency: 3.1 },
    },
    iced: {
      tabId: 'tab-iced',
      ratio: '2.5 g : 60 ml',
      title: 'Cold Whisk Iced',
      desc: 'Sifted directly into chilled soft Kyoto spring water and aerated with a rapid whisk before pouring over a hand-cut clear ice block.',
      temp: '8 °C',
      cadence: '25 sec brisk aeration',
      chasen: '80-tine regular bamboo',
      cultivars: 'Kuradashi · Okumidori · Asahi',
      bowlNote: 'Poured over single-block Kyoto ice',
      tip: 'Use soft low-mineral water below 40 mg/L TDS to preserve sweet aroma cold.',
      scores: { umami: 8.1, sweetness: 9.1, astringency: 1.8 },
    },
  };

  const COUNTER_SEAT_PRICE = 24;

  const state = {
    tins: {
      samidori: 1,
      okumidori: 0,
      gokou: 0,
      asahi: 0,
      hikari: 0,
      kuradashi: 0,
    },
    counterEnabled: false,
    seats: 1,
  };

  // Mobile Drawer
  const menuToggle = document.getElementById('menu-toggle');
  const navDrawer = document.getElementById('nav-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-links a');

  function setDrawerOpen(open) {
    if (!navDrawer || !drawerBackdrop || !menuToggle) return;
    navDrawer.classList.toggle('is-open', open);
    navDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    drawerBackdrop.hidden = !open;
    if (open) {
      drawerClose?.focus();
    } else {
      menuToggle.focus();
    }
  }

  menuToggle?.addEventListener('click', () => setDrawerOpen(true));
  drawerClose?.addEventListener('click', () => setDrawerOpen(false));
  drawerBackdrop?.addEventListener('click', () => setDrawerOpen(false));
  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navDrawer?.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  // 01 / Cultivar Filter Tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const cultivarCards = document.querySelectorAll('.cultivar-card');
  const cultivarStatus = document.getElementById('cultivar-status');
  const cultivarEmpty = document.getElementById('cultivar-empty');
  const resetFilterBtn = document.getElementById('reset-filter-btn');

  function applyFilter(category) {
    let visibleCount = 0;
    cultivarCards.forEach((card) => {
      const match = category === 'all' || card.dataset.category === category;
      card.hidden = !match;
      if (match) visibleCount += 1;
    });

    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === category;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (cultivarStatus) {
      cultivarStatus.textContent = `Showing ${visibleCount} of ${cultivarCards.length} cultivars`;
    }
    if (cultivarEmpty) {
      cultivarEmpty.hidden = visibleCount > 0;
    }
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      applyFilter(tab.dataset.filter || 'all');
    });
  });

  resetFilterBtn?.addEventListener('click', () => applyFilter('all'));

  // 02 / Whisking & Preparation Tabs
  const prepTabs = document.querySelectorAll('.prep-tab');
  const prepPanel = document.getElementById('prep-panel');
  const prepRatio = document.getElementById('prep-ratio');
  const prepTitle = document.getElementById('prep-title');
  const prepDesc = document.getElementById('prep-desc');
  const prepTemp = document.getElementById('prep-temp');
  const prepCadence = document.getElementById('prep-cadence');
  const prepChasen = document.getElementById('prep-chasen');
  const prepCultivars = document.getElementById('prep-cultivars');
  const prepBowlNote = document.getElementById('prep-bowl-note');
  const prepTip = document.getElementById('prep-tip');

  function updateMeter(key, score) {
    const scoreEl = document.getElementById(`score-${key}`);
    const barEl = document.getElementById(`bar-${key}`);
    const trackEl = document.getElementById(`track-${key}`);
    if (scoreEl) scoreEl.textContent = `${score.toFixed(1)} / 10`;
    if (barEl) barEl.style.width = `${Math.round(score * 10)}%`;
    if (trackEl) trackEl.setAttribute('aria-valuenow', String(score));
  }

  function selectPrepMode(modeKey) {
    const data = PREP_MODES[modeKey];
    if (!data) return;

    prepTabs.forEach((tab) => {
      const active = tab.dataset.mode === modeKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (prepPanel) prepPanel.setAttribute('aria-labelledby', data.tabId);
    if (prepRatio) prepRatio.textContent = data.ratio;
    if (prepTitle) prepTitle.textContent = data.title;
    if (prepDesc) prepDesc.textContent = data.desc;
    if (prepTemp) prepTemp.textContent = data.temp;
    if (prepCadence) prepCadence.textContent = data.cadence;
    if (prepChasen) prepChasen.textContent = data.chasen;
    if (prepCultivars) prepCultivars.textContent = data.cultivars;
    if (prepBowlNote) prepBowlNote.textContent = data.bowlNote;
    if (prepTip) prepTip.textContent = data.tip;

    updateMeter('umami', data.scores.umami);
    updateMeter('sweetness', data.scores.sweetness);
    updateMeter('astringency', data.scores.astringency);
  }

  prepTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      selectPrepMode(tab.dataset.mode || 'koicha');
    });
  });

  // 03 / Tin Box & Counter Order Synchronization
  const boxCountPill = document.getElementById('box-count-pill');
  const liveTotalEl = document.getElementById('live-total');
  const summaryTinsEl = document.getElementById('summary-tins');
  const summaryCounterEl = document.getElementById('summary-counter');
  const summaryTotalEl = document.getElementById('summary-total');
  const counterToggleBtn = document.getElementById('counter-toggle');
  const counterFields = document.getElementById('counter-fields');
  const seatingDateInput = document.getElementById('seating-date');
  const seatingWindowSelect = document.getElementById('seating-window');
  const seatsQtyEl = document.getElementById('qty-seats');
  const seatsMinusBtn = document.getElementById('seats-minus');
  const seatsPlusBtn = document.getElementById('seats-plus');

  // Set sensible default counter date (tomorrow)
  if (seatingDateInput && !seatingDateInput.value) {
    const tomorrow = new Date(Date.now() + 86400000);
    seatingDateInput.value = tomorrow.toISOString().slice(0, 10);
    seatingDateInput.min = new Date().toISOString().slice(0, 10);
  }

  function formatUsd(amount) {
    return `$${amount.toFixed(2)}`;
  }

  function syncOrderUI() {
    let totalTinCount = 0;
    let tinSubtotal = 0;
    const selectedLabels = [];

    Object.entries(state.tins).forEach(([id, qty]) => {
      totalTinCount += qty;
      tinSubtotal += qty * TINS[id].price;
      if (qty > 0) {
        selectedLabels.push(`${qty} × ${TINS[id].name}`);
      }

      const orderQtyEl = document.getElementById(`qty-${id}`);
      if (orderQtyEl) orderQtyEl.textContent = String(qty);

      const cardStatusEl = document.querySelector(`[data-tin-status="${id}"]`);
      if (cardStatusEl) {
        cardStatusEl.textContent = `${qty} in box`;
        cardStatusEl.classList.toggle('has-items', qty > 0);
      }
    });

    if (boxCountPill) boxCountPill.textContent = String(totalTinCount);

    const counterSubtotal = state.counterEnabled ? state.seats * COUNTER_SEAT_PRICE : 0;
    const grandTotal = tinSubtotal + counterSubtotal;

    if (liveTotalEl) liveTotalEl.textContent = formatUsd(grandTotal);
    if (summaryTotalEl) summaryTotalEl.textContent = formatUsd(grandTotal);
    if (summaryTinsEl) {
      summaryTinsEl.textContent = selectedLabels.length > 0 ? selectedLabels.join(', ') : 'None selected';
    }
    if (summaryCounterEl) {
      if (state.counterEnabled) {
        const seatLabel = state.seats === 1 ? '1 seat' : `${state.seats} seats`;
        const dateVal = seatingDateInput?.value || 'TBD';
        const windowVal = seatingWindowSelect?.value || '';
        summaryCounterEl.textContent = `${seatLabel} · ${dateVal} · ${windowVal}`;
      } else {
        summaryCounterEl.textContent = 'Not included';
      }
    }
    if (seatsQtyEl) seatsQtyEl.textContent = String(state.seats);
  }

  // Add to Tin Box buttons in Section 01
  document.querySelectorAll('[data-add-tin]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-add-tin');
      if (!id || !(id in state.tins)) return;
      state.tins[id] = Math.min(12, state.tins[id] + 1);
      syncOrderUI();
    });
  });

  // Stepper buttons in Section 03
  document.querySelectorAll('.stepper-btn[data-tin]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tin');
      const delta = Number(btn.getAttribute('data-delta') || 0);
      if (!id || !(id in state.tins)) return;
      state.tins[id] = Math.max(0, Math.min(12, state.tins[id] + delta));
      syncOrderUI();
    });
  });

  // Counter reservation toggle & seats
  counterToggleBtn?.addEventListener('click', () => {
    state.counterEnabled = !state.counterEnabled;
    counterToggleBtn.setAttribute('aria-checked', String(state.counterEnabled));
    if (counterFields) counterFields.hidden = !state.counterEnabled;
    syncOrderUI();
  });

  seatsMinusBtn?.addEventListener('click', () => {
    state.seats = Math.max(1, state.seats - 1);
    syncOrderUI();
  });

  seatsPlusBtn?.addEventListener('click', () => {
    state.seats = Math.min(6, state.seats + 1);
    syncOrderUI();
  });

  seatingDateInput?.addEventListener('change', syncOrderUI);
  seatingWindowSelect?.addEventListener('change', syncOrderUI);

  // Form Submission & In-Place Confirmation
  const orderForm = document.getElementById('order-form');
  const formError = document.getElementById('form-error');
  const guestNameInput = document.getElementById('guest-name');
  const guestEmailInput = document.getElementById('guest-email');
  const receiptPlaceholder = document.getElementById('receipt-placeholder');
  const receiptConfirmed = document.getElementById('receipt-confirmed');
  const confirmedCode = document.getElementById('confirmed-code');
  const confirmedName = document.getElementById('confirmed-name');
  const confirmedEmail = document.getElementById('confirmed-email');
  const confirmedTins = document.getElementById('confirmed-tins');
  const confirmedCounter = document.getElementById('confirmed-counter');
  const confirmedTotal = document.getElementById('confirmed-total');
  const resetOrderBtn = document.getElementById('reset-order-btn');

  function showError(message) {
    if (!formError) return;
    formError.textContent = message;
    formError.hidden = false;
  }

  function clearError() {
    if (!formError) return;
    formError.textContent = '';
    formError.hidden = true;
  }

  orderForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    clearError();

    const name = guestNameInput?.value.trim() || '';
    const email = guestEmailInput?.value.trim() || '';
    const totalTins = Object.values(state.tins).reduce((sum, n) => sum + n, 0);

    if (totalTins === 0 && !state.counterEnabled) {
      showError('Select at least one 30 g matcha tin or toggle a counter tasting seat.');
      return;
    }
    if (!name) {
      showError('Enter a name for your mill dispatch label.');
      guestNameInput?.focus();
      return;
    }
    if (!email || !email.includes('@')) {
      showError('Enter a valid email address for mill confirmation.');
      guestEmailInput?.focus();
      return;
    }
    if (state.counterEnabled && !seatingDateInput?.value) {
      showError('Choose a date for your Kyoto counter reservation.');
      seatingDateInput?.focus();
      return;
    }

    const tinSummary = Object.entries(state.tins)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => `${qty} × ${TINS[id].name}`)
      .join(', ') || 'Counter flight only';

    const tinSubtotal = Object.entries(state.tins)
      .reduce((sum, [id, qty]) => sum + qty * TINS[id].price, 0);
    const counterSubtotal = state.counterEnabled ? state.seats * COUNTER_SEAT_PRICE : 0;
    const grandTotal = tinSubtotal + counterSubtotal;

    const codeNum = 1000 + Math.floor(Math.random() * 8999);
    if (confirmedCode) confirmedCode.textContent = `KCH-2026-${codeNum}`;
    if (confirmedName) confirmedName.textContent = name;
    if (confirmedEmail) confirmedEmail.textContent = email;
    if (confirmedTins) confirmedTins.textContent = tinSummary;
    if (confirmedCounter) {
      confirmedCounter.textContent = state.counterEnabled
        ? `${state.seats} seat(s) · ${seatingDateInput.value} · ${seatingWindowSelect.value}`
        : 'Not reserved';
    }
    if (confirmedTotal) confirmedTotal.textContent = formatUsd(grandTotal);

    if (receiptPlaceholder) receiptPlaceholder.hidden = true;
    if (receiptConfirmed) receiptConfirmed.hidden = false;
  });

  resetOrderBtn?.addEventListener('click', () => {
    clearError();
    if (receiptConfirmed) receiptConfirmed.hidden = true;
    if (receiptPlaceholder) receiptPlaceholder.hidden = false;
  });

  syncOrderUI();

// Live status announcer
  const liveAnnouncer = document.getElementById('live-announcer');
  function announce(message) {
    if (!liveAnnouncer || !message) return;
    liveAnnouncer.textContent = '';
    requestAnimationFrame(() => {
      liveAnnouncer.textContent = message;
    });
  }

// Roving tabindex keyboard navigation for cultivar filter and prep tablists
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
  wireRovingTablist('.prep-tabs', '.prep-tab');

// Slash key shortcut focuses cultivar filter tabs
  document.addEventListener('keydown', (event) => {
    const tag = document.activeElement?.tagName;
    if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
      event.preventDefault();
      const firstTab = document.querySelector('.filter-tab[aria-selected="true"]') || document.querySelector('.filter-tab');
      firstTab?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstTab?.focus({ preventScroll: true });
    }
  });

// Restore focus to menu button on Escape when mobile drawer is open
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navDrawer?.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

// Persist tin box quantities and counter seat state in localStorage
  const KOICHA_STORAGE_KEY = 'koicha_uji_box_v1';
  function saveTinState() {
    try {
      localStorage.setItem(KOICHA_STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }
  try {
    const raw = localStorage.getItem(KOICHA_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.tins) {
        Object.keys(state.tins).forEach((id) => {
          const val = Number(parsed.tins[id]);
          if (Number.isInteger(val) && val >= 0 && val <= 12) {
            state.tins[id] = val;
          }
        });
      }
      if (typeof parsed?.counterEnabled === 'boolean') state.counterEnabled = parsed.counterEnabled;
      if (Number.isInteger(parsed?.seats) && parsed.seats >= 1 && parsed.seats <= 6) state.seats = parsed.seats;
      syncOrderUI();
    }
  } catch {}
  document.getElementById('order')?.addEventListener('click', saveTinState);
  document.getElementById('mill')?.addEventListener('click', saveTinState);

// IntersectionObserver scroll-spy for top navigation links
  const topNavLinks = [...document.querySelectorAll('.topbar-links a')];
  if ('IntersectionObserver' in window && topNavLinks.length) {
    const targets = ['mill', 'preparation', 'order', 'contact'];
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const href = '#' + entry.target.id;
            topNavLinks.forEach((link) => {
              link.classList.toggle('is-current', link.getAttribute('href') === href);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );
    targets.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

// Announce cultivar filters, preparation tabs, and order confirmation
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const count = document.querySelectorAll('.cultivar-card:not([hidden])').length;
      announce(`Showing ${count} cultivars in ${tab.textContent.trim()}`);
    });
  });
  document.querySelectorAll('.prep-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      announce(`Preparation mode switched to ${tab.textContent.trim()}`);
    });
  });
  orderForm?.addEventListener('submit', () => {
    if (receiptConfirmed && !receiptConfirmed.hidden && confirmedCode) {
      announce(`Mill order confirmed with code ${confirmedCode.textContent}`);
    }
  });

// Print mill slip trigger
  document.getElementById('print-receipt-btn')?.addEventListener('click', () => {
    window.print();
  });
})();
