(() => {
  const BAG_KEY = 'pallina_bag_v1';
  const DRAFT_KEY = 'pallina_delivery_draft_v1';

  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navItems = [...document.querySelectorAll('[data-nav]')];
  const sections = ['top', 'flavours', 'shops', 'delivery', 'about']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  // Header scroll state + scroll-spy
  const updateHeaderAndNav = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 28);

    let activeId = 'top';
    for (const sec of sections) {
      const top = sec.offsetTop - 160;
      if (y >= top) activeId = sec.id;
    }
    navItems.forEach((item) => {
      item.classList.toggle('is-active', item.dataset.nav === activeId);
    });
  };
  window.addEventListener('scroll', updateHeaderAndNav, { passive: true });
  updateHeaderAndNav();

  // Mobile drawer
  menuToggle?.addEventListener('click', () => {
    const open = mobileDrawer.hasAttribute('hidden');
    if (open) {
      mobileDrawer.removeAttribute('hidden');
      menuToggle.setAttribute('aria-expanded', 'true');
    } else {
      mobileDrawer.setAttribute('hidden', '');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.setAttribute('hidden', '');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Flavour filtering
  const filterTabs = [...document.querySelectorAll('.filter-tab')];
  const flavourRows = [...document.querySelectorAll('.flavour-row')];
  const emptyLedger = document.getElementById('emptyLedger');
  const resetFilterBtn = document.getElementById('resetFilterBtn');

  const applyFilter = (cat) => {
    filterTabs.forEach((tab) => {
      const match = tab.dataset.filter === cat;
      tab.classList.toggle('is-active', match);
      tab.setAttribute('aria-selected', String(match));
    });

    let visibleCount = 0;
    flavourRows.forEach((row) => {
      const cats = (row.dataset.cat || '').split(' ');
      const show = cat === 'all' || cats.includes(cat);
      row.hidden = !show;
      if (show) visibleCount += 1;
    });
    emptyLedger.hidden = visibleCount > 0;
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
  });
  resetFilterBtn?.addEventListener('click', () => applyFilter('all'));

  // Tub Builder
  const sizePills = [...document.querySelectorAll('.size-pill')];
  const tubChips = document.getElementById('tubChips');
  const tubBuilderStatus = document.getElementById('tubBuilderStatus');
  const addTubToBagBtn = document.getElementById('addTubToBagBtn');

  let tubState = {
    size: '500g',
    slots: 3,
    price: 16,
    flavours: ['Lampone di Bosco'],
  };

  const renderTubBuilder = () => {
    const count = tubState.flavours.length;
    tubBuilderStatus.textContent = `Selected ${count} of ${tubState.slots} flavours for a ${tubState.size} tub (€${tubState.price})`;
    addTubToBagBtn.textContent = `Add tub to bag · €${tubState.price}`;
    addTubToBagBtn.disabled = count === 0;

    if (count === 0) {
      tubChips.innerHTML = '<span class="tub-placeholder">Pick flavours from the counter below to fill your insulated tub.</span>';
    } else {
      tubChips.innerHTML = tubState.flavours
        .map(
          (name) =>
            `<button class="tub-chip" type="button" data-remove-flavour="${name}" aria-label="Remove ${name}">${name} &times;</button>`
        )
        .join('');
    }

    document.querySelectorAll('[data-add-flavour]').forEach((btn) => {
      const name = btn.dataset.addFlavour;
      const inTub = tubState.flavours.includes(name);
      btn.textContent = inTub ? 'Added' : '+ Add to tub';
    });
  };

  sizePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      sizePills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      tubState.size = pill.dataset.tubSize;
      tubState.slots = Number(pill.dataset.slots);
      tubState.price = Number(pill.dataset.price);
      if (tubState.flavours.length > tubState.slots) {
        tubState.flavours = tubState.flavours.slice(0, tubState.slots);
      }
      renderTubBuilder();
    });
  });

  const toggleFlavourInTub = (name) => {
    const idx = tubState.flavours.indexOf(name);
    if (idx !== -1) {
      tubState.flavours.splice(idx, 1);
    } else {
      if (tubState.flavours.length >= tubState.slots) {
        tubState.flavours.shift();
      }
      tubState.flavours.push(name);
    }
    renderTubBuilder();
  };

  document.querySelectorAll('[data-add-flavour]').forEach((btn) => {
    btn.addEventListener('click', () => toggleFlavourInTub(btn.dataset.addFlavour));
  });

  tubChips.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-remove-flavour]');
    if (!chip) return;
    tubState.flavours = tubState.flavours.filter((f) => f !== chip.dataset.removeFlavour);
    renderTubBuilder();
  });

  // Persistent Bag Drawer
  const bagDrawer = document.getElementById('bagDrawer');
  const openBagBtn = document.getElementById('openBagBtn');
  const closeBagBtn = document.getElementById('closeBagBtn');
  const bagBackdrop = document.getElementById('bagBackdrop');
  const bagItemsList = document.getElementById('bagItemsList');
  const bagSubtotal = document.getElementById('bagSubtotal');
  const bagCountBadge = document.getElementById('bagCountBadge');
  const proceedDeliveryBtn = document.getElementById('proceedDeliveryBtn');
  const flavourNotesInput = document.getElementById('flavourNotes');

  let bag = [];
  try {
    const saved = JSON.parse(localStorage.getItem(BAG_KEY) || '[]');
    if (Array.isArray(saved)) bag = saved;
  } catch {
    bag = [];
  }

  const saveBag = () => {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(bag));
    } catch {}
  };

  const renderBag = () => {
    const totalCount = bag.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
    bagSubtotal.textContent = `€${totalPrice}`;

    if (totalCount > 0) {
      bagCountBadge.hidden = false;
      bagCountBadge.textContent = String(totalCount);
    } else {
      bagCountBadge.hidden = true;
    }

    if (bag.length === 0) {
      bagItemsList.innerHTML = '<p class="tub-placeholder">Your insulated tub bag is empty.</p>';
      proceedDeliveryBtn.disabled = true;
      return;
    }

    proceedDeliveryBtn.disabled = false;
    bagItemsList.innerHTML = bag
      .map(
        (item, idx) => `
      <div class="bag-item">
        <div class="bag-item-top">
          <span>${item.size} Insulated Tub</span>
          <span>&euro;${item.price * item.qty}</span>
        </div>
        <p class="bag-item-flavours">${item.flavours.join(', ')}</p>
        <div class="bag-item-controls">
          <button class="qty-btn" type="button" data-bag-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
          <span>${item.qty}</span>
          <button class="qty-btn" type="button" data-bag-inc="${idx}" aria-label="Increase quantity">+</button>
          <button class="bag-remove" type="button" data-bag-del="${idx}">Remove</button>
        </div>
      </div>`
      )
      .join('');
  };

  const openBag = () => {
    bagDrawer.hidden = false;
    closeBagBtn.focus();
  };

  const closeBag = () => {
    bagDrawer.hidden = true;
    openBagBtn.focus();
  };

  openBagBtn?.addEventListener('click', openBag);
  closeBagBtn?.addEventListener('click', closeBag);
  bagBackdrop?.addEventListener('click', closeBag);

  addTubToBagBtn?.addEventListener('click', () => {
    if (tubState.flavours.length === 0) return;
    bag.push({
      size: tubState.size,
      price: tubState.price,
      flavours: [...tubState.flavours],
      qty: 1,
    });
    saveBag();
    renderBag();
    openBag();
  });

  bagItemsList.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-bag-inc]');
    const dec = e.target.closest('[data-bag-dec]');
    const del = e.target.closest('[data-bag-del]');
    if (inc) {
      bag[Number(inc.dataset.bagInc)].qty += 1;
    } else if (dec) {
      const idx = Number(dec.dataset.bagDec);
      bag[idx].qty -= 1;
      if (bag[idx].qty <= 0) bag.splice(idx, 1);
    } else if (del) {
      bag.splice(Number(del.dataset.bagDel), 1);
    } else {
      return;
    }
    saveBag();
    renderBag();
  });

  proceedDeliveryBtn?.addEventListener('click', () => {
    if (bag.length > 0 && flavourNotesInput) {
      flavourNotesInput.value = bag
        .map((item) => `${item.qty}x ${item.size} (${item.flavours.join(', ')})`)
        .join(' · ');
    }
    bagDrawer.hidden = true;
    document.getElementById('delivery')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Search Modal
  const searchModal = document.getElementById('searchModal');
  const searchToggle = document.getElementById('searchToggle');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const searchBackdrop = document.getElementById('searchBackdrop');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  const flavourCatalogue = flavourRows.map((row) => ({
    name: row.dataset.name || '',
    desc: row.querySelector('p')?.textContent || '',
    tag: row.querySelector('.flavour-tag')?.textContent || '',
  }));

  const renderSearch = (query) => {
    const q = query.trim().toLowerCase();
    const matches = flavourCatalogue.filter(
      (f) =>
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.desc.toLowerCase().includes(q) ||
        f.tag.toLowerCase().includes(q)
    );
    if (matches.length === 0) {
      searchResults.innerHTML = '<p class="tub-placeholder">No matching flavours today.</p>';
      return;
    }
    searchResults.innerHTML = matches
      .map(
        (f) => `
      <button class="search-result-btn" type="button" data-pick-flavour="${f.name}">
        <span><strong>${f.name}</strong><br /><small>${f.tag}</small></span>
        <span>+ Tub</span>
      </button>`
      )
      .join('');
  };

  const openSearch = () => {
    searchModal.hidden = false;
    searchInput.value = '';
    renderSearch('');
    searchInput.focus();
  };

  const closeSearch = () => {
    searchModal.hidden = true;
    searchToggle.focus();
  };

  searchToggle?.addEventListener('click', openSearch);
  closeSearchBtn?.addEventListener('click', closeSearch);
  searchBackdrop?.addEventListener('click', closeSearch);
  searchInput?.addEventListener('input', () => renderSearch(searchInput.value));

  searchResults.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pick-flavour]');
    if (!btn) return;
    const name = btn.dataset.pickFlavour;
    if (!tubState.flavours.includes(name)) toggleFlavourInTub(name);
    searchModal.hidden = true;
    document.getElementById('flavours')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!searchModal.hidden) closeSearch();
      if (!bagDrawer.hidden) closeBag();
    } else if (
      e.key === '/' &&
      document.activeElement?.tagName !== 'INPUT' &&
      document.activeElement?.tagName !== 'TEXTAREA'
    ) {
      e.preventDefault();
      openSearch();
    }
  });

  // Delivery Config & Form Validation
  const delSizeBtns = [...document.querySelectorAll('[data-del-size]')];
  const delSlotBtns = [...document.querySelectorAll('[data-del-slot]')];
  const deliverySummarySize = document.getElementById('deliverySummarySize');
  const deliverySummarySlot = document.getElementById('deliverySummarySlot');
  const deliveryForm = document.getElementById('deliveryForm');
  const deliveryConfirm = document.getElementById('deliveryConfirm');
  const confirmDetails = document.getElementById('confirmDetails');
  const confirmCode = document.getElementById('confirmCode');
  const formError = document.getElementById('formError');
  const resetOrderBtn = document.getElementById('resetOrderBtn');

  let delConfig = {
    size: '500g',
    price: 16,
    slot: '14:00–16:00',
  };

  const updateDeliverySummary = () => {
    deliverySummarySize.textContent = `${delConfig.size} cork box (€${delConfig.price})`;
    deliverySummarySlot.textContent = `${delConfig.slot} today`;
  };

  delSizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      delSizeBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      delConfig.size = btn.dataset.delSize;
      delConfig.price = Number(btn.dataset.delPrice);
      updateDeliverySummary();
    });
  });

  delSlotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      delSlotBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      delConfig.slot = btn.dataset.delSlot;
      updateDeliverySummary();
    });
  });

  // Draft persistence
  const formFields = ['customerName', 'customerEmail', 'customerDistrict', 'flavourNotes'].map((id) =>
    document.getElementById(id)
  );
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
    formFields.forEach((el) => {
      if (el && draft[el.id]) el.value = draft[el.id];
    });
  } catch {}

  formFields.forEach((el) => {
    el?.addEventListener('input', () => {
      const data = {};
      formFields.forEach((f) => {
        if (f) data[f.id] = f.value;
      });
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
      } catch {}
    });
  });

  deliveryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('customerName').value.trim();
    const email = document.getElementById('customerEmail').value.trim();
    const district = document.getElementById('customerDistrict').value;

    if (name.length < 2) {
      formError.textContent = 'Enter your name for the courier label.';
      formError.hidden = false;
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formError.textContent = 'Enter a valid email address for dispatch updates.';
      formError.hidden = false;
      return;
    }

    formError.hidden = true;
    deliveryForm.hidden = true;
    deliveryConfirm.hidden = false;
    confirmDetails.textContent = `${name}, your ${delConfig.size} insulated cork box (€${delConfig.price}) is queued for ${district} between ${delConfig.slot} today.`;
    confirmCode.textContent = `PG-${Math.floor(1000 + Math.random() * 9000)}`;
  });

  resetOrderBtn?.addEventListener('click', () => {
    deliveryConfirm.hidden = true;
    deliveryForm.hidden = false;
  });

  // Scroll Reveal Observer
  const revealEls = [...document.querySelectorAll('.reveal')];
  const revealInitial = () => {
    const cutoff = window.innerHeight * 0.94;
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < cutoff) el.classList.add('is-visible');
    });
  };
  requestAnimationFrame(revealInitial);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  renderTubBuilder();
  renderBag();
  updateDeliverySummary();
})();
