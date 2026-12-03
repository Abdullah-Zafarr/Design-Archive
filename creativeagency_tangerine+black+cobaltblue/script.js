(() => {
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

  // Work category tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const workRows = document.querySelectorAll('.work-row');
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      workRows.forEach((row) => {
        const match = cat === 'all' || row.dataset.cat === cat;
        row.hidden = !match;
      });
    });
  });

  // Scope estimator
  const scopeChips = document.querySelectorAll('.scope-chip');
  const scopeReadout = document.getElementById('scopeReadout');
  function updateScope() {
    const active = [...scopeChips].filter((c) => c.classList.contains('is-active'));
    if (active.length === 0) {
      scopeChips[0].classList.add('is-active');
      return updateScope();
    }
    const weeks = active.reduce((acc, c) => acc + Number(c.dataset.weeks), 0);
    const cost = active.reduce((acc, c) => acc + Number(c.dataset.cost), 0);
    scopeReadout.textContent = `Estimated Sprint: ${weeks} Weeks · From $${cost}k`;
  }
  scopeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('is-active');
      updateScope();
    });
  });

  // Persistent Monograph Bag
  const BAG_KEY = 'bravehouse_bag_v1';
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(BAG_KEY) || '[]'); } catch { bag = []; }

  const bagDrawer = document.getElementById('bagDrawer');
  const bagItems = document.getElementById('bagItems');
  const bagTotal = document.getElementById('bagTotal');
  const bagCountBadge = document.getElementById('bagCountBadge');
  const checkoutNote = document.getElementById('checkoutNote');

  function saveBag() {
    try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch {}
  }

  function renderBag() {
    const qty = bag.reduce((acc, item) => acc + item.qty, 0);
    bagCountBadge.hidden = qty === 0;
    bagCountBadge.textContent = String(qty);
    bagTotal.textContent = `$${qty * 42}`;

    if (bag.length === 0) {
      bagItems.innerHTML = '<p>No print editions added yet.</p>';
      return;
    }

    bagItems.innerHTML = bag.map((item, idx) => `
      <div class="bag-item">
        <div>
          <strong>${item.title}</strong>
          <div>Qty ${item.qty} · $${item.qty * 42}</div>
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
  document.getElementById('addBookBtn').addEventListener('click', () => {
    const existing = bag.find((i) => i.title === 'Issue 06 — Cobalt & Concrete');
    if (existing) existing.qty += 1;
    else bag.push({ title: 'Issue 06 — Cobalt & Concrete', qty: 1 });
    saveBag();
    renderBag();
    openBag();
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (bag.length === 0) {
      checkoutNote.textContent = 'Add Issue 06 before requesting an invoice.';
      return;
    }
    const qty = bag.reduce((acc, i) => acc + i.qty, 0);
    bag = [];
    saveBag();
    renderBag();
    checkoutNote.textContent = `Studio dispatch invoice queued for ${qty} copy(ies).`;
  });

  renderBag();

  // Brief form
  const briefForm = document.getElementById('briefForm');
  const clientName = document.getElementById('clientName');
  const clientEmail = document.getElementById('clientEmail');
  const briefStatus = document.getElementById('briefStatus');
  const resetBriefBtn = document.getElementById('resetBriefBtn');

  briefForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameVal = clientName.value.trim();
    const emailVal = clientEmail.value.trim();
    if (!nameVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      briefStatus.textContent = 'Provide both your studio name and a valid email address.';
      return;
    }
    briefStatus.textContent = `Brief received from ${nameVal}. ${scopeReadout.textContent}.`;
    clientName.disabled = true;
    clientEmail.disabled = true;
    resetBriefBtn.hidden = false;
  });

  resetBriefBtn.addEventListener('click', () => {
    clientName.disabled = false;
    clientEmail.disabled = false;
    clientName.value = '';
    clientEmail.value = '';
    briefStatus.textContent = '';
    resetBriefBtn.hidden = true;
    clientName.focus();
  });

  // Search modal
  const indexModal = document.getElementById('indexModal');
  document.getElementById('searchToggle').addEventListener('click', () => indexModal.removeAttribute('hidden'));
  document.getElementById('closeModalBtn').addEventListener('click', () => indexModal.setAttribute('hidden', ''));
  document.getElementById('modalBackdrop').addEventListener('click', () => indexModal.setAttribute('hidden', ''));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBag();
      indexModal.setAttribute('hidden', '');
    }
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
