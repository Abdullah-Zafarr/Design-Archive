(() => {
  'use strict';

  const STORAGE_KEY = 'oltremare_parcel_v1';

  const BINDER_FORMULAS = {
    tempera: {
      binderLabel: 'Fresh hen egg yolk',
      binderRatio: 1.0,
      binderUnit: 'g',
      diluentLabel: 'Distilled spring water',
      diluentRatio: 0.35,
      diluentUnit: 'ml',
      baseMinutes: 14,
      minutesPerGram: 0.32,
      instruction:
        'Rub dry pigment with water to a stiff paste before folding in strained egg yolk.',
    },
    linseed: {
      binderLabel: 'Cold-pressed linseed oil',
      binderRatio: 0.48,
      binderUnit: 'ml',
      diluentLabel: 'Beeswax paste (2%)',
      diluentRatio: 0.02,
      diluentUnit: 'g',
      baseMinutes: 20,
      minutesPerGram: 0.56,
      instruction:
        'Add oil drop by drop under the porphyry muller until the ribbon pulls cleanly without tearing.',
    },
    gum: {
      binderLabel: 'Gum arabic solution (1:2)',
      binderRatio: 0.72,
      binderUnit: 'ml',
      diluentLabel: 'Wildflower honey',
      diluentRatio: 0.08,
      diluentUnit: 'ml',
      baseMinutes: 16,
      minutesPerGram: 0.44,
      instruction:
        'Mull pigment with gum solution first, then work in honey to keep dried watercolor pans supple.',
    },
  };

  /* ---------------------------
     State & Persistence
     --------------------------- */
  let parcel = loadParcel();
  let activeBinder = 'tempera';
  let activeGrams = 25;
  let lastTriggerEl = null;

  function loadParcel() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveParcel() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parcel));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }

  /* ---------------------------
     Filter Tabs (01 / Ledger)
     --------------------------- */
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const pigmentCards = Array.from(document.querySelectorAll('.pigment-card'));
  const emptyState = document.getElementById('ledger-empty');
  const resetFilterBtn = document.getElementById('reset-filter-btn');

  function applyFilter(category) {
    let visibleCount = 0;
    filterTabs.forEach((tab) => {
      const isMatch = tab.dataset.filter === category;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    pigmentCards.forEach((card) => {
      const show = category === 'all' || card.dataset.category === category;
      card.hidden = !show;
      if (show) {
        visibleCount += 1;
        card.classList.add('is-visible');
      }
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  filterTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      applyFilter(tab.dataset.filter || 'all');
    });

    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const dir = event.key === 'ArrowRight' ? 1 : -1;
      const next = filterTabs[(index + dir + filterTabs.length) % filterTabs.length];
      next.focus();
      applyFilter(next.dataset.filter || 'all');
    });
  });

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => applyFilter('all'));
  }

  /* ---------------------------
     Card Weight & Add to Parcel
     --------------------------- */
  pigmentCards.forEach((card) => {
    const weightButtons = Array.from(card.querySelectorAll('.weight-btn'));
    const priceDisplay = card.querySelector('[data-price-display]');
    const addBtn = card.querySelector('.add-parcel-btn');

    let selectedWeight = 10;
    let selectedPrice = Number(weightButtons[0]?.dataset.price || 0);

    weightButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedWeight = Number(btn.dataset.weight);
        selectedPrice = Number(btn.dataset.price);

        weightButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-pressed', String(active));
        });

        if (priceDisplay) {
          priceDisplay.textContent = `€${selectedPrice}`;
        }
      });
    });

    if (addBtn) {
      addBtn.addEventListener('click', () => {
        addToParcel({
          id: card.dataset.id,
          name: card.dataset.name,
          swatch: card.dataset.swatch,
          weight: selectedWeight,
          price: selectedPrice,
        });

        addBtn.classList.add('is-added');
        addBtn.textContent = `Added · ${selectedWeight} g`;
        window.setTimeout(() => {
          addBtn.classList.remove('is-added');
          addBtn.textContent = 'Add to parcel';
        }, 1100);
      });
    }
  });

  /* ---------------------------
     Parcel Drawer Management
     --------------------------- */
  const parcelDrawer = document.getElementById('parcel-drawer');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const openParcelBtn = document.getElementById('open-parcel-btn');
  const ledgerParcelBtn = document.getElementById('ledger-parcel-btn');
  const closeParcelBtn = document.getElementById('close-parcel-btn');
  const openMenuBtn = document.getElementById('open-menu-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const parcelItemsWrap = document.getElementById('parcel-items-wrap');
  const parcelTotalGramsEl = document.getElementById('parcel-total-grams');
  const parcelSubtotalEl = document.getElementById('parcel-subtotal');
  const headerParcelCount = document.getElementById('header-parcel-count');
  const ledgerParcelCount = document.getElementById('ledger-parcel-count');
  const reserveBtn = document.getElementById('parcel-reserve-btn');
  const clearBtn = document.getElementById('parcel-clear-btn');
  const parcelStatus = document.getElementById('parcel-status');

  function addToParcel(item) {
    const existing = parcel.find(
      (entry) => entry.id === item.id && entry.weight === item.weight
    );
    if (existing) {
      existing.qty += 1;
    } else {
      parcel.push({ ...item, qty: 1 });
    }
    saveParcel();
    renderParcel();
  }

  function updateQty(index, delta) {
    const entry = parcel[index];
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) {
      parcel.splice(index, 1);
    }
    saveParcel();
    renderParcel();
  }

  function removeItem(index) {
    parcel.splice(index, 1);
    saveParcel();
    renderParcel();
  }

  function renderParcel() {
    const totalCount = parcel.reduce((sum, item) => sum + item.qty, 0);
    const totalGrams = parcel.reduce((sum, item) => sum + item.weight * item.qty, 0);
    const subtotal = parcel.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (headerParcelCount) headerParcelCount.textContent = String(totalCount);
    if (ledgerParcelCount) ledgerParcelCount.textContent = String(totalCount);
    if (parcelTotalGramsEl) parcelTotalGramsEl.textContent = `${totalGrams} g`;
    if (parcelSubtotalEl) parcelSubtotalEl.textContent = `€${subtotal}`;
    if (reserveBtn) reserveBtn.disabled = parcel.length === 0;
    if (clearBtn) clearBtn.disabled = parcel.length === 0;

    if (!parcelItemsWrap) return;

    if (parcel.length === 0) {
      parcelItemsWrap.innerHTML = `
        <div class="drawer-empty">
          <span class="empty-badge">00</span>
          <p class="empty-copy">Your paper parcel is empty.</p>
          <button type="button" class="reset-filter-btn" id="drawer-browse-btn">Browse pigments</button>
        </div>
      `;
      const browseBtn = document.getElementById('drawer-browse-btn');
      if (browseBtn) {
        browseBtn.addEventListener('click', () => {
          closeAllDrawers();
          document.getElementById('ledger')?.scrollIntoView({ behavior: 'smooth' });
        });
      }
      return;
    }

    const list = document.createElement('ul');
    list.className = 'parcel-list';

    parcel.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'parcel-item';
      li.innerHTML = `
        <div class="parcel-item-swatch" style="--item-swatch: ${item.swatch};"></div>
        <div>
          <div class="parcel-item-top">
            <h3 class="parcel-item-name">${item.name}</h3>
            <span class="parcel-item-price">€${item.price * item.qty}</span>
          </div>
          <p class="parcel-item-weight tabular">${item.weight} g packet · €${item.price} each</p>
          <div class="parcel-item-controls">
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-action="dec" aria-label="Decrease quantity of ${item.name}">−</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-action="inc" aria-label="Increase quantity of ${item.name}">+</button>
            </div>
            <button type="button" class="parcel-remove-btn" aria-label="Remove ${item.name} from parcel">Remove</button>
          </div>
        </div>
      `;

      li.querySelector('[data-action="dec"]').addEventListener('click', () => updateQty(index, -1));
      li.querySelector('[data-action="inc"]').addEventListener('click', () => updateQty(index, 1));
      li.querySelector('.parcel-remove-btn').addEventListener('click', () => removeItem(index));
      list.appendChild(li);
    });

    parcelItemsWrap.innerHTML = '';
    parcelItemsWrap.appendChild(list);
  }

  function openDrawer(drawerEl, triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    if (parcelStatus) parcelStatus.hidden = true;
    if (backdrop) backdrop.hidden = false;
    if (drawerEl) drawerEl.hidden = false;
    if (triggerEl && triggerEl.hasAttribute('aria-expanded')) {
      triggerEl.setAttribute('aria-expanded', 'true');
    }
    const closeTarget = drawerEl?.querySelector('.drawer-close');
    closeTarget?.focus();
  }

  function closeAllDrawers() {
    if (parcelDrawer) parcelDrawer.hidden = true;
    if (mobileNavDrawer) mobileNavDrawer.hidden = true;
    if (backdrop) backdrop.hidden = true;
    openParcelBtn?.setAttribute('aria-expanded', 'false');
    openMenuBtn?.setAttribute('aria-expanded', 'false');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  openParcelBtn?.addEventListener('click', () => openDrawer(parcelDrawer, openParcelBtn));
  ledgerParcelBtn?.addEventListener('click', () => openDrawer(parcelDrawer, ledgerParcelBtn));
  closeParcelBtn?.addEventListener('click', closeAllDrawers);

  openMenuBtn?.addEventListener('click', () => openDrawer(mobileNavDrawer, openMenuBtn));
  closeMenuBtn?.addEventListener('click', closeAllDrawers);
  backdrop?.addEventListener('click', closeAllDrawers);

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeAllDrawers);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && (!parcelDrawer?.hidden || !mobileNavDrawer?.hidden)) {
      closeAllDrawers();
    }
  });

  clearBtn?.addEventListener('click', () => {
    parcel = [];
    saveParcel();
    renderParcel();
    if (parcelStatus) {
      parcelStatus.hidden = false;
      parcelStatus.textContent = 'Parcel cleared.';
    }
  });

  reserveBtn?.addEventListener('click', () => {
    if (parcel.length === 0) return;
    const totalGrams = parcel.reduce((sum, item) => sum + item.weight * item.qty, 0);
    if (parcelStatus) {
      parcelStatus.hidden = false;
      parcelStatus.textContent = `${totalGrams} g parcel held at Via dei Serragli counter for 48 hours.`;
    }
  });

  /* ---------------------------
     Binder Ratio Calculator
     --------------------------- */
  const binderTabs = Array.from(document.querySelectorAll('.binder-tab'));
  const gramsRange = document.getElementById('pigment-grams-range');
  const gramsDisplay = document.getElementById('calc-grams-display');
  const presetButtons = Array.from(document.querySelectorAll('.preset-btn'));

  const outPigment = document.getElementById('out-pigment');
  const outBinderLabel = document.getElementById('out-binder-label');
  const outBinder = document.getElementById('out-binder');
  const outDiluentLabel = document.getElementById('out-diluent-label');
  const outDiluent = document.getElementById('out-diluent');
  const outTime = document.getElementById('out-time');
  const outInstruction = document.getElementById('out-instruction');

  function updateCalculator() {
    const spec = BINDER_FORMULAS[activeBinder];
    if (!spec) return;

    const binderAmount = (activeGrams * spec.binderRatio).toFixed(1);
    const diluentAmount = (activeGrams * spec.diluentRatio).toFixed(1);
    const mullMinutes = Math.round(spec.baseMinutes + activeGrams * spec.minutesPerGram);

    if (gramsDisplay) gramsDisplay.textContent = `${activeGrams} g`;
    if (gramsRange) gramsRange.value = String(activeGrams);
    if (outPigment) outPigment.textContent = `${activeGrams.toFixed(1)} g`;
    if (outBinderLabel) outBinderLabel.textContent = spec.binderLabel;
    if (outBinder) outBinder.textContent = `${binderAmount} ${spec.binderUnit}`;
    if (outDiluentLabel) outDiluentLabel.textContent = spec.diluentLabel;
    if (outDiluent) outDiluent.textContent = `${diluentAmount} ${spec.diluentUnit}`;
    if (outTime) outTime.textContent = `${mullMinutes} min`;
    if (outInstruction) outInstruction.textContent = spec.instruction;

    binderTabs.forEach((tab) => {
      const selected = tab.dataset.binder === activeBinder;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });

    presetButtons.forEach((btn) => {
      const selected = Number(btn.dataset.grams) === activeGrams;
      btn.classList.toggle('is-active', selected);
    });
  }

  binderTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeBinder = tab.dataset.binder || 'tempera';
      updateCalculator();
    });
  });

  gramsRange?.addEventListener('input', () => {
    activeGrams = Number(gramsRange.value);
    updateCalculator();
  });

  presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGrams = Number(btn.dataset.grams || 25);
      updateCalculator();
    });
  });

  /* ---------------------------
     Commission Form Validation
     --------------------------- */
  const commissionForm = document.getElementById('commission-form');
  const commissionConfirmation = document.getElementById('commission-confirmation');
  const confirmTicketId = document.getElementById('confirm-ticket-id');
  const confirmSummary = document.getElementById('confirm-summary');
  const commissionResetBtn = document.getElementById('commission-reset-btn');

  function setFieldError(inputId, errId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (err) err.textContent = message;
  }

  commissionForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const pigment = document.getElementById('comm-pigment').value.trim();
    const weight = Number(document.getElementById('comm-weight').value);
    const binder = document.getElementById('comm-binder').value;
    const name = document.getElementById('comm-name').value.trim();
    const email = document.getElementById('comm-email').value.trim();

    let valid = true;

    if (!pigment) {
      setFieldError('comm-pigment', 'err-pigment', 'Choose a pigment to mill.');
      valid = false;
    } else {
      setFieldError('comm-pigment', 'err-pigment', '');
    }

    if (!Number.isFinite(weight) || weight < 10 || weight > 500) {
      setFieldError('comm-weight', 'err-weight', 'Enter between 10 g and 500 g.');
      valid = false;
    } else {
      setFieldError('comm-weight', 'err-weight', '');
    }

    if (name.length < 2) {
      setFieldError('comm-name', 'err-name', 'Enter your name or studio.');
      valid = false;
    } else {
      setFieldError('comm-name', 'err-name', '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('comm-email', 'err-email', 'Enter a valid email address.');
      valid = false;
    } else {
      setFieldError('comm-email', 'err-email', '');
    }

    if (!valid) return;

    const ticketNum = 408 + (weight % 91);
    if (confirmTicketId) confirmTicketId.textContent = `Commission #OLT-${ticketNum}`;
    if (confirmSummary) {
      confirmSummary.textContent = `${weight} g of ${pigment} (${binder}) logged for ${name}. Reply sent to ${email}.`;
    }
    commissionForm.hidden = true;
    if (commissionConfirmation) commissionConfirmation.hidden = false;
  });

  commissionResetBtn?.addEventListener('click', () => {
    commissionForm?.reset();
    ['comm-pigment', 'comm-weight', 'comm-name', 'comm-email'].forEach((id) => {
      document.getElementById(id)?.setAttribute('aria-invalid', 'false');
    });
    ['err-pigment', 'err-weight', 'err-name', 'err-email'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = '';
    });
    if (commissionConfirmation) commissionConfirmation.hidden = true;
    if (commissionForm) commissionForm.hidden = false;
    document.getElementById('comm-pigment')?.focus();
  });

  /* ---------------------------
     Scroll Reveal Observer
     --------------------------- */
  const revealNodes = Array.from(document.querySelectorAll('.reveal'));

  function initReveals() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealNodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    requestAnimationFrame(() => {
      revealNodes.forEach((node) => {
        if (node.getBoundingClientRect().top < window.innerHeight * 0.92) {
          node.classList.add('is-visible');
        }
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    revealNodes.forEach((node) => {
      if (!node.classList.contains('is-visible')) {
        observer.observe(node);
      }
    });
  }

  /* ---------------------------
     Init
     --------------------------- */
  renderParcel();
  updateCalculator();
  initReveals();
})();
