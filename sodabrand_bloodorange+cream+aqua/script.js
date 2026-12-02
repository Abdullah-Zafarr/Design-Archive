(() => {
  const STORAGE_KEY = 'sanguina_crate_v1';
  const PACK_PRICE = 32;
  const CANS_PER_PACK = 12;

  const FLAVOURS = {
    tarocco: {
      sku: 'SNG-01 · ETNA EAST SLOPE',
      name: 'Tarocco Blood Orange',
      notes:
        'Ruby-fleshed Tarocco Nocellara juice pressed whole with cold-macerated rind oil and crisp spring carbonation. Bright raspberry-citrus finish with clean bitterness.',
      brix: '10.4 °Bx',
      acidity: '3.15 pH',
      juice: '18% Pressed',
      sugar: '0.0 g',
      price: '€32.00',
    },
    moro: {
      sku: 'SNG-02 · LENTINI TERRACE',
      name: 'Moro & Bergamot',
      notes:
        'Deep anthocyanin-rich Moro oranges balanced with cold-pressed Calabrian bergamot zest. Dry, structured tannin edge built for aperitivo service over ice.',
      brix: '9.6 °Bx',
      acidity: '2.98 pH',
      juice: '16% Pressed',
      sugar: '0.0 g',
      price: '€32.00',
    },
    mandarino: {
      sku: 'SNG-03 · CIACULLI GROVE',
      name: 'Etna Mandarino',
      notes:
        'Late-harvest Sicilian mandarin juice paired with green leaf petitgrain distillation. Aromatic orchard sweetness tempered by bright volcanic mineral fizz.',
      brix: '10.8 °Bx',
      acidity: '3.32 pH',
      juice: '20% Pressed',
      sugar: '0.0 g',
      price: '€32.00',
    },
  };

  let crate = loadCrate();
  let lastFocusedTrigger = null;

  const openBagBtn = document.getElementById('open-bag-btn');
  const closeBagBtn = document.getElementById('close-bag-btn');
  const headerBagCount = document.getElementById('header-bag-count');
  const inlineBagCount = document.getElementById('inline-bag-count');
  const viewCrateBtn = document.getElementById('view-crate-btn');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const crateDrawer = document.getElementById('crate-drawer');
  const drawerEmpty = document.getElementById('drawer-empty');
  const crateItemsList = document.getElementById('crate-items');
  const drawerFooter = document.getElementById('drawer-footer');
  const summaryCans = document.getElementById('summary-cans');
  const summaryShipping = document.getElementById('summary-shipping');
  const summaryTotal = document.getElementById('summary-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  const checkoutStatus = document.getElementById('checkout-status');
  const emptyAddTarocco = document.getElementById('empty-add-tarocco');

  const flavourTabs = Array.from(document.querySelectorAll('.flavour-tab[role="tab"]'));
  const flavourPanel = document.getElementById('flavour-panel');
  const panelSku = document.getElementById('panel-sku');
  const panelTitle = document.getElementById('panel-title');
  const panelSwatch = document.getElementById('panel-swatch');
  const panelNotes = document.getElementById('panel-notes');
  const specBrix = document.getElementById('spec-brix');
  const specAcidity = document.getElementById('spec-acidity');
  const specJuice = document.getElementById('spec-juice');
  const specSugar = document.getElementById('spec-sugar');
  const panelPrice = document.getElementById('panel-price');
  const addCrateBtn = document.getElementById('add-crate-btn');

  const cityTabs = Array.from(document.querySelectorAll('.city-tab[role="tab"]'));
  const stockistRows = Array.from(document.querySelectorAll('.stockist-row'));
  const stockistStatus = document.getElementById('stockist-status');

  const tradeForm = document.getElementById('trade-form');
  const tradeError = document.getElementById('trade-error');
  const tradeConfirmation = document.getElementById('trade-confirmation');
  const tradeConfirmSummary = document.getElementById('trade-confirm-summary');
  const tradeResetBtn = document.getElementById('trade-reset-btn');

  function loadCrate() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCrate() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(crate));
    } catch {
      // Ignore storage quota errors in restricted contexts
    }
  }

  function getCratePackCount() {
    return Object.values(crate).reduce((sum, qty) => sum + Number(qty || 0), 0);
  }

  function formatEuro(amount) {
    return `€${amount.toFixed(2)}`;
  }

  function renderCrate() {
    const entries = Object.entries(crate).filter(([key, qty]) => FLAVOURS[key] && qty > 0);
    const totalPacks = entries.reduce((sum, [, qty]) => sum + qty, 0);

    if (headerBagCount) headerBagCount.textContent = String(totalPacks);
    if (inlineBagCount) inlineBagCount.textContent = String(totalPacks);
    if (openBagBtn) {
      openBagBtn.setAttribute(
        'aria-label',
        `Open crate bag, ${totalPacks} ${totalPacks === 1 ? 'pack' : 'packs'}`
      );
    }

    if (!crateItemsList || !drawerEmpty || !drawerFooter) return;

    if (entries.length === 0) {
      drawerEmpty.hidden = false;
      crateItemsList.hidden = true;
      drawerFooter.hidden = true;
      crateItemsList.innerHTML = '';
      if (checkoutStatus) checkoutStatus.hidden = true;
      return;
    }

    drawerEmpty.hidden = true;
    crateItemsList.hidden = false;
    drawerFooter.hidden = false;

    crateItemsList.innerHTML = entries
      .map(([key, qty]) => {
        const item = FLAVOURS[key];
        const lineTotal = qty * PACK_PRICE;
        return `
          <li class="crate-item" data-crate-key="${key}">
            <div class="crate-item-head">
              <div>
                <h3 class="crate-item-name">${item.name}</h3>
                <p class="crate-item-sub">12 × 330 ml cans · ${formatEuro(PACK_PRICE)} / pack</p>
              </div>
              <span class="crate-item-price">${formatEuro(lineTotal)}</span>
            </div>
            <div class="crate-item-controls">
              <div class="qty-stepper" aria-label="Quantity for ${item.name}">
                <button type="button" class="qty-btn" data-qty-action="dec" data-sku="${key}" aria-label="Decrease ${item.name} quantity">−</button>
                <span class="qty-val">${qty}</span>
                <button type="button" class="qty-btn" data-qty-action="inc" data-sku="${key}" aria-label="Increase ${item.name} quantity">+</button>
              </div>
              <button type="button" class="remove-btn" data-qty-action="remove" data-sku="${key}">Remove</button>
            </div>
          </li>
        `;
      })
      .join('');

    const subtotal = totalPacks * PACK_PRICE;
    const shipping = subtotal >= 64 ? 0 : 6;
    const total = subtotal + shipping;

    if (summaryCans) summaryCans.textContent = `${totalPacks * CANS_PER_PACK} cans`;
    if (summaryShipping) summaryShipping.textContent = shipping === 0 ? 'Free' : formatEuro(shipping);
    if (summaryTotal) summaryTotal.textContent = formatEuro(total);
  }

  function addPack(sku) {
    if (!FLAVOURS[sku]) return;
    crate[sku] = (crate[sku] || 0) + 1;
    if (checkoutStatus) checkoutStatus.hidden = true;
    saveCrate();
    renderCrate();
  }

  function updatePackQty(sku, delta) {
    if (!FLAVOURS[sku]) return;
    const next = (crate[sku] || 0) + delta;
    if (next <= 0) {
      delete crate[sku];
    } else {
      crate[sku] = next;
    }
    if (checkoutStatus) checkoutStatus.hidden = true;
    saveCrate();
    renderCrate();
  }

  function openDrawer(triggerEl) {
    if (!crateDrawer || !drawerBackdrop) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    crateDrawer.hidden = false;
    drawerBackdrop.hidden = false;
    if (openBagBtn) openBagBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (closeBagBtn) closeBagBtn.focus();
  }

  function closeDrawer() {
    if (!crateDrawer || !drawerBackdrop) return;
    crateDrawer.hidden = true;
    drawerBackdrop.hidden = true;
    if (openBagBtn) openBagBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  // Flavour Switcher
  function selectFlavour(tab) {
    const key = tab.dataset.flavour;
    const data = FLAVOURS[key];
    if (!data) return;

    flavourTabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
    });

    if (flavourPanel) flavourPanel.setAttribute('aria-labelledby', tab.id);
    if (panelSku) panelSku.textContent = data.sku;
    if (panelTitle) panelTitle.textContent = data.name;
    if (panelSwatch) panelSwatch.dataset.tone = key;
    if (panelNotes) panelNotes.textContent = data.notes;
    if (specBrix) specBrix.textContent = data.brix;
    if (specAcidity) specAcidity.textContent = data.acidity;
    if (specJuice) specJuice.textContent = data.juice;
    if (specSugar) specSugar.textContent = data.sugar;
    if (panelPrice) panelPrice.textContent = data.price;
    if (addCrateBtn) addCrateBtn.dataset.sku = key;
  }

  flavourTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectFlavour(tab));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault();
        const next = flavourTabs[(idx + 1) % flavourTabs.length];
        next.focus();
        selectFlavour(next);
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const prev = flavourTabs[(idx - 1 + flavourTabs.length) % flavourTabs.length];
        prev.focus();
        selectFlavour(prev);
      }
    });
  });

  // Crate Actions
  if (addCrateBtn) {
    addCrateBtn.addEventListener('click', () => {
      addPack(addCrateBtn.dataset.sku || 'tarocco');
      openDrawer(addCrateBtn);
    });
  }

  if (emptyAddTarocco) {
    emptyAddTarocco.addEventListener('click', () => {
      addPack('tarocco');
    });
  }

  if (openBagBtn) {
    openBagBtn.addEventListener('click', () => openDrawer(openBagBtn));
  }

  if (viewCrateBtn) {
    viewCrateBtn.addEventListener('click', () => openDrawer(viewCrateBtn));
  }

  if (closeBagBtn) {
    closeBagBtn.addEventListener('click', closeDrawer);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', closeDrawer);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && crateDrawer && !crateDrawer.hidden) {
      closeDrawer();
    }
  });

  if (crateItemsList) {
    crateItemsList.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-qty-action]');
      if (!btn) return;
      const sku = btn.dataset.sku;
      const action = btn.dataset.qtyAction;
      if (action === 'inc') updatePackQty(sku, 1);
      if (action === 'dec') updatePackQty(sku, -1);
      if (action === 'remove') {
        delete crate[sku];
        saveCrate();
        renderCrate();
      }
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const packs = getCratePackCount();
      if (packs === 0 || !checkoutStatus) return;
      const cans = packs * CANS_PER_PACK;
      checkoutStatus.textContent = `Crate reservation SNG-${String(packs).padStart(2, '0')} logged for ${cans} chilled cans. Payment link ready at dispatch.`;
      checkoutStatus.hidden = false;
    });
  }

  // City Stockist Tabs
  function selectCityTab(tab) {
    const city = tab.dataset.city;
    let visible = 0;

    cityTabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
    });

    stockistRows.forEach((row) => {
      const match = city === 'all' || row.dataset.city === city;
      row.hidden = !match;
      if (match) visible += 1;
    });

    if (stockistStatus) {
      stockistStatus.textContent =
        city === 'all'
          ? `Showing ${visible} stockists across 4 cities.`
          : `Showing ${visible} stockists in ${tab.textContent.trim()}.`;
    }
  }

  cityTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectCityTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const next = cityTabs[(idx + 1) % cityTabs.length];
        next.focus();
        selectCityTab(next);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const prev = cityTabs[(idx - 1 + cityTabs.length) % cityTabs.length];
        prev.focus();
        selectCityTab(prev);
      }
    });
  });

  // Trade Sample Form
  if (tradeForm) {
    tradeForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const venueInput = document.getElementById('trade-venue');
      const emailInput = document.getElementById('trade-email');
      const cityInput = document.getElementById('trade-city');
      const volumeInput = document.getElementById('trade-volume');

      const venue = venueInput ? venueInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const city = cityInput ? cityInput.value.trim() : '';
      const volume = volumeInput ? volumeInput.value.trim() : '';

      if (!venue || !email || !email.includes('@') || !email.includes('.') || !city) {
        if (tradeError) {
          tradeError.textContent = 'Enter a venue name, a valid work email address, and select your city.';
          tradeError.hidden = false;
        }
        return;
      }

      if (tradeError) tradeError.hidden = true;
      tradeForm.hidden = true;
      if (tradeConfirmation) tradeConfirmation.hidden = false;
      if (tradeConfirmSummary) {
        tradeConfirmSummary.textContent = `6-can chilled sample box assigned to ${venue} (${city}) for ${volume} monthly crates. Confirmation queued for ${email}.`;
      }
    });
  }

  if (tradeResetBtn && tradeForm && tradeConfirmation) {
    tradeResetBtn.addEventListener('click', () => {
      tradeForm.reset();
      tradeConfirmation.hidden = true;
      tradeForm.hidden = false;
      const venueInput = document.getElementById('trade-venue');
      if (venueInput) venueInput.focus();
    });
  }

  // Reveal Observer
  function initRevealObserver() {
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (items.length === 0) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const foldLimit = window.innerHeight * 0.92;
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= foldLimit) {
        el.classList.add('is-visible');
      }
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    items.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });
  }

  renderCrate();
  initRevealObserver();
})();
