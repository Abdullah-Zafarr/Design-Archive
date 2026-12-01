const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const navDrawer = document.getElementById('nav-drawer');

// Header scroll condensation
window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
}, { passive: true });

// Navigation drawer
menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  navDrawer.hidden = isOpen;
});

navDrawer?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    navDrawer.hidden = true;
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navDrawer && !navDrawer.hidden) {
    menuToggle.setAttribute('aria-expanded', 'false');
    navDrawer.hidden = true;
    menuToggle.focus();
  }
});

// Interactive Collection Flavor & Pack Selector
const FLAVORS = {
  original: {
    eyebrow: 'Selected · Best Seller',
    title: 'Original Yuzu',
    notes: 'Cold-pressed aromatic yuzu juice from Kochi prefecture paired with lively sparkling spring water and zero sweeteners.',
    kcal: '15 kcal',
    optionValue: 'Original Yuzu',
  },
  bloodorange: {
    eyebrow: 'Selected · Seasonal',
    title: 'Blood Orange Yuzu',
    notes: 'Sun-ripened Sicilian blood orange layered under sharp mountain yuzu zest for a bright ruby sparkling finish.',
    kcal: '18 kcal',
    optionValue: 'Blood Orange Yuzu',
  },
  ginger: {
    eyebrow: 'Selected · Spiced',
    title: 'Ginger Yuzu',
    notes: 'Warm cold-pressed ginger root balanced by fragrant green yuzu rind and crisp mineral carbonation.',
    kcal: '15 kcal',
    optionValue: 'Ginger Yuzu',
  },
};

let activeFlavorKey = 'original';
let activePack = { name: '6-Pack', price: 18, cans: 6 };

const cfgEyebrow = document.getElementById('cfg-eyebrow');
const cfgTitle = document.getElementById('cfg-title');
const cfgNotes = document.getElementById('cfg-notes');
const cfgKcal = document.getElementById('cfg-kcal');
const cfgPercan = document.getElementById('cfg-percan');
const cfgSummary = document.getElementById('cfg-summary');

function syncConfigUI() {
  const f = FLAVORS[activeFlavorKey];
  cfgEyebrow.textContent = f.eyebrow;
  cfgTitle.textContent = f.title;
  cfgNotes.textContent = f.notes;
  cfgKcal.textContent = f.kcal;
  cfgPercan.textContent = `$${(activePack.price / activePack.cans).toFixed(2)}`;
  cfgSummary.textContent = `${f.title} · ${activePack.name} · $${activePack.price}`;
}

document.querySelectorAll('.flavor-cell').forEach((cell) => {
  cell.addEventListener('click', () => {
    activeFlavorKey = cell.dataset.flavor;
    document.querySelectorAll('.flavor-cell').forEach((c) => {
      const active = c === cell;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-selected', String(active));
    });
    syncConfigUI();
  });
});

document.querySelectorAll('.pack-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activePack = {
      name: btn.dataset.pack,
      price: Number(btn.dataset.price),
      cans: Number(btn.dataset.cans),
    };
    document.querySelectorAll('.pack-btn').forEach((b) => {
      const sel = b === btn;
      b.classList.toggle('is-selected', sel);
      b.setAttribute('aria-checked', String(sel));
    });
    syncConfigUI();
  });
});

syncConfigUI();