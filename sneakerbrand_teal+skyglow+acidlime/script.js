(() => {
  'use strict';

  const EDITIONS = {
    glacier: {
      code: 'CX-04-GLC · 142 / 500 REMAINING',
      title: 'CARBEX 04 — Glacier Teal',
      sub: 'Ballistic ripstop quarter panels, washed slate suede mudguard, and semi-translucent ice tread.',
      weight: '318 g',
      stack: '34 mm',
      drop: '6 mm',
    },
    acid: {
      code: 'CX-04-ACD · 068 / 500 REMAINING',
      title: 'CARBEX 04 — Acid Tread',
      sub: 'High-visibility lime torsion ribs under matte teal ballistic mesh and reflective heel webbing.',
      weight: '312 g',
      stack: '34 mm',
      drop: '6 mm',
    },
    chalk: {
      code: 'CX-04-CHK · 204 / 500 REMAINING',
      title: 'CARBEX 04 — Chalk Concrete',
      sub: 'Uncoated off-white nubuck overlays paired with deep teal carbon shank and neutral grey lugs.',
      weight: '324 g',
      stack: '35 mm',
      drop: '6 mm',
    },
  };

  const ZONES = {
    heel: '52C compression EVA cradle surrounds a 44C rebound core to absorb stair and concrete heel strikes without wallow.',
    shank: 'Full-length forked carbon torsion plate bridges midfoot arch drop and prevents twist on uneven curbs.',
    forefoot: '4.5 mm multi-directional diamond tread geometry channels standing water away from push-off flex grooves.',
  };

  const STORAGE_CART = 'carbex_drop04_cart_v1';
  const STORAGE_RES = 'carbex_drop04_reserve_v1';

  const header = document.getElementById('site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 28);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile Menu
  const menuOpen = document.getElementById('menu-open');
  const menuClose = document.getElementById('menu-close');
  const mobileMenu = document.getElementById('mobile-menu');
  const setMenu = (open) => {
    mobileMenu.hidden = !open;
    menuOpen.setAttribute('aria-expanded', String(open));
  };
  menuOpen.addEventListener('click', () => setMenu(true));
  menuClose.addEventListener('click', () => setMenu(false));
  mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Configurator State
  let activeEdition = 'glacier';
  let activeSize = 'EU 42 / US 9';

  const editionBtns = document.querySelectorAll('[data-edition]');
  const editionCodeEl = document.getElementById('edition-code');
  const editionTitleEl = document.getElementById('edition-title');
  const editionSubEl = document.getElementById('edition-sub');
  const specWeight = document.getElementById('spec-weight');
  const specStack = document.getElementById('spec-stack');
  const specDrop = document.getElementById('spec-drop');

  editionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeEdition = btn.dataset.edition;
      editionBtns.forEach((b) => {
        const match = b === btn;
        b.classList.toggle('is-active', match);
        b.setAttribute('aria-selected', String(match));
      });
      const data = EDITIONS[activeEdition];
      editionCodeEl.textContent = data.code;
      editionTitleEl.textContent = data.title;
      editionSubEl.textContent = data.sub;
      specWeight.textContent = data.weight;
      specStack.textContent = data.stack;
      specDrop.textContent = data.drop;
    });
  });

  // Outsole Zone Selector (sync SVG + tabs)
  const zoneBtns = document.querySelectorAll('.zone-btn');
  const soleZones = document.querySelectorAll('.sole-zone');
  const zoneDescEl = document.getElementById('zone-desc');

  const selectZone = (zone) => {
    zoneBtns.forEach((b) => {
      const on = b.dataset.zone === zone;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    soleZones.forEach((z) => z.classList.toggle('is-active', z.dataset.zone === zone));
    zoneDescEl.textContent = ZONES[zone];
  };
  zoneBtns.forEach((b) => b.addEventListener('click', () => selectZone(b.dataset.zone)));
  soleZones.forEach((z) => z.addEventListener('click', () => selectZone(z.dataset.zone)));

  // Size Selector
  const sizeBtns = document.querySelectorAll('.size-btn');
  const selectedSizeLabel = document.getElementById('selected-size-label');
  sizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSize = btn.dataset.size;
      sizeBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-checked', String(on));
      });
      selectedSizeLabel.textContent = activeSize;
    });
  });

  // Persistent Cart Drawer
  const cartOpen = document.getElementById('cart-open');
  const cartClose = document.getElementById('cart-close');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartCount = document.getElementById('cart-count');
  const cartItemsEl = document.getElementById('cart-items');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const addBtn = document.getElementById('add-to-cart');
  const cartFeedback = document.getElementById('cart-feedback');
  const checkoutBtn = document.getElementById('cart-checkout');
  const drawerNote = document.getElementById('drawer-note');

  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem(STORAGE_CART) || '[]');
    if (!Array.isArray(cart)) cart = [];
  } catch { cart = []; }

  const saveCart = () => {
    try { localStorage.setItem(STORAGE_CART, JSON.stringify(cart)); } catch {}
  };

  const renderCart = () => {
    cartCount.textContent = String(cart.length);
    cartSubtotalEl.textContent = `$${cart.length * 240}`;
    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p style="margin:0;color:rgba(244,248,249,0.72);font-size:14px;">Your Drop 04 bag is empty. Select a colorway and EU size to add a numbered pair.</p>';
      return;
    }
    cartItemsEl.innerHTML = '';
    cart.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `<div><strong>${item.title}</strong><span>${item.size} · $240</span></div>`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'remove-btn';
      rm.textContent = 'Remove';
      rm.addEventListener('click', () => {
        cart.splice(idx, 1);
        saveCart();
        renderCart();
      });
      row.appendChild(rm);
      cartItemsEl.appendChild(row);
    });
  };

  const toggleCart = (open) => {
    cartDrawer.hidden = !open;
    if (open) {
      drawerNote.textContent = '';
      cartClose.focus();
    }
  };
  cartOpen.addEventListener('click', () => toggleCart(true));
  cartClose.addEventListener('click', () => toggleCart(false));
  drawerBackdrop.addEventListener('click', () => toggleCart(false));

  addBtn.addEventListener('click', () => {
    const info = EDITIONS[activeEdition];
    cart.push({ title: info.title, size: activeSize });
    saveCart();
    renderCart();
    cartFeedback.textContent = `Added ${info.title} (${activeSize}) to bag.`;
  });

  checkoutBtn.addEventListener('click', () => {
    drawerNote.textContent = cart.length
      ? `Hold code CX-${400 + cart.length} issued for ${cart.length} pair(s).`
      : 'Add a pair before locking an allocation.';
  });

  renderCart();

  // Early Access Form
  const form = document.getElementById('reserve-form');
  const formError = document.getElementById('form-error');
  const doneBox = document.getElementById('reserve-done');
  const resSummary = document.getElementById('res-summary');
  const resReset = document.getElementById('res-reset');
  const nameInput = document.getElementById('res-name');
  const emailInput = document.getElementById('res-email');
  const sizeSelect = document.getElementById('res-size');

  const showDone = (payload) => {
    form.hidden = true;
    doneBox.hidden = false;
    resSummary.textContent = `${payload.name} (${payload.email}) — ${payload.size} held for 24 hours.`;
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_RES) || 'null');
    if (saved && saved.email) showDone(saved);
  } catch {}

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const size = sizeSelect.value;
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formError.textContent = 'Enter your name and a valid email address.';
      return;
    }
    formError.textContent = '';
    const payload = { name, email, size };
    try { localStorage.setItem(STORAGE_RES, JSON.stringify(payload)); } catch {}
    showDone(payload);
  });

  resReset.addEventListener('click', () => {
    try { localStorage.removeItem(STORAGE_RES); } catch {}
    doneBox.hidden = true;
    form.hidden = false;
  });

  // Escape handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!cartDrawer.hidden) toggleCart(false);
      if (!mobileMenu.hidden) setMenu(false);
    }
  });

  // Scroll Reveals
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    reveals.forEach((el) => io.observe(el));
    requestAnimationFrame(() => {
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
          el.classList.add('is-visible');
        }
      });
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
