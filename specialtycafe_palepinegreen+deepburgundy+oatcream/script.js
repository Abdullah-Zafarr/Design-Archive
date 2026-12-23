(() => {
  'use strict';

  const STORAGE_KEY = 'freshbrewed_tray_v1';

  const MENU_ITEMS = [
    {
      id: 'house-rosetta-latte',
      name: 'House Rosetta Latte',
      category: 'Espresso',
      size: '240 ml',
      price: 4.8,
      origin: 'Washed Huila, Colombia',
      notes: 'Oat or whole milk, panela sweetness, milk chocolate finish.',
    },
    {
      id: 'single-origin-cortado',
      name: 'Single-Origin Cortado',
      category: 'Espresso',
      size: '120 ml',
      price: 4.2,
      origin: 'Natural Guji, Ethiopia',
      notes: 'Equal parts double shot and silky milk, dark cherry and roasted almond.',
    },
    {
      id: 'v60-seasonal-pour',
      name: 'V60 Seasonal Pour',
      category: 'Filter',
      size: '300 ml',
      price: 5.5,
      origin: 'Honey Tarrazu, Costa Rica',
      notes: 'Hand-poured to order, white peach, soft floral aroma, cane sugar.',
    },
    {
      id: 'batch-brew-mug',
      name: 'Batch Brew Mug',
      category: 'Filter',
      size: '350 ml',
      price: 3.6,
      origin: 'Washed Nyeri, Kenya',
      notes: 'Morning carafe brew, red currant acidity, toasted hazelnut body.',
    },
    {
      id: 'slow-steep-cold-brew',
      name: 'Slow-Steep Cold Brew',
      category: 'Cold Brew',
      size: '320 ml',
      price: 5.2,
      origin: 'Washed Cauca, Colombia',
      notes: 'Eighteen-hour cold immersion over clear ice, cacao nib finish.',
    },
    {
      id: 'cardamom-morning-bun',
      name: 'Cardamom Morning Bun',
      category: 'Pastries',
      size: '110 g',
      price: 4.5,
      origin: 'Baked daily at Clerkenwell',
      notes: 'Laminated sourdough twist folded with freshly crushed green cardamom.',
    },
  ];

  const RECIPES = {
    ristretto: {
      dose: '19.5 g',
      yield: '29.0 g',
      temp: '92.8 C',
      time: '24 s',
      bars: [2.2, 2.8, 4.4, 7.6, 8.8, 8.8, 8.4, 7.8, 6.2, 4.6],
    },
    espresso: {
      dose: '19.0 g',
      yield: '38.0 g',
      temp: '93.2 C',
      time: '28 s',
      bars: [2.0, 2.4, 3.6, 6.8, 9.0, 9.0, 8.8, 8.2, 7.2, 5.4],
    },
    lungo: {
      dose: '18.5 g',
      yield: '48.0 g',
      temp: '93.8 C',
      time: '32 s',
      bars: [2.4, 3.2, 5.8, 8.2, 8.6, 7.6, 6.8, 6.0, 5.0, 3.8],
    },
  };

  let activeFilter = 'All';
  let searchQuery = '';
  let tray = loadTray();
  let lastFocusedEl = null;

  function loadTray() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveTray() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tray));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  function formatMoney(num) {
    return `$${num.toFixed(2)}`;
  }

  function totalCount() {
    return Object.values(tray).reduce((sum, qty) => sum + qty, 0);
  }

  function updateBagBadge() {
    const badge = document.getElementById('bag-count');
    const count = totalCount();
    badge.textContent = String(count);
    badge.hidden = count === 0;
  }

  /* Header condensation on scroll */
  const header = document.getElementById('site-header');
  function syncHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  /* Menu rendering & filtering */
  const menuGrid = document.getElementById('menu-grid');
  const menuEmpty = document.getElementById('menu-empty');
  const searchInput = document.getElementById('menu-search');

  function renderMenu() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchCat = activeFilter === 'All' || item.category === activeFilter;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      menuGrid.innerHTML = '';
      menuGrid.hidden = true;
      menuEmpty.hidden = false;
      return;
    }

    menuGrid.hidden = false;
    menuEmpty.hidden = true;
    menuGrid.innerHTML = filtered
      .map(
        (item) => `
          <article class="menu-card">
            <div>
              <div class="menu-card-top">
                <span class="menu-cat">${item.category}</span>
                <span class="menu-size">${item.size}</span>
              </div>
              <h3 class="menu-name">${item.name}</h3>
              <p class="menu-origin">${item.origin}</p>
              <p class="menu-notes">${item.notes}</p>
            </div>
            <div class="menu-card-foot">
              <span class="menu-price">${formatMoney(item.price)}</span>
              <button class="add-btn" type="button" data-add-id="${item.id}">Add to Order</button>
            </div>
          </article>
        `
      )
      .join('');
  }

  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeFilter = tab.dataset.filter;
      document.querySelectorAll('.filter-tab').forEach((t) => {
        const selected = t === tab;
        t.classList.toggle('is-active', selected);
        t.setAttribute('aria-selected', String(selected));
      });
      renderMenu();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  document.getElementById('search-trigger').addEventListener('click', () => {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => searchInput.focus(), 380);
  });

  document.getElementById('reset-menu').addEventListener('click', () => {
    activeFilter = 'All';
    searchQuery = '';
    searchInput.value = '';
    document.querySelectorAll('.filter-tab').forEach((t) => {
      const isAll = t.dataset.filter === 'All';
      t.classList.toggle('is-active', isAll);
      t.setAttribute('aria-selected', String(isAll));
    });
    renderMenu();
  });

  menuGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-id]');
    if (!btn) return;
    const id = btn.dataset.addId;
    tray[id] = (tray[id] || 0) + 1;
    saveTray();
    updateBagBadge();
    renderTray();
    btn.classList.add('is-added');
    btn.textContent = `Added (+${tray[id]})`;
    setTimeout(() => {
      if (btn.isConnected) {
        btn.classList.remove('is-added');
        btn.textContent = 'Add to Order';
      }
    }, 1100);
  });

  /* Order tray drawer */
  const drawer = document.getElementById('order-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerBody = document.getElementById('drawer-body');
  const traySubtotal = document.getElementById('tray-subtotal');
  const placeOrderBtn = document.getElementById('place-order-btn');
  const orderConfirmation = document.getElementById('order-confirmation');
  const trayTrigger = document.getElementById('tray-trigger');

  function renderTray() {
    const entries = Object.entries(tray).filter(([, qty]) => qty > 0);
    if (entries.length === 0) {
      drawerBody.innerHTML = `
        <div class="tray-empty">
          <p>Your counter tray is currently empty.</p>
          <button class="btn-outline-dark btn-interactive" type="button" id="tray-browse-btn">Browse bar menu</button>
        </div>
      `;
      traySubtotal.textContent = '$0.00';
      placeOrderBtn.disabled = true;
      placeOrderBtn.style.opacity = '0.45';
      return;
    }

    placeOrderBtn.disabled = false;
    placeOrderBtn.style.opacity = '1';

    let subtotal = 0;
    drawerBody.innerHTML = entries
      .map(([id, qty]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        if (!item) return '';
        subtotal += item.price * qty;
        return `
          <div class="tray-item">
            <div>
              <p class="tray-item-name">${item.name}</p>
              <p class="tray-item-meta">${formatMoney(item.price)} · ${item.size}</p>
            </div>
            <div class="tray-qty-row">
              <button class="qty-btn" type="button" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease ${item.name}">−</button>
              <span class="qty-num">${qty}</span>
              <button class="qty-btn" type="button" data-qty-id="${item.id}" data-delta="1" aria-label="Increase ${item.name}">+</button>
            </div>
          </div>
        `;
      })
      .join('');
    traySubtotal.textContent = formatMoney(subtotal);
  }

  function openDrawer() {
    lastFocusedEl = document.activeElement;
    orderConfirmation.hidden = true;
    renderTray();
    drawer.hidden = false;
    drawerBackdrop.hidden = false;
    trayTrigger.setAttribute('aria-expanded', 'true');
    document.getElementById('drawer-close').focus();
  }

  function closeDrawer() {
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    trayTrigger.setAttribute('aria-expanded', 'false');
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  trayTrigger.addEventListener('click', openDrawer);
  document.getElementById('drawer-close').addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  drawerBody.addEventListener('click', (e) => {
    if (e.target.closest('#tray-browse-btn')) {
      closeDrawer();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const qBtn = e.target.closest('[data-qty-id]');
    if (!qBtn) return;
    const id = qBtn.dataset.qtyId;
    const delta = Number(qBtn.dataset.delta);
    const next = (tray[id] || 0) + delta;
    if (next <= 0) delete tray[id];
    else tray[id] = next;
    saveTray();
    updateBagBadge();
    renderTray();
  });

  placeOrderBtn.addEventListener('click', () => {
    if (totalCount() === 0) return;
    const code = `FB-${100 + Math.floor(Math.random() * 899)}`;
    tray = {};
    saveTray();
    updateBagBadge();
    renderTray();
    orderConfirmation.hidden = false;
    orderConfirmation.textContent = `Counter ticket ${code} recorded. Collect at the espresso bar in 6 minutes.`;
  });

  /* Our Story / Bar Notes Modal */
  const storyModal = document.getElementById('story-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');

  function openStory() {
    lastFocusedEl = document.activeElement;
    storyModal.hidden = false;
    modalBackdrop.hidden = false;
    document.getElementById('story-close').focus();
  }

  function closeStory() {
    storyModal.hidden = true;
    modalBackdrop.hidden = true;
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  document.getElementById('story-trigger').addEventListener('click', openStory);
  document.getElementById('footer-story-trigger').addEventListener('click', openStory);
  document.getElementById('story-close').addEventListener('click', closeStory);
  modalBackdrop.addEventListener('click', closeStory);
  document.getElementById('modal-menu-link').addEventListener('click', closeStory);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!drawer.hidden) closeDrawer();
      if (!storyModal.hidden) closeStory();
    }
  });

  /* Inline SVG extraction-pressure bar chart */
  const barsGroup = document.getElementById('pressure-bars');
  const pressureLine = document.getElementById('pressure-line');
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function renderRecipe(key) {
    const data = RECIPES[key];
    if (!data) return;

    document.getElementById('spec-dose').textContent = data.dose;
    document.getElementById('spec-yield').textContent = data.yield;
    document.getElementById('spec-temp').textContent = data.temp;
    document.getElementById('spec-time').textContent = data.time;

    const baseLine = 188;
    const maxHeight = 156;
    const startX = 68;
    const slotW = 50.4;
    const barW = 30;
    const pts = [];

    if (barsGroup.children.length === 0) {
      data.bars.forEach((_, idx) => {
        const rect = document.createElementNS(SVG_NS, 'rect');
        rect.setAttribute('class', 'pressure-bar');
        rect.setAttribute('x', String(startX + idx * slotW));
        rect.setAttribute('width', String(barW));
        rect.setAttribute('rx', '4');
        barsGroup.appendChild(rect);
      });
    }

    data.bars.forEach((val, idx) => {
      const h = (val / 9) * maxHeight;
      const y = baseLine - h;
      const x = startX + idx * slotW;
      const rect = barsGroup.children[idx];
      rect.setAttribute('y', y.toFixed(1));
      rect.setAttribute('height', h.toFixed(1));
      rect.setAttribute('fill', val >= 8 ? '#600216' : 'rgba(96, 2, 22, 0.28)');
      pts.push(`${(x + barW / 2).toFixed(1)},${y.toFixed(1)}`);
    });

    pressureLine.setAttribute('d', `M ${pts.join(' L ')}`);
  }

  document.querySelectorAll('.pour-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pour-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderRecipe(btn.dataset.recipe);
    });
  });

  /* Booking form validation & in-place confirmation */
  const form = document.getElementById('booking-form');
  const confirmBox = document.getElementById('booking-confirm');
  const confirmRef = document.getElementById('confirm-ref');
  const confirmSummary = document.getElementById('confirm-summary');

  function setError(id, msg) {
    document.getElementById(id).textContent = msg;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guest-name').value.trim();
    const email = document.getElementById('guest-email').value.trim();
    const location = document.getElementById('cafe-location').value;
    const slot = document.getElementById('tasting-slot').value;

    let valid = true;
    setError('err-name', '');
    setError('err-email', '');
    setError('err-location', '');
    setError('err-slot', '');

    if (name.length < 2) {
      setError('err-name', 'Enter a guest name.');
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('err-email', 'Enter a valid email address.');
      valid = false;
    }
    if (!location) {
      setError('err-location', 'Select a cafe location.');
      valid = false;
    }
    if (!slot) {
      setError('err-slot', 'Select a tasting slot.');
      valid = false;
    }

    if (!valid) return;

    const code = `FB-${200 + Math.floor(Math.random() * 799)}`;
    confirmRef.textContent = `REF ${code}`;
    confirmSummary.textContent = `${name}, your flight at ${location} is held for ${slot}. Confirmation details were recorded for ${email}.`;
    form.hidden = true;
    confirmBox.hidden = false;
  });

  document.getElementById('booking-reset').addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    confirmBox.hidden = true;
    document.getElementById('guest-name').focus();
  });

  /* Scroll reveals */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if (prefersReduced) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  /* Initial render */
  renderMenu();
  renderTray();
  updateBagBadge();
  renderRecipe('espresso');
})();
