(() => {
  'use strict';

  const STORAGE_KEY = 'kuura_reservation_v1';
  const TIER_CATALOG = {
    shared: { label: 'Shared Evening', price: 45, perPerson: true },
    twilight: { label: 'Twilight Private', price: 180, perPerson: false },
    solstice: { label: 'Solstice Midnight', price: 240, perPerson: false }
  };

  const announcer = document.getElementById('live-announcer');
  function announce(message) {
    if (!announcer) return;
    announcer.textContent = '';
    requestAnimationFrame(() => {
      announcer.textContent = message;
    });
  }

  function getLocalDateIso(offsetDays = 0) {
    const now = new Date();
    now.setDate(now.getDate() + offsetDays);
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  /* =========================================================
     1. Reveal Observer
     ========================================================= */
  function initReveals() {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!nodes.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    requestAnimationFrame(() => {
      const foldThreshold = window.innerHeight * 0.92;
      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top <= foldThreshold) {
          node.classList.add('is-visible');
        } else {
          observer.observe(node);
        }
      });
    });
  }

  /* =========================================================
     2. Wall-Clock Contrast Timer
     ========================================================= */
  function initContrastTimer() {
    const display = document.getElementById('timer-display');
    const stageLabel = document.getElementById('timer-stage-label');
    const statusText = document.getElementById('timer-status');
    const toggleBtn = document.getElementById('timer-toggle');
    const resetBtn = document.getElementById('timer-reset');
    const progressFill = document.getElementById('timer-progress');
    const presetBtns = Array.from(document.querySelectorAll('.preset-btn'));

    if (!display || !toggleBtn || !resetBtn || !presetBtns.length) return;

    let totalSeconds = 900;
    let remainingMs = totalSeconds * 1000;
    let currentLabel = '15m Sauna';
    let isRunning = false;
    let endTimestampMs = 0;
    let tickId = null;

    function formatClock(ms) {
      const clampedSeconds = Math.max(0, Math.ceil(ms / 1000));
      const mins = Math.floor(clampedSeconds / 60);
      const secs = clampedSeconds % 60;
      return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function renderTimer() {
      display.textContent = formatClock(remainingMs);
      display.classList.toggle('is-running', isRunning);
      if (progressFill) {
        const ratio = totalSeconds > 0 ? Math.max(0, Math.min(1, remainingMs / (totalSeconds * 1000))) : 0;
        progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      toggleBtn.textContent = isRunning ? 'Pause' : remainingMs === 0 ? 'Restart' : remainingMs < totalSeconds * 1000 ? 'Resume' : 'Start';
    }

    function stopTicker() {
      if (tickId !== null) {
        clearInterval(tickId);
        tickId = null;
      }
    }

    function syncClock() {
      if (!isRunning) return;
      const delta = endTimestampMs - Date.now();
      if (delta <= 0) {
        remainingMs = 0;
        isRunning = false;
        stopTicker();
        if (statusText) statusText.textContent = `${currentLabel} complete · Ready for next round`;
        announce(`${currentLabel} interval complete`);
        renderTimer();
        return;
      }
      remainingMs = delta;
      renderTimer();
    }

    function startTimer() {
      if (remainingMs <= 0) {
        remainingMs = totalSeconds * 1000;
      }
      isRunning = true;
      endTimestampMs = Date.now() + remainingMs;
      if (statusText) statusText.textContent = 'Running · Anchored to system clock';
      stopTicker();
      tickId = setInterval(syncClock, 200);
      renderTimer();
      announce(`${currentLabel} timer started`);
    }

    function pauseTimer() {
      syncClock();
      isRunning = false;
      stopTicker();
      if (statusText) statusText.textContent = 'Paused · Wall-clock position held';
      renderTimer();
      announce(`${currentLabel} timer paused`);
    }

    function resetTimer() {
      isRunning = false;
      stopTicker();
      remainingMs = totalSeconds * 1000;
      if (statusText) statusText.textContent = 'Ready · Anchored to system clock';
      renderTimer();
      announce(`${currentLabel} timer reset`);
    }

    function selectPreset(btn) {
      const nextSeconds = Number(btn.dataset.seconds) || 900;
      const nextLabel = btn.dataset.label || btn.textContent.trim();

      presetBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      totalSeconds = nextSeconds;
      currentLabel = nextLabel;
      if (stageLabel) stageLabel.textContent = nextLabel;
      resetTimer();
    }

    toggleBtn.addEventListener('click', () => {
      if (isRunning) {
        pauseTimer();
      } else {
        startTimer();
      }
    });

    resetBtn.addEventListener('click', resetTimer);

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => selectPreset(btn));
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && isRunning) {
        syncClock();
      }
    });

    renderTimer();
  }

  /* =========================================================
     3. Session Tier Filter + Reservation Sync
     ========================================================= */
  function initBookingSystem() {
    const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
    const tierCards = Array.from(document.querySelectorAll('.tier-card'));
    const tierSelectBtns = Array.from(document.querySelectorAll('[data-select-tier]'));

    const form = document.getElementById('booking-form');
    const tierSelect = document.getElementById('booking-tier');
    const dateInput = document.getElementById('booking-date');
    const slotButtons = Array.from(document.querySelectorAll('.slot-btn'));
    const slotHidden = document.getElementById('booking-slot');
    const guestsDecBtn = document.getElementById('guests-dec');
    const guestsIncBtn = document.getElementById('guests-inc');
    const guestsOutput = document.getElementById('guests-value');
    const guestsHidden = document.getElementById('booking-guests');
    const nameInput = document.getElementById('booking-name');
    const emailInput = document.getElementById('booking-email');
    const summaryBreakdown = document.getElementById('summary-breakdown');
    const summaryTotal = document.getElementById('summary-total');

    const errorDate = document.getElementById('error-date');
    const errorName = document.getElementById('error-name');
    const errorEmail = document.getElementById('error-email');

    const confirmationCard = document.getElementById('confirmation-card');
    const confirmRef = document.getElementById('confirm-ref');
    const confirmTier = document.getElementById('confirm-tier');
    const confirmDatetime = document.getElementById('confirm-datetime');
    const confirmGuests = document.getElementById('confirm-guests');
    const confirmTotal = document.getElementById('confirm-total');
    const confirmGuestInfo = document.getElementById('confirm-guest-info');
    const resetBookingBtn = document.getElementById('reset-booking');

    if (!form || !tierSelect || !dateInput || !guestsOutput || !guestsHidden) return;

    const todayIso = getLocalDateIso(0);
    const defaultDateIso = getLocalDateIso(1);
    dateInput.min = todayIso;
    if (!dateInput.value) {
      dateInput.value = defaultDateIso;
    }

    let selectedTier = tierSelect.value || 'shared';
    let selectedSlot = slotHidden ? slotHidden.value : '16:00';
    let guestCount = Number(guestsHidden.value) || 2;

    function computeTotal(tierKey, guests) {
      const info = TIER_CATALOG[tierKey] || TIER_CATALOG.shared;
      return info.perPerson ? info.price * guests : info.price;
    }

    function syncTierCards(tierKey) {
      tierCards.forEach((card) => {
        const isMatch = card.dataset.tier === tierKey;
        card.classList.toggle('is-selected', isMatch);
        const btn = card.querySelector('[data-select-tier]');
        if (btn) {
          btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
          btn.textContent = isMatch ? 'Selected tier' : 'Select tier';
        }
      });
    }

    function updateSummary() {
      const info = TIER_CATALOG[selectedTier] || TIER_CATALOG.shared;
      const total = computeTotal(selectedTier, guestCount);
      const guestLabel = guestCount === 1 ? '1 guest' : `${guestCount} guests`;

      if (summaryBreakdown) {
        summaryBreakdown.textContent = info.perPerson
          ? `${info.label} · ${guestLabel} × €${info.price}`
          : `${info.label} · Private cabin (${guestLabel})`;
      }
      if (summaryTotal) {
        summaryTotal.textContent = `€${total}`;
      }
    }

    function setTier(tierKey, shouldScroll = false) {
      if (!TIER_CATALOG[tierKey]) return;
      selectedTier = tierKey;
      tierSelect.value = tierKey;
      syncTierCards(tierKey);
      updateSummary();
      announce(`${TIER_CATALOG[tierKey].label} selected`);

      if (shouldScroll) {
        const reserveSection = document.getElementById('reserve');
        if (reserveSection) {
          reserveSection.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }
      }
    }

    function setGuests(nextCount) {
      guestCount = Math.max(1, Math.min(8, nextCount));
      guestsOutput.textContent = String(guestCount);
      guestsHidden.value = String(guestCount);
      if (guestsDecBtn) guestsDecBtn.disabled = guestCount <= 1;
      if (guestsIncBtn) guestsIncBtn.disabled = guestCount >= 8;
      updateSummary();
    }

    function setSlot(slotValue) {
      selectedSlot = slotValue;
      if (slotHidden) slotHidden.value = slotValue;
      slotButtons.forEach((btn) => {
        const active = btn.dataset.slot === slotValue;
        btn.classList.toggle('is-selected', active);
        btn.setAttribute('aria-checked', active ? 'true' : 'false');
      });
    }

    function setFieldError(input, errorEl, message) {
      if (errorEl) errorEl.textContent = message;
      if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    function validateForm() {
      let valid = true;
      const dateVal = dateInput.value.trim();
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();

      if (!dateVal) {
        setFieldError(dateInput, errorDate, 'Select a session date.');
        valid = false;
      } else if (dateVal < todayIso) {
        setFieldError(dateInput, errorDate, 'Choose today or a future date.');
        valid = false;
      } else {
        setFieldError(dateInput, errorDate, '');
      }

      if (nameVal.length < 2) {
        setFieldError(nameInput, errorName, 'Enter your full name.');
        valid = false;
      } else {
        setFieldError(nameInput, errorName, '');
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailVal)) {
        setFieldError(emailInput, errorEmail, 'Enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailInput, errorEmail, '');
      }

      return valid;
    }

    function showConfirmation(record) {
      if (!confirmationCard) return;
      const guestLabel = record.guests === 1 ? '1 guest' : `${record.guests} guests`;
      if (confirmRef) confirmRef.textContent = record.ref;
      if (confirmTier) confirmTier.textContent = record.tierLabel;
      if (confirmDatetime) confirmDatetime.textContent = `${record.date} · ${record.slot}`;
      if (confirmGuests) confirmGuests.textContent = guestLabel;
      if (confirmTotal) confirmTotal.textContent = `€${record.total}`;
      if (confirmGuestInfo) confirmGuestInfo.textContent = `${record.name} (${record.email})`;

      form.hidden = true;
      confirmationCard.hidden = false;
      announce(`Reservation ${record.ref} confirmed for ${record.date} at ${record.slot}`);
    }

    function restoreForm() {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {
        // Storage access unavailable
      }
      if (confirmationCard) confirmationCard.hidden = true;
      form.hidden = false;
      announce('Booking form reopened');
    }

    // Filter tabs in Chapter 02
    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter || 'all';
        filterTabs.forEach((item) => {
          const active = item === tab;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        tierCards.forEach((card) => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.hidden = !show;
        });
      });
    });

    tierSelectBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tierKey = btn.dataset.selectTier;
        if (confirmationCard && !confirmationCard.hidden) {
          restoreForm();
        }
        setTier(tierKey, true);
      });
    });

    tierSelect.addEventListener('change', () => {
      setTier(tierSelect.value, false);
    });

    slotButtons.forEach((btn) => {
      btn.addEventListener('click', () => setSlot(btn.dataset.slot || '16:00'));
    });

    if (guestsDecBtn) {
      guestsDecBtn.addEventListener('click', () => setGuests(guestCount - 1));
    }
    if (guestsIncBtn) {
      guestsIncBtn.addEventListener('click', () => setGuests(guestCount + 1));
    }

    [dateInput, nameInput, emailInput].forEach((input) => {
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateForm();
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateForm()) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const info = TIER_CATALOG[selectedTier] || TIER_CATALOG.shared;
      const total = computeTotal(selectedTier, guestCount);
      const refCode = `KUU-${String(Math.floor(1000 + Math.random() * 9000))}`;

      const record = {
        ref: refCode,
        tier: selectedTier,
        tierLabel: info.label,
        date: dateInput.value.trim(),
        slot: selectedSlot,
        guests: guestCount,
        total,
        name: nameInput.value.trim(),
        email: emailInput.value.trim()
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      } catch (_) {
        // Storage access unavailable
      }

      showConfirmation(record);
    });

    if (resetBookingBtn) {
      resetBookingBtn.addEventListener('click', restoreForm);
    }

    // Hydrate persisted reservation if present
    setGuests(guestCount);
    setSlot(selectedSlot);
    setTier(selectedTier, false);

    try {
      const savedRaw = localStorage.getItem(STORAGE_KEY);
      if (savedRaw) {
        const saved = JSON.parse(savedRaw);
        if (saved && saved.ref && saved.tier && TIER_CATALOG[saved.tier]) {
          setTier(saved.tier, false);
          setGuests(Number(saved.guests) || 2);
          setSlot(saved.slot || '16:00');
          if (saved.date) dateInput.value = saved.date;
          if (saved.name) nameInput.value = saved.name;
          if (saved.email) emailInput.value = saved.email;
          showConfirmation(saved);
        }
      }
    } catch (_) {
      // Ignore malformed storage entries
    }
  }

  initReveals();
  initContrastTimer();
  initBookingSystem();
})();
