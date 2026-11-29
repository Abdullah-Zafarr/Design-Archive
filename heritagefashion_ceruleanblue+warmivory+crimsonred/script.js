(() => {
  const CATALOG = [
    {
      id: 'camel-blazer',
      name: 'Brera Double-Breasted Blazer',
      category: 'tailoring',
      price: 890,
      meta: 'Biella virgin wool · Camel',
      img: './assets/look-blazer.jpg',
    },
    {
      id: 'silk-scarf-trio',
      name: 'Como Carre Scarf & Signet Set',
      category: 'silk-hardware',
      price: 420,
      meta: '16-momme silk & 18k gold vermeil',
      img: './assets/look-scarf-rings.jpg',
    },
    {
      id: 'riviera-trench',
      name: 'Touring Gabardine Trench',
      category: 'outerwear',
      price: 1140,
      meta: 'Tight-weave cotton · Warm Sand',
      img: './assets/look-trench.jpg',
    },
    {
      id: 'crimson-coat',
      name: 'Carmine Double-Faced Coat',
      category: 'outerwear',
      price: 1380,
      meta: 'Wool-cashmere · Signature Crimson',
      img: './assets/look-crimson-coat.jpg',
    },
  ];

  const PLATES = [
    {
      id: 'PLATE 01 / GRAND TOURING',
      title: 'Coastal Roadster',
      copy: 'Camel virgin-wool jacket paired with the hand-rolled Como headscarf and 18k vermeil signet rings.',
      img: './assets/hero-convertible.jpg',
      alt: 'Woman in camel blazer and silk headscarf leaning out of a crimson vintage convertible',
      productId: 'camel-blazer',
    },
    {
      id: 'PLATE 02 / BIELLA TAILORING',
      title: 'Limestone Arcade',
      copy: 'Double-breasted camel wool tailoring worn over pleated ivory worsted wool trousers.',
      img: './assets/look-blazer.jpg',
      alt: 'Double-breasted camel virgin wool blazer beside sunlit travertine columns',
      productId: 'camel-blazer',
    },
    {
      id: 'PLATE 03 / SILK & HARDWARE',
      title: 'Travertine Study',
      copy: 'Hand-rolled 90 cm mulberry twill scarf arranged alongside three Vicenza-cast 18k vermeil signet rings.',
      img: './assets/look-scarf-rings.jpg',
      alt: 'Folded patterned silk scarf and three gold signet rings on travertine stone',
      productId: 'silk-scarf-trio',
    },
    {
      id: 'PLATE 04 / SIGNATURE CRIMSON',
      title: 'Via Brera Steps',
      copy: 'Unlined carmine wool-cashmere overcoat styled with ecru knitwear and camel suede loafers.',
      img: './assets/look-crimson-coat.jpg',
      alt: 'Crimson wool-cashmere coat descending sunlit northern Italian stone steps',
      productId: 'crimson-coat',
    },
  ];

  const bag = new Map();
  let lastTrigger = null;

  const filterTabs = [...document.querySelectorAll('.filter-tab')];
  const productCards = [...document.querySelectorAll('.product-card')];
  const filterStatus = document.getElementById('filter-status');
  const emptyState = document.getElementById('empty-state');
  const resetFilterBtn = document.getElementById('reset-filter-btn');

  function applyFilter(category) {
    let visibleCount = 0;
    productCards.forEach((card) => {
      const match = category === 'all' || card.dataset.category === category;
      card.hidden = !match;
      if (match) visibleCount += 1;
    });

    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === category;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
    if (filterStatus) {
      filterStatus.textContent = `Showing ${visibleCount} of ${productCards.length} seasonal garments`;
    }
  }

  filterTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % filterTabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + filterTabs.length) % filterTabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = filterTabs.length - 1;
      if (nextIndex !== null) {
        event.preventDefault();
        filterTabs[nextIndex].focus();
        applyFilter(filterTabs[nextIndex].dataset.filter);
      }
    });
  });

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => applyFilter('all'));
  }

  // Size selection per card
  document.querySelectorAll('.size-group').forEach((group) => {
    group.addEventListener('click', (event) => {
      const btn = event.target.closest('.size-btn');
      if (!btn) return;
      group.querySelectorAll('.size-btn').forEach((item) => item.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    });
  });

  // Lookbook plate switcher
  const plateBtns = [...document.querySelectorAll('.plate-btn')];
  const lookImg = document.getElementById('lookbook-img');
  const lookId = document.getElementById('lookbook-plate-id');
  const lookTitle = document.getElementById('lookbook-plate-title');
  const lookCopy = document.getElementById('lookbook-plate-copy');
  const lookAddBtn = document.getElementById('lookbook-add-btn');

  function selectPlate(index) {
    const plate = PLATES[index];
    if (!plate) return;
    const item = CATALOG.find((c) => c.id === plate.productId);

    plateBtns.forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (lookImg) {
      lookImg.src = plate.img;
      lookImg.alt = plate.alt;
    }
    if (lookId) lookId.textContent = plate.id;
    if (lookTitle) lookTitle.textContent = plate.title;
    if (lookCopy) lookCopy.textContent = plate.copy;
    if (lookAddBtn && item) {
      lookAddBtn.dataset.addId = item.id;
      lookAddBtn.textContent = `Add Featured Piece — €${item.price.toLocaleString('en-US')}`;
    }
  }

  plateBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => selectPlate(index));
  });

  document.querySelectorAll('[data-look-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const idx = Number(link.dataset.lookJump);
      if (!Number.isNaN(idx)) selectPlate(idx);
    });
  });

  // Drawer & modal helpers
  function openModal(id, trigger) {
    const el = document.getElementById(id);
    if (!el) return;
    lastTrigger = trigger || document.activeElement;
    el.hidden = false;
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    const firstFocus = el.querySelector('input, button, a');
    if (firstFocus) firstFocus.focus();
  }

  function closeModal(el) {
    if (!el || el.hidden) return;
    el.hidden = true;
    const controlsId = el.id;
    document.querySelectorAll(`[aria-controls="${controlsId}"]`).forEach((ctrl) => {
      ctrl.setAttribute('aria-expanded', 'false');
    });
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  const openMenuBtn = document.getElementById('open-menu-btn');
  const openSearchBtn = document.getElementById('open-search-btn');
  const openBagBtn = document.getElementById('open-bag-btn');

  if (openMenuBtn) openMenuBtn.addEventListener('click', () => openModal('nav-drawer', openMenuBtn));
  if (openSearchBtn) openSearchBtn.addEventListener('click', () => openModal('search-overlay', openSearchBtn));
  if (openBagBtn) openBagBtn.addEventListener('click', () => openModal('bag-drawer', openBagBtn));

  document.querySelectorAll('[data-close-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(document.getElementById(btn.dataset.closeDrawer)));
  });

  document.querySelectorAll('.drawer-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) closeModal(backdrop);
    });
  });

  document.querySelectorAll('[data-drawer-link]').forEach((link) => {
    link.addEventListener('click', () => closeModal(document.getElementById('nav-drawer')));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('.drawer-backdrop').forEach((backdrop) => {
      if (!backdrop.hidden) closeModal(backdrop);
    });
  });

  // Shopping Bag state
  const bagItemsEl = document.getElementById('bag-items');
  const bagSubtotalEl = document.getElementById('bag-subtotal');
  const headerBagCountEl = document.getElementById('header-bag-count');
  const checkoutBtn = document.getElementById('checkout-btn');
  const bagConfirmMsg = document.getElementById('bag-confirm-msg');

  function renderBag() {
    let count = 0;
    let total = 0;
    bag.forEach((entry) => {
      count += entry.qty;
      total += entry.qty * entry.item.price;
    });

    if (headerBagCountEl) {
      headerBagCountEl.textContent = String(count);
      headerBagCountEl.hidden = count === 0;
    }

    if (bagSubtotalEl) {
      bagSubtotalEl.textContent = `€${total.toLocaleString('en-US')}`;
    }

    if (!bagItemsEl) return;

    if (bag.size === 0) {
      bagItemsEl.innerHTML = '<p class="bag-empty">Your shopping bag is currently empty. Add a piece from the Autumn Capsule to begin.</p>';
      return;
    }

    bagItemsEl.innerHTML = '';
    bag.forEach((entry, key) => {
      const row = document.createElement('div');
      row.className = 'bag-item';
      row.innerHTML = `
        <img src="${entry.item.img}" alt="${entry.item.name}">
        <div>
          <p class="bag-item-title">${entry.item.name}</p>
          <p class="bag-item-meta">Size ${entry.size} &middot; €${entry.item.price.toLocaleString('en-US')}</p>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty="-1" data-key="${key}" aria-label="Decrease quantity">&minus;</button>
            <span class="tabular">${entry.qty}</span>
            <button type="button" class="qty-btn" data-qty="1" data-key="${key}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <span class="tabular">€${(entry.item.price * entry.qty).toLocaleString('en-US')}</span>
      `;
      bagItemsEl.appendChild(row);
    });
  }

  function addToBag(productId, size) {
    const item = CATALOG.find((c) => c.id === productId);
    if (!item) return;
    const key = `${productId}:${size}`;
    const existing = bag.get(key);
    if (existing) {
      existing.qty += 1;
    } else {
      bag.set(key, { item, size, qty: 1 });
    }
    if (bagConfirmMsg) bagConfirmMsg.hidden = true;
    renderBag();
  }

  document.addEventListener('click', (event) => {
    const addBtn = event.target.closest('[data-add-id]');
    if (addBtn) {
      const card = addBtn.closest('.product-card');
      const selectedSize = card?.querySelector('.size-btn.is-selected')?.dataset.size || 'S';
      addToBag(addBtn.dataset.addId, selectedSize);
      openModal('bag-drawer', addBtn);
      return;
    }

    const qtyBtn = event.target.closest('[data-qty]');
    if (qtyBtn) {
      const key = qtyBtn.dataset.key;
      const delta = Number(qtyBtn.dataset.qty);
      const entry = bag.get(key);
      if (!entry) return;
      entry.qty += delta;
      if (entry.qty <= 0) bag.delete(key);
      renderBag();
    }
  });

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (bag.size === 0 || !bagConfirmMsg) return;
      bagConfirmMsg.hidden = false;
      bagConfirmMsg.textContent = 'Reservation MH-BAG-48 confirmed. Complimentary garment-bag dispatch details have been queued.';
    });
  }

  // Search modal
  const searchInput = document.getElementById('search-input');
  const searchResultsEl = document.getElementById('search-results');

  function renderSearch(query) {
    if (!searchResultsEl) return;
    const q = query.trim().toLowerCase();
    const matches = CATALOG.filter((item) =>
      `${item.name} ${item.meta} ${item.category}`.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      searchResultsEl.innerHTML = '<p class="bag-empty">No pieces match that query. Try blazer, silk, trench, or crimson.</p>';
      return;
    }

    searchResultsEl.innerHTML = '';
    matches.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'search-row';
      row.innerHTML = `
        <div>
          <p class="search-row-title">${item.name}</p>
          <p class="search-row-meta">${item.meta} &middot; €${item.price.toLocaleString('en-US')}</p>
        </div>
        <button type="button" class="btn-add" style="width:auto" data-add-id="${item.id}">Add to Bag</button>
      `;
      searchResultsEl.appendChild(row);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => renderSearch(searchInput.value));
    renderSearch('');
  }

  // Private fitting form validation
  const fittingForm = document.getElementById('fitting-form');
  const fittingConfirm = document.getElementById('fitting-confirm');
  const confirmSummary = document.getElementById('confirm-summary');
  const resetFittingBtn = document.getElementById('reset-fitting-btn');

  if (fittingForm) {
    fittingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameInput = document.getElementById('fit-name');
      const emailInput = document.getElementById('fit-email');
      const cityInput = document.getElementById('fit-city');
      const capsuleInput = document.getElementById('fit-capsule');
      const errName = document.getElementById('err-name');
      const errEmail = document.getElementById('err-email');

      let valid = true;
      if (errName) errName.textContent = '';
      if (errEmail) errEmail.textContent = '';

      if (!nameInput.value.trim()) {
        if (errName) errName.textContent = 'Enter your full name.';
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        if (errEmail) errEmail.textContent = 'Enter a valid email address.';
        valid = false;
      }

      if (!valid) return;

      fittingForm.hidden = true;
      if (fittingConfirm) fittingConfirm.hidden = false;
      if (confirmSummary) {
        confirmSummary.textContent = `${nameInput.value.trim()} — ${cityInput.value} fitting for ${capsuleInput.value}. Details will be dispatched to ${emailInput.value.trim()}.`;
      }
    });
  }

  if (resetFittingBtn) {
    resetFittingBtn.addEventListener('click', () => {
      if (fittingForm) {
        fittingForm.reset();
        fittingForm.hidden = false;
      }
      if (fittingConfirm) fittingConfirm.hidden = true;
    });
  }

  renderBag();
})();
