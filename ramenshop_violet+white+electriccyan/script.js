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


})();
