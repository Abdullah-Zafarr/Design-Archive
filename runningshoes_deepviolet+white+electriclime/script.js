(() => {
  const LAYERS = [
    {
      code: 'LAYER 01 / BREATHABILITY',
      title: 'Mono-Mesh Vapor Upper',
      desc: 'Single-piece engineered heather knit locks down the midfoot at 42 grams while venting heat on long threshold blocks.',
      ret: '84%',
      mass: '212 g',
      drop: '8 mm',
    },
    {
      code: 'LAYER 02 / STEP-IN RESPONSE',
      title: 'Nitrogen Pebax Top Bed',
      desc: 'Soft 38 A supercritical foam sits directly below the sockliner to cushion heel strikes before loading the plate.',
      ret: '86%',
      mass: '212 g',
      drop: '8 mm',
    },
    {
      code: 'LAYER 03 / PROPULSION',
      title: 'Electric Lime Carbon Spoon Plate',
      desc: 'Full-length 1.2 mm forked carbon-fiber chassis transfers vertical landing load into crisp forward toe-off.',
      ret: '89%',
      mass: '212 g',
      drop: '8 mm',
    },
    {
      code: 'LAYER 04 / STRUCTURAL STACK',
      title: 'Supercritical Heel Carrier',
      desc: 'Dual-density 38 mm heel geometry stabilizes late-marathon pronation when calf muscles fatigue.',
      ret: '82%',
      mass: '212 g',
      drop: '8 mm',
    },
    {
      code: 'LAYER 05 / TRACTION',
      title: 'Zoned Wet-Road Rubber',
      desc: '2.1 mm micro-siped rubber under the forefoot and lateral heel bites slick asphalt without deadening foam flex.',
      ret: '84%',
      mass: '212 g',
      drop: '8 mm',
    },
    {
      code: 'LAYER 06 / TRANSITION',
      title: 'Beveled Heel Crash Pad',
      desc: 'Rockered rear bevel smooths touchdown cadence into mid-stance across paces from 3:15/km to 5:00/km.',
      ret: '84%',
      mass: '212 g',
      drop: '8 mm',
    },
  ];

  const SLIDES = [
    { num: '01', eyebrow: 'NEW · STRATA 6', sub: 'Six layers of foam. 212 grams.' },
    { num: '02', eyebrow: 'CARBON · FORKED', sub: '84% measured energy return.' },
    { num: '03', eyebrow: 'STACK · 38 MM', sub: '8 mm drop for clean turnover.' },
    { num: '04', eyebrow: 'DROP · BATCH 06', sub: 'Men & women US 8 to 12.' },
  ];

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  }, { passive: true });

  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  menuToggle.addEventListener('click', () => {
    const open = mobileDrawer.hasAttribute('hidden');
    mobileDrawer.toggleAttribute('hidden', !open);
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.setAttribute('hidden', '');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Hero slide indicator
  let slideIdx = 0;
  const cycleBtn = document.getElementById('cycleSlideBtn');
  cycleBtn.addEventListener('click', () => {
    slideIdx = (slideIdx + 1) % SLIDES.length;
    const s = SLIDES[slideIdx];
    document.getElementById('slideNum').textContent = s.num;
    document.getElementById('heroEyebrow').textContent = s.eyebrow;
    document.getElementById('heroSub').textContent = s.sub;
  });

  // Layer explorer
  const layerBtns = document.querySelectorAll('.layer-btn');
  layerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = LAYERS[Number(btn.dataset.layer)];
      layerBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      document.getElementById('layerCode').textContent = data.code;
      document.getElementById('layerTitle').textContent = data.title;
      document.getElementById('layerDesc').textContent = data.desc;
      document.getElementById('layerReturn').textContent = data.ret;
      document.getElementById('layerMass').textContent = data.mass;
      document.getElementById('layerDrop').textContent = data.drop;
    });
  });

  // Fit & Size + Locker Bag
  let selectedFit = 'Men';
  let selectedSize = '10';
  const fitBtns = document.querySelectorAll('.fit-btn');
  const sizeBtns = document.querySelectorAll('.size-btn');

  function setFit(fit) {
    selectedFit = fit;
    fitBtns.forEach((b) => {
      const on = b.dataset.fit === fit;
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-checked', String(on));
    });
  }

  fitBtns.forEach((btn) => btn.addEventListener('click', () => setFit(btn.dataset.fit)));
  document.querySelectorAll('[data-fit-link]').forEach((link) => {
    link.addEventListener('click', () => setFit(link.dataset.fitLink));
  });

  sizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSize = btn.dataset.size;
      sizeBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
    });
  });

  const STORAGE_KEY = 'strata_locker_v1';
  let locker = [];
  try { locker = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { locker = []; }

  const bagDrawer = document.getElementById('bagDrawer');
  const bagItems = document.getElementById('bagItems');
  const bagTotal = document.getElementById('bagTotal');
  const bagCountBadge = document.getElementById('bagCountBadge');
  const checkoutNote = document.getElementById('checkoutNote');

  function saveLocker() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(locker)); } catch {}
  }

  function renderLocker() {
    const qty = locker.reduce((acc, item) => acc + item.qty, 0);
    bagCountBadge.hidden = qty === 0;
    bagCountBadge.textContent = String(qty);
    bagTotal.textContent = `$${qty * 185}`;

    if (locker.length === 0) {
      bagItems.innerHTML = '<p>Your gear locker is empty. Pick a fit and US size below to reserve STRATA 6.</p>';
      return;
    }

    bagItems.innerHTML = locker.map((item, idx) => `
      <div class="bag-item">
        <div>
          <strong>STRATA 6 — ${item.fit} US ${item.size}</strong>
          <div>Qty ${item.qty} · $${item.qty * 185}</div>
        </div>
        <button class="bag-remove" type="button" data-remove="${idx}">Remove</button>
      </div>
    `).join('');

    bagItems.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        locker.splice(Number(btn.dataset.remove), 1);
        saveLocker();
        renderLocker();
      });
    });
  }

  function openBag() {
    bagDrawer.classList.add('is-open');
    bagDrawer.setAttribute('aria-hidden', 'false');
    checkoutNote.textContent = '';
  }

  function closeBag() {
    bagDrawer.classList.remove('is-open');
    bagDrawer.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('openBagBtn').addEventListener('click', openBag);
  document.getElementById('closeBagBtn').addEventListener('click', closeBag);
  document.getElementById('drawerBackdrop').addEventListener('click', closeBag);

  document.getElementById('addToLockerBtn').addEventListener('click', () => {
    const match = locker.find((i) => i.fit === selectedFit && i.size === selectedSize);
    if (match) match.qty += 1;
    else locker.push({ fit: selectedFit, size: selectedSize, qty: 1 });
    saveLocker();
    renderLocker();
    openBag();
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (locker.length === 0) {
      checkoutNote.textContent = 'Select a pair before reserving.';
      return;
    }
    const qty = locker.reduce((acc, i) => acc + i.qty, 0);
    locker = [];
    saveLocker();
    renderLocker();
    checkoutNote.textContent = `Batch 06 pair reservation logged (${qty} pair).`;
  });

  renderLocker();

  // Film modal
  const filmModal = document.getElementById('filmModal');
  document.getElementById('openFilmBtn').addEventListener('click', () => filmModal.removeAttribute('hidden'));
  document.getElementById('closeFilmBtn').addEventListener('click', () => filmModal.setAttribute('hidden', ''));
  document.getElementById('filmBackdrop').addEventListener('click', () => filmModal.setAttribute('hidden', ''));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBag();
      filmModal.setAttribute('hidden', '');
    }
  });

  // Drop alert form
  const dropForm = document.getElementById('dropForm');
  const dropEmail = document.getElementById('dropEmail');
  const dropMsg = document.getElementById('dropMsg');
  const resetDropBtn = document.getElementById('resetDropBtn');

  dropForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = dropEmail.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      dropMsg.textContent = 'Enter a valid email address.';
      return;
    }
    dropMsg.textContent = `Drop alert confirmed for ${val}.`;
    dropEmail.disabled = true;
    resetDropBtn.hidden = false;
  });

  resetDropBtn.addEventListener('click', () => {
    dropEmail.disabled = false;
    dropEmail.value = '';
    dropMsg.textContent = '';
    resetDropBtn.hidden = true;
    dropEmail.focus();
  });

  // Reveals
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach((el) => io.observe(el));
})();
