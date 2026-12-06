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

})();
