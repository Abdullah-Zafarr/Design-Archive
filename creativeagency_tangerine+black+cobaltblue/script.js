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

})();
