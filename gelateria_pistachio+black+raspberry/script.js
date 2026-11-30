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


})();
