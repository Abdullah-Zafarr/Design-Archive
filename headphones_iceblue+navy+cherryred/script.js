(() => {
  const EQ_PRESETS = {
    flat: {
      title: 'Reference Flat',
      delta: '±0.4 dB tolerance',
      note: 'Neutral closed-back studio target measured at 94 dB SPL with zero artificial mid-bass bloom.',
      points: [0.2, 0.4, 0.3, 0.0, -0.2, 0.0, 0.3, 0.1, -0.3, 0.6, 1.0, 0.4, -0.4],
    },
    sub: {
      title: 'Sub-Bass Studio',
      delta: '+5.8 dB low shelf',
      note: 'Extends sub-60 Hz weight for electronic arrangement and kick-bass phase checks without clouding vocals.',
      points: [5.2, 5.8, 4.4, 2.2, 0.6, 0.0, 0.0, 0.2, 0.5, 0.8, 0.6, 0.2, -0.5],
    },
    vocal: {
      title: 'Vocal Air',
      delta: '+4.4 dB presence',
      note: 'Lifts 2.5 kHz to 10 kHz harmonic clarity for dialogue editing, acoustic stems, and vocal comping.',
      points: [-1.5, -1.0, -0.4, 0.2, 0.8, 1.8, 3.2, 4.4, 3.8, 2.6, 3.4, 2.4, 1.0],
    },
    night: {
      title: 'Late Night',
      delta: 'Equal-loudness contour',
      note: 'Compensates bass body at quiet monitoring levels while smoothing upper treble above 8 kHz.',
      points: [2.8, 3.2, 2.0, 0.5, -0.8, -1.2, -0.6, 0.4, 1.0, -0.8, -2.4, -4.2, -5.8],
    },
  };

  const EDITIONS = {
    'chrome-cherry': {
      sku: 'HLC-01 · CHROME / CHERRY',
      name: 'Studio One, Chrome / Cherry',
      shortName: 'Chrome / Cherry',
      price: 490,
      desc: 'Mirror-finished cast aluminum yoke paired with cherry red memory-foam ear cushions and dual 50 mm beryllium drivers.',
      cushion: 'Cherry lambskin over slow-rebound foam',
      selectValue: 'Chrome / Cherry ($490)',
    },
    'brushed-navy': {
      sku: 'HLC-02 · BRUSHED NAVY',
      name: 'Studio One, Brushed Navy',
      shortName: 'Brushed Navy',
      price: 490,
      desc: 'Anodized deep navy aluminum housing with matte acoustic mesh and low-sheen perforated studio ear pads.',
      cushion: 'Perforated navy protein leatherette',
      selectValue: 'Brushed Navy ($490)',
    },
    'ice-silver': {
      sku: 'HLC-03 · ICE SILVER',
      name: 'Studio One, Ice Silver',
      shortName: 'Ice Silver',
      price: 510,
      desc: 'Bead-blasted silver chassis with frost acoustic suede cushions and a serialized studio calibration card.',
      cushion: 'Frost acoustic suede over memory core',
      selectValue: 'Ice Silver ($510)',
    },
  };

  const FREQ_X = [52, 95, 138, 183, 232, 286, 336, 371, 424, 480, 534, 578, 616];
  const ZERO_Y = 121;
  const PX_PER_DB = 10;
  const BOTTOM_Y = 216;
  const STORAGE_BAG = 'halcyon_bag_v1';
  const STORAGE_DRAFT = 'halcyon_audition_draft_v1';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable in restricted browser contexts.
    }
  }

  function removeStorage(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Storage unavailable.
    }
  }

  // Header & Navigation
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navLinks = Array.from(document.querySelectorAll('.main-nav a'));

  function syncHeaderScroll() {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
  }

  syncHeaderScroll();
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });

  function setMobileMenu(open, restoreFocus = false) {
    mobileDrawer.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open && restoreFocus) {
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener('click', () => {
    setMobileMenu(mobileDrawer.hidden);
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      setMobileMenu(false);
    });
  });

  if ('IntersectionObserver' in window) {
    const sections = ['acoustics', 'engineering', 'support']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.nav === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }


})();
