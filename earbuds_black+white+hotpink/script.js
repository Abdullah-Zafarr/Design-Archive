(() => {
  const MODES = {
    studio: {
      title: 'Studio Reference Curve',
      badge: '-46 dB Seal',
      desc: 'Linear sub-bass extension down to 20 Hz with controlled 3 kHz vocal presence for zero listener fatigue across 8-hour sessions.',
      driver: '11 mm Be',
      iso: '-46 dB',
      latency: '38 ms',
      codec: 'LDAC 24-bit',
      readout: '+1.5 dB @ 60 Hz',
      path: 'M40 165 C110 130, 170 120, 240 142 C310 162, 390 122, 460 112 C495 108, 520 125, 536 142',
    },
    anc: {
      title: 'Nocturne Hybrid ANC',
      badge: '48 kHz Sample',
      desc: 'Phase-inverted low-frequency attenuation locks onto cabin drone and subway rumble while preserving upper vocal sparkle.',
      driver: '11 mm Be',
      iso: '-48 dB',
      latency: '42 ms',
      codec: 'AAC / LDAC',
      readout: '+3.0 dB @ 45 Hz',
      path: 'M40 140 C105 102, 168 112, 240 146 C315 170, 392 130, 462 120 C495 116, 520 132, 536 150',
    },
    ambient: {
      title: 'Open Transparency Pass',
      badge: '0 ms Bleed',
      desc: 'Natural spatial pass-through mixes street awareness cleanly underneath acoustic tracks without metallic microphone hiss.',
      driver: '11 mm Be',
      iso: '-12 dB',
      latency: '18 ms',
      codec: 'LC3 Low-Lat',
      readout: '0.0 dB Flat',
      path: 'M40 156 C120 150, 200 148, 280 145 C360 142, 440 136, 536 144',
    },
  };

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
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

  // Acoustic tabs
  const tabs = document.querySelectorAll('.mode-tab');
  const curvePath = document.getElementById('curvePath');
  const curveArea = document.getElementById('curveArea');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const data = MODES[tab.dataset.mode];
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      document.getElementById('modeTitle').textContent = data.title;
      document.getElementById('modeBadge').textContent = data.badge;
      document.getElementById('modeDesc').textContent = data.desc;
      document.getElementById('metricDriver').textContent = data.driver;
      document.getElementById('metricIso').textContent = data.iso;
      document.getElementById('metricLatency').textContent = data.latency;
      document.getElementById('metricCodec').textContent = data.codec;
      document.getElementById('curveReadout').textContent = data.readout;
      curvePath.setAttribute('d', data.path);
      curveArea.setAttribute('d', `${data.path} L536 240 L40 240 Z`);
    });
  });

  // Finish selector & persistent bag
  let selectedFinish = 'Obsidian + Hot Pink';
  const finishBtns = document.querySelectorAll('.finish-btn');
  finishBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedFinish = btn.dataset.finish;
      finishBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-selected', on);
        b.setAttribute('aria-checked', String(on));
      });
    });
  });

  const STORAGE_KEY = 'velour_bag_v1';
  let bag = [];
  try {
    bag = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    bag = [];
  }

  const bagDrawer = document.getElementById('bagDrawer');
  const bagItems = document.getElementById('bagItems');
  const bagTotal = document.getElementById('bagTotal');
  const bagCountBadge = document.getElementById('bagCountBadge');
  const checkoutNote = document.getElementById('checkoutNote');

  function saveBag() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(bag)); } catch {}
  }

  function renderBag() {
    const qty = bag.reduce((acc, item) => acc + item.qty, 0);
    bagCountBadge.hidden = qty === 0;
    bagCountBadge.textContent = String(qty);
    bagTotal.textContent = `$${qty * 249}`;

    if (bag.length === 0) {
      bagItems.innerHTML = '<p class="bag-item-sub">Your bag is empty. Select a finish in section 01 to add Velour One.</p>';
      return;
    }

    bagItems.innerHTML = bag.map((item, idx) => `
      <div class="bag-item">
        <div class="bag-item-meta">
          <strong>Velour One — ${item.finish}</strong>
          <span class="bag-item-sub">Qty ${item.qty} · $${item.qty * 249}</span>
        </div>
        <button class="bag-remove" type="button" data-remove="${idx}">Remove</button>
      </div>
    `).join('');

    bagItems.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bag.splice(Number(btn.dataset.remove), 1);
        saveBag();
        renderBag();
      });
    });
  }

  function openDrawer() {
    bagDrawer.classList.add('is-open');
    bagDrawer.setAttribute('aria-hidden', 'false');
    checkoutNote.textContent = '';
  }

  function closeDrawer() {
    bagDrawer.classList.remove('is-open');
    bagDrawer.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('openBagBtn').addEventListener('click', openDrawer);
  document.getElementById('closeBagBtn').addEventListener('click', closeDrawer);
  document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);
  document.getElementById('addToBagBtn').addEventListener('click', () => {
    const existing = bag.find((item) => item.finish === selectedFinish);
    if (existing) existing.qty += 1;
    else bag.push({ finish: selectedFinish, qty: 1 });
    saveBag();
    renderBag();
    openDrawer();
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (bag.length === 0) {
      checkoutNote.textContent = 'Add Velour One before completing reservation.';
      return;
    }
    const count = bag.reduce((acc, i) => acc + i.qty, 0);
    bag = [];
    saveBag();
    renderBag();
    checkoutNote.textContent = `Batch 04 reservation logged for ${count} unit(s).`;
  });

  renderBag();

  // Story & spec dialog
  const storyModal = document.getElementById('storyModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalCopy = document.getElementById('modalCopy');
  function openModal(title, copy) {
    modalTitle.textContent = title;
    modalCopy.textContent = copy;
    storyModal.removeAttribute('hidden');
  }
  function closeModal() {
    storyModal.setAttribute('hidden', '');
  }
  document.getElementById('openStoryBtn').addEventListener('click', () => {
    openModal('Velour Acoustic Story', 'Engineered around an 11 mm beryllium diaphragm and damped rear acoustic chamber, Velour One captures micro-transients down to 20 Hz while sealing ambient city noise by 46 dB.');
  });
  document.getElementById('searchToggle').addEventListener('click', () => {
    openModal('Quick Technical Index', '40-hour total battery reserve · 4.6 g per bud · IPX5 sweat and rain seal · Bluetooth 5.4 multipoint with 24-bit LDAC.');
  });
  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('modalBackdrop').addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal();
    }
  });

  // Form validation & reset
  const reserveForm = document.getElementById('reserveForm');
  const reserveEmail = document.getElementById('reserveEmail');
  const reserveMsg = document.getElementById('reserveMsg');
  const resetReserveBtn = document.getElementById('resetReserveBtn');

  reserveForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = reserveEmail.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      reserveMsg.textContent = 'Enter a valid email address.';
      return;
    }
    reserveMsg.textContent = `Dispatch alert active for ${val}.`;
    reserveEmail.disabled = true;
    resetReserveBtn.hidden = false;
  });

  resetReserveBtn.addEventListener('click', () => {
    reserveEmail.disabled = false;
    reserveEmail.value = '';
    reserveMsg.textContent = '';
    resetReserveBtn.hidden = true;
    reserveEmail.focus();
  });

  // Scroll reveals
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
