(() => {
  const menuToggle = document.getElementById('menu-toggle');
  const navDrawer = document.getElementById('nav-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');

  const searchToggle = document.getElementById('search-toggle');
  const searchPanel = document.getElementById('search-panel');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('collection-search');
  const searchCount = document.getElementById('search-count');

  const bagToggle = document.getElementById('bag-toggle');
  const bagDrawer = document.getElementById('bag-drawer');
  const bagBackdrop = document.getElementById('bag-backdrop');
  const bagClose = document.getElementById('bag-close');
  const bagBadge = document.getElementById('bag-badge');
  const bagDrawerCount = document.getElementById('bag-drawer-count');
  const bagItemsEl = document.getElementById('bag-items');
  const bagSubtotalEl = document.getElementById('bag-subtotal');
  const bagProceed = document.getElementById('bag-proceed');

  const filterButtons = [...document.querySelectorAll('.filter-pill')];
  const productCards = [...document.querySelectorAll('.product-card')];
  const emptySearchState = document.getElementById('empty-search-state');

  const tabButtons = [...document.querySelectorAll('.dossier-tab')];
  const tabPanels = [...document.querySelectorAll('.dossier-panel')];
  const diagramStageLabel = document.getElementById('diagram-stage-label');
  const diagramStageCode = document.getElementById('diagram-stage-code');
  const diagramCaption = document.getElementById('diagram-caption');

  const customForm = document.getElementById('custom-sizing-form');
  const customModel = document.getElementById('custom-model');
  const customPrice = document.getElementById('custom-price');
  const customSubtotal = document.getElementById('custom-subtotal');
  const orderReceipt = document.getElementById('order-receipt');
  const receiptCopy = document.getElementById('receipt-copy');

  let activeFilter = 'all';
  let activeQuery = '';
  const bag = [];

  const DIAGRAM_STAGE_META = {
    'tab-raffia': {
      label: 'FIG. 01 — FIBER CROSS-SECTION',
      code: '4.5 MM · UPF 50+',
      caption: 'Concentric braid tension distributes load across 28 rings from crown dome to outer cobalt lip.',
    },
    'tab-blocking': {
      label: 'FIG. 02 — LINDEN STEAM PROFILE',
      code: '60 CM · 105 °C',
      caption: 'Hand-turned linden crown form locks an 11.5 cm dome height and 60 cm cantilevered brim span.',
    },
    'tab-cobalt': {
      label: 'FIG. 03 — VAT-DYE PENETRATION',
      code: '65 °C · GRADE 7 / 8',
      caption: 'Mineral-cobalt immersion binds pigment through the core fiber before beeswax sealing.',
    },
  };

  function toggleDrawer(drawer, backdrop, trigger, isOpen) {
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    trigger.setAttribute('aria-expanded', String(isOpen));
    backdrop.hidden = !isOpen;
    if (isOpen) {
      const closeBtn = drawer.querySelector('button');
      closeBtn?.focus();
    } else {
      trigger.focus();
    }
  }

  menuToggle?.addEventListener('click', () => {
    const isOpen = !navDrawer.classList.contains('is-open');
    if (isOpen && bagDrawer.classList.contains('is-open')) {
      toggleDrawer(bagDrawer, bagBackdrop, bagToggle, false);
    }
    toggleDrawer(navDrawer, drawerBackdrop, menuToggle, isOpen);
  });

  drawerClose?.addEventListener('click', () => toggleDrawer(navDrawer, drawerBackdrop, menuToggle, false));
  drawerBackdrop?.addEventListener('click', () => toggleDrawer(navDrawer, drawerBackdrop, menuToggle, false));

  bagToggle?.addEventListener('click', () => {
    const isOpen = !bagDrawer.classList.contains('is-open');
    if (isOpen && navDrawer.classList.contains('is-open')) {
      toggleDrawer(navDrawer, drawerBackdrop, menuToggle, false);
    }
    toggleDrawer(bagDrawer, bagBackdrop, bagToggle, isOpen);
  });

  bagClose?.addEventListener('click', () => toggleDrawer(bagDrawer, bagBackdrop, bagToggle, false));
  bagBackdrop?.addEventListener('click', () => toggleDrawer(bagDrawer, bagBackdrop, bagToggle, false));
  bagProceed?.addEventListener('click', () => toggleDrawer(bagDrawer, bagBackdrop, bagToggle, false));

  function toggleSearch(forceState) {
    const shouldOpen = typeof forceState === 'boolean' ? forceState : searchPanel.hidden;
    searchPanel.hidden = !shouldOpen;
    searchToggle.setAttribute('aria-expanded', String(shouldOpen));
    if (shouldOpen) {
      searchInput.focus();
    } else {
      searchToggle.focus();
    }
  }

  searchToggle?.addEventListener('click', () => toggleSearch());
  searchClose?.addEventListener('click', () => toggleSearch(false));

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (navDrawer.classList.contains('is-open')) {
      toggleDrawer(navDrawer, drawerBackdrop, menuToggle, false);
    }
    if (bagDrawer.classList.contains('is-open')) {
      toggleDrawer(bagDrawer, bagBackdrop, bagToggle, false);
    }
    if (!searchPanel.hidden) {
      toggleSearch(false);
    }
  });

  function applyCollectionFilters() {
    let visibleCount = 0;
    const normalized = activeQuery.trim().toLowerCase();

    productCards.forEach((card) => {
      const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
      const haystack = (card.dataset.search || '') + ' ' + card.textContent.toLowerCase();
      const queryMatch = !normalized || haystack.includes(normalized);
      const show = categoryMatch && queryMatch;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (searchCount) {
      searchCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'piece' : 'pieces'}`;
    }
    if (emptySearchState) {
      emptySearchState.hidden = visibleCount > 0;
    }
  }

  function setFilter(filterKey) {
    activeFilter = filterKey;
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === filterKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    applyCollectionFilters();
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => setFilter(btn.dataset.filter || 'all'));
  });

  searchInput?.addEventListener('input', (event) => {
    activeQuery = event.target.value;
    applyCollectionFilters();
  });

  // Topbar and drawer category jump links
  document.querySelectorAll('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetFilter = link.getAttribute('data-filter-jump');
      if (targetFilter) setFilter(targetFilter);
      if (navDrawer.classList.contains('is-open')) {
        toggleDrawer(navDrawer, drawerBackdrop, menuToggle, false);
      }
    });
  });

  // Drawer anchors close menu
  navDrawer?.querySelectorAll('a:not([data-filter-jump])').forEach((link) => {
    link.addEventListener('click', () => {
      toggleDrawer(navDrawer, drawerBackdrop, menuToggle, false);
    });
  });

  // Product swatches
  productCards.forEach((card) => {
    const swatches = [...card.querySelectorAll('.swatch')];
    const visual = card.querySelector('[data-swatch-target]');
    const colorLabel = card.querySelector('.product-color-label');

    swatches.forEach((swatch) => {
      swatch.addEventListener('click', () => {
        swatches.forEach((s) => {
          s.classList.remove('is-active');
          s.setAttribute('aria-pressed', 'false');
        });
        swatch.classList.add('is-active');
        swatch.setAttribute('aria-pressed', 'true');

        const hex = swatch.dataset.hex;
        const colorName = swatch.dataset.color;
        if (visual && hex) visual.style.setProperty('--item-color', hex);
        if (colorLabel && colorName) colorLabel.textContent = colorName;
      });
    });
  });

  // Shopping Bag Rendering & State
  function renderBag() {
    const totalCount = bag.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (bagBadge) {
      bagBadge.textContent = String(totalCount);
      bagBadge.hidden = totalCount === 0;
    }
    if (bagDrawerCount) {
      bagDrawerCount.textContent = String(totalCount);
    }
    if (bagSubtotalEl) {
      bagSubtotalEl.textContent = `€${totalAmount}`;
    }

    if (!bagItemsEl) return;
    if (bag.length === 0) {
      bagItemsEl.innerHTML = '<p class="bag-empty">Your bag is empty. Select a silhouette or size a hat in the Positano workshop.</p>';
      return;
    }

    bagItemsEl.innerHTML = '';
    bag.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'bag-item';
      row.innerHTML = `
        <div>
          <p class="bag-item-title">${item.name}</p>
          <p class="bag-item-meta">${item.meta}</p>
        </div>
        <span class="bag-item-price">€${item.price * item.qty}</span>
        <div class="bag-item-controls">
          <div class="bag-qty-group">
            <button type="button" class="bag-qty-btn" data-bag-dec="${index}" aria-label="Decrease quantity of ${item.name}">−</button>
            <span class="bag-qty-val">${item.qty}</span>
            <button type="button" class="bag-qty-btn" data-bag-inc="${index}" aria-label="Increase quantity of ${item.name}">+</button>
          </div>
          <button type="button" class="bag-remove-btn" data-bag-remove="${index}">Remove</button>
        </div>
      `;
      bagItemsEl.appendChild(row);
    });
  }

  function addToBag(item) {
    const existing = bag.find((entry) => entry.key === item.key);
    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({ ...item, qty: 1 });
    }
    renderBag();
  }

  bagItemsEl?.addEventListener('click', (event) => {
    const decBtn = event.target.closest('[data-bag-dec]');
    const incBtn = event.target.closest('[data-bag-inc]');
    const removeBtn = event.target.closest('[data-bag-remove]');

    if (decBtn) {
      const idx = Number(decBtn.getAttribute('data-bag-dec'));
      if (bag[idx].qty > 1) bag[idx].qty -= 1;
      else bag.splice(idx, 1);
      renderBag();
    } else if (incBtn) {
      const idx = Number(incBtn.getAttribute('data-bag-inc'));
      bag[idx].qty += 1;
      renderBag();
    } else if (removeBtn) {
      const idx = Number(removeBtn.getAttribute('data-bag-remove'));
      bag.splice(idx, 1);
      renderBag();
    }
  });

  document.querySelectorAll('.add-to-bag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const color = card?.querySelector('.product-color-label')?.textContent?.trim() || 'Cobalt';
      const id = btn.dataset.id || 'capelina';
      const name = btn.dataset.name || 'Capelina';
      const price = Number(btn.dataset.price || 240);

      addToBag({
        key: `${id}-${color}`,
        name,
        meta: `Colorway: ${color}`,
        price,
      });

      const originalLabel = btn.textContent;
      btn.textContent = 'Added';
      setTimeout(() => {
        btn.textContent = originalLabel;
      }, 1100);
    });
  });

  // Workshop Craft Dossier Tabs
  tabButtons.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');
      tabButtons.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
      const meta = DIAGRAM_STAGE_META[tab.id];
      if (meta) {
        if (diagramStageLabel) diagramStageLabel.textContent = meta.label;
        if (diagramStageCode) diagramStageCode.textContent = meta.code;
        if (diagramCaption) diagramCaption.textContent = meta.caption;
      }
    });
  });

  // Positano Custom Sizing Calculator & Submit
  function calculateCustomPrice() {
    if (!customModel || !customForm) return 240;
    const selectedOpt = customModel.options[customModel.selectedIndex];
    const base = Number(selectedOpt?.dataset.base || 240);
    const brim = customForm.querySelector('input[name="brim"]:checked')?.value || '60 cm';
    const brimUpcharge = selectedOpt?.value !== 'Capelina 60 cm' && brim === '60 cm' ? 20 : 0;
    const total = base + brimUpcharge;

    if (customPrice) customPrice.textContent = `€${total}`;
    if (customSubtotal) customSubtotal.textContent = `€${total}`;
    return total;
  }

  customForm?.addEventListener('change', calculateCustomPrice);

  customForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const total = calculateCustomPrice();
    const model = customModel.value;
    const circumference = customForm.querySelector('input[name="circumference"]:checked')?.value || '57 cm';
    const brim = customForm.querySelector('input[name="brim"]:checked')?.value || '60 cm';
    const trim = customForm.querySelector('input[name="trim"]:checked')?.value || 'Cobalt';

    addToBag({
      key: `custom-${model}-${circumference}-${brim}-${trim}`,
      name: `${model} (Custom Blocked)`,
      meta: `${circumference} · ${brim} brim · ${trim} grosgrain`,
      price: total,
    });

    if (receiptCopy && orderReceipt) {
      receiptCopy.textContent = `${model} blocked to ${circumference} with a ${brim} brim and ${trim} grosgrain trim (€${total}) added to your bag.`;
      orderReceipt.hidden = false;
    }
  });

  calculateCustomPrice();
  renderBag();

// Live status announcer
  const liveAnnouncer = document.getElementById('live-announcer');
  function announce(message) {
    if (!liveAnnouncer || !message) return;
    liveAnnouncer.textContent = '';
    requestAnimationFrame(() => {
      liveAnnouncer.textContent = message;
    });
  }

// Roving tabindex keyboard navigation on silhouette and workshop tablists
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
  wireRovingTablist('.filter-bar', '.filter-pill');
  wireRovingTablist('.dossier-tabs', '.dossier-tab');

// Slash keyboard shortcut opens search panel
  document.addEventListener('keydown', (event) => {
    const tag = document.activeElement?.tagName;
    if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
      event.preventDefault();
      if (searchPanel?.hidden) searchToggle?.click();
      else searchInput?.focus();
    }
  });

// Close active drawers or search panel and restore trigger focus on Escape
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (searchPanel && !searchPanel.hidden) {
      searchClose?.click();
      searchToggle?.focus();
    } else if (bagDrawer?.classList.contains('is-open')) {
      toggleDrawer(bagDrawer, bagBackdrop, bagToggle, false);
    } else if (navDrawer?.classList.contains('is-open')) {
      toggleDrawer(navDrawer, drawerBackdrop, menuToggle, false);
    }
  });

// Persist Positano shopping bag items in localStorage
  const CAPELINA_STORAGE_KEY = 'capelina_positano_bag_v1';
  function saveBag() {
    try {
      localStorage.setItem(CAPELINA_STORAGE_KEY, JSON.stringify(bag));
    } catch {}
  }
  try {
    const raw = localStorage.getItem(CAPELINA_STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (Array.isArray(saved)) {
        saved.forEach((item) => {
          if (item && item.key && item.name && typeof item.price === 'number') {
            bag.push({
              key: String(item.key),
              name: String(item.name),
              meta: String(item.meta || ''),
              price: item.price,
              qty: Math.max(1, Number(item.qty || 1)),
            });
          }
        });
        renderBag();
      }
    }
  } catch {}
  document.addEventListener('click', (event) => {
    if (event.target.closest('.add-bag-btn') || event.target.closest('.bag-remove-btn') || event.target.closest('.bag-qty-btn')) {
      saveBag();
    }
  });
  customForm?.addEventListener('submit', saveBag);

// IntersectionObserver scroll-spy for topbar navigation links
  const topLinks = [...document.querySelectorAll('.topbar-links a')];
  if ('IntersectionObserver' in window && topLinks.length) {
    const sectionMap = [
      { id: 'silhouettes', href: '#silhouettes' },
      { id: 'workshop', href: '#workshop' },
      { id: 'atelier', href: '#atelier' },
    ];
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const href = '#' + entry.target.id;
            topLinks.forEach((link) => {
              link.classList.toggle('is-current', link.getAttribute('href') === href);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );
    sectionMap.forEach(({ id }) => {
      const sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
  }

// Announce silhouette filter, dossier stage, and custom sizing updates
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.setAttribute('aria-selected', 'true');
      filterButtons.forEach((other) => {
        if (other !== btn) other.setAttribute('aria-selected', 'false');
      });
      const visible = productCards.filter((card) => !card.hidden).length;
      announce(`Showing ${visible} pieces in ${btn.textContent.trim()}`);
    });
  });
  tabButtons.forEach((tab) => {
    tab.addEventListener('click', () => {
      announce(`Workshop stage switched to ${tab.textContent.trim()}`);
    });
  });
  customForm?.addEventListener('submit', () => {
    if (receiptCopy?.textContent) announce(receiptCopy.textContent);
  });

// Print atelier specification receipt
  document.getElementById('print-receipt-btn')?.addEventListener('click', () => {
    window.print();
  });
})();
