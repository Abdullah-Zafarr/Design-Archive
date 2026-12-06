(() => {
  const REFS = {
    '41-01': {
      code: 'REF. 41-01 · BIEL',
      name: 'Aurora Wave Steel',
      price: 12400,
      desc: 'Hand-applied emerald luminous ribbon embedded beneath mirror-black lacquer inside a 904L brushed steel case.',
      caseSize: '41.0 × 9.4 mm',
      crystal: 'Box Sapphire AR',
      water: '100 m / 10 ATM',
    },
    '41-02': {
      code: 'REF. 41-02 · BIEL',
      name: 'Polar Night Obsidian',
      price: 13100,
      desc: 'DLC-hardened dark steel bezel framing a deep midnight grand feu enamel dial with subtle aurora trace.',
      caseSize: '41.0 × 9.6 mm',
      crystal: 'Domed Sapphire AR',
      water: '100 m / 10 ATM',
    },
    '39-04': {
      code: 'REF. 39-04 · BIEL',
      name: 'Glacier Field 39',
      price: 11800,
      desc: 'Compact 39 mm proportion with integrated three-link bracelet and exhibition sapphire caseback.',
      caseSize: '39.0 × 8.9 mm',
      crystal: 'Flat Sapphire AR',
      water: '150 m / 15 ATM',
    },
  };

  const STORAGE_DOSSIER = 'polaris_dossier_v1';
  const STORAGE_DRAFT = 'polaris_alloc_draft_v1';

  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  }, { passive: true });

  menuToggle.addEventListener('click', () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  mobileDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Synchronous Frame-0 Aurora Canvas Engine
  const canvas = document.getElementById('polarisAuroraCanvas');
  const ctx = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let phase = 0.7;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawAurora(t) {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    // Base diagonal aurora glow from top-left toward lower-center
    const g1 = ctx.createRadialGradient(w * 0.24, h * 0.36, 10, w * 0.28, h * 0.44, w * 0.56);
    g1.addColorStop(0, 'rgba(43, 240, 138, 0.26)');
    g1.addColorStop(0.42, 'rgba(0, 134, 70, 0.22)');
    g1.addColorStop(1, 'rgba(0, 4, 18, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    // Sinuous northern-light ribbons behind headline and leading to watch bezel
    const ribbons = [
      { yBase: h * 0.34, amp: 58, width: 54, alpha: 0.34, shift: 0 },
      { yBase: h * 0.52, amp: 74, width: 76, alpha: 0.28, shift: 1.4 },
      { yBase: h * 0.72, amp: 48, width: 42, alpha: 0.22, shift: 2.3 },
    ];

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const r of ribbons) {
      ctx.beginPath();
      for (let x = -40; x <= w * 0.68; x += 18) {
        const norm = x / (w * 0.68);
        const y = r.yBase + Math.sin(norm * 3.2 + t + r.shift) * r.amp + norm * (h * 0.26);
        if (x === -40) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(43, 240, 138, ${r.alpha})`;
      ctx.lineWidth = r.width;
      ctx.lineCap = 'round';
      ctx.filter = 'blur(22px)';
      ctx.stroke();

      ctx.strokeStyle = `rgba(180, 255, 220, ${r.alpha * 0.75})`;
      ctx.lineWidth = r.width * 0.22;
      ctx.filter = 'blur(8px)';
      ctx.stroke();
    }
    ctx.restore();
  }

  resizeCanvas();
  drawAurora(phase);
  window.addEventListener('resize', () => {
    resizeCanvas();
    drawAurora(phase);
  });

  if (!reducedMotion) {
    const loop = () => {
      phase += 0.008;
      drawAurora(phase);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // Reference Tablist
  let activeRef = '41-01';
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const refCode = document.getElementById('refCode');
  const refPrice = document.getElementById('refPrice');
  const refName = document.getElementById('refName');
  const refDesc = document.getElementById('refDesc');
  const refCase = document.getElementById('refCase');
  const refCrystal = document.getElementById('refCrystal');
  const refWater = document.getElementById('refWater');
  const dossierLive = document.getElementById('dossierLive');

  function selectRef(key) {
    const r = REFS[key];
    if (!r) return;
    activeRef = key;
    tabs.forEach((t) => {
      const sel = t.dataset.ref === key;
      t.classList.toggle('is-selected', sel);
      t.setAttribute('aria-selected', String(sel));
    });
    refCode.textContent = r.code;
    refPrice.textContent = `CHF ${r.price.toLocaleString('en-US')}`;
    refName.textContent = r.name;
    refDesc.textContent = r.desc;
    refCase.textContent = r.caseSize;
    refCrystal.textContent = r.crystal;
    refWater.textContent = r.water;
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectRef(tab.dataset.ref));
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== -1) {
        e.preventDefault();
        tabs[next].focus();
        selectRef(tabs[next].dataset.ref);
      }
    });
  });

  // Barrel Power Reserve Bench
  let reserve = 72;
  const reserveHoursEl = document.getElementById('reserveHours');
  const amplitudeDegEl = document.getElementById('amplitudeDeg');
  const torqueDot = document.getElementById('torqueDot');

  function renderBarrel() {
    reserveHoursEl.textContent = `${reserve} h`;
    const amp = Math.round(235 + (reserve / 72) * 63);
    amplitudeDegEl.textContent = `${amp}°`;
    const x = 20 + ((72 - reserve) / 72) * 240;
    const t = (72 - reserve) / 72;
    const y = 82 - Math.sin((1 - t * 0.72) * Math.PI * 0.5) * 44;
    torqueDot.setAttribute('cx', String(Math.round(x)));
    torqueDot.setAttribute('cy', String(Math.round(y)));
  }

  document.getElementById('windBtn').addEventListener('click', () => {
    reserve = Math.min(72, reserve + 12);
    renderBarrel();
  });
  document.getElementById('runDownBtn').addEventListener('click', () => {
    reserve = Math.max(0, reserve - 12);
    renderBarrel();
  });
  renderBarrel();

  // Persistent Dossier Drawer
  const openDossierBtn = document.getElementById('openDossierBtn');
  const closeDossierBtn = document.getElementById('closeDossierBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const dossierDrawer = document.getElementById('dossierDrawer');
  const dossierBody = document.getElementById('dossierBody');
  const dossierTotal = document.getElementById('dossierTotal');
  const dossierCountBadge = document.getElementById('dossierCountBadge');
  let lastTrigger = null;

  function loadDossier() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_DOSSIER) || '[]');
    } catch {
      return [];
    }
  }

  function saveDossier(items) {
    try {
      localStorage.setItem(STORAGE_DOSSIER, JSON.stringify(items));
    } catch {}
    renderDossier();
  }

  function renderDossier() {
    const items = loadDossier();
    const count = items.reduce((s, i) => s + i.qty, 0);
    dossierCountBadge.textContent = String(count);
    dossierCountBadge.hidden = count === 0;

    if (items.length === 0) {
      dossierBody.innerHTML = '<p style="opacity:0.75">No references saved in your allocation dossier yet.</p>';
      dossierTotal.textContent = 'CHF 0';
      return;
    }

    let total = 0;
    dossierBody.innerHTML = items.map((item) => {
      total += item.price * item.qty;
      return `
        <div class="drawer-item">
          <div>
            <strong>${item.name}</strong>
            <div style="font-size:12px;opacity:0.75">Ref. ${item.key} · CHF ${item.price.toLocaleString('en-US')}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <button class="icon-close" data-qty="${item.key}:-1" type="button" aria-label="Remove one">−</button>
            <span style="font-family:var(--font-mono);font-variant-numeric:tabular-nums">${item.qty}</span>
            <button class="icon-close" data-qty="${item.key}:1" type="button" aria-label="Add one">+</button>
          </div>
        </div>`;
    }).join('');
    dossierTotal.textContent = `CHF ${total.toLocaleString('en-US')}`;

    dossierBody.querySelectorAll('[data-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, delta] = btn.dataset.qty.split(':');
        const next = loadDossier()
          .map((it) => it.key === k ? { ...it, qty: it.qty + Number(delta) } : it)
          .filter((it) => it.qty > 0);
        saveDossier(next);
      });
    });
  }

  function openDossier(trigger) {
    lastTrigger = trigger;
    drawerBackdrop.hidden = false;
    dossierDrawer.hidden = false;
    closeDossierBtn.focus();
  }

  function closeDossier() {
    drawerBackdrop.hidden = true;
    dossierDrawer.hidden = true;
    lastTrigger?.focus();
  }

  document.getElementById('addDossierBtn').addEventListener('click', () => {
    const r = REFS[activeRef];
    const items = loadDossier();
    const found = items.find((i) => i.key === activeRef);
    if (found) found.qty += 1;
    else items.push({ key: activeRef, name: r.name, price: r.price, qty: 1 });
    saveDossier(items);
    dossierLive.textContent = `${r.name} saved to dossier.`;
  });

  openDossierBtn.addEventListener('click', () => openDossier(openDossierBtn));
  closeDossierBtn.addEventListener('click', closeDossier);
  drawerBackdrop.addEventListener('click', closeDossier);
  document.getElementById('goToAllocBtn').addEventListener('click', () => {
    closeDossier();
    document.getElementById('allocation').scrollIntoView({ behavior: 'smooth' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dossierDrawer.hidden) closeDossier();
  });

  // Form validation & draft persistence
  const allocForm = document.getElementById('allocForm');
  const allocConfirm = document.getElementById('allocConfirm');
  const allocError = document.getElementById('allocError');
  const clientName = document.getElementById('clientName');
  const clientEmail = document.getElementById('clientEmail');
  const clientRef = document.getElementById('clientRef');
  const clientSalon = document.getElementById('clientSalon');

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_DRAFT) || '{}');
    if (saved.name) clientName.value = saved.name;
    if (saved.email) clientEmail.value = saved.email;
    if (saved.ref) clientRef.value = saved.ref;
    if (saved.salon) clientSalon.value = saved.salon;
  } catch {}

  [clientName, clientEmail, clientRef, clientSalon].forEach((el) => {
    el.addEventListener('input', () => {
      try {
        localStorage.setItem(STORAGE_DRAFT, JSON.stringify({
          name: clientName.value,
          email: clientEmail.value,
          ref: clientRef.value,
          salon: clientSalon.value,
        }));
      } catch {}
    });
  });

  allocForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = clientName.value.trim();
    const email = clientEmail.value.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      allocError.textContent = 'Enter your name and a valid email address.';
      allocError.hidden = false;
      return;
    }
    allocError.hidden = true;
    document.getElementById('confirmClient').textContent = name;
    document.getElementById('confirmMeta').textContent = `${clientRef.value} · ${clientSalon.value} salon · Copy sent to ${email}.`;
    allocForm.hidden = true;
    allocConfirm.hidden = false;
  });

  document.getElementById('printDossierBtn').addEventListener('click', () => window.print());
  document.getElementById('resetAllocBtn').addEventListener('click', () => {
    allocForm.reset();
    allocConfirm.hidden = true;
    allocForm.hidden = false;
    try { localStorage.removeItem(STORAGE_DRAFT); } catch {}
  });

  // Scroll reveals
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

  renderDossier();
})();
