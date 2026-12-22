/* Make Your Brand — Client-side Interactions */

(function () {
  'use strict';

  const CASE_STUDIES = [
    {
      id: 'kestrel-audio',
      client: 'Kestrel Audio',
      sector: 'Studio monitor hardware',
      category: 'Identity',
      year: '2025',
      deliverable: 'Logo system, anodized chassis stencils, launch manual',
      outcome: '+38% dealer inquiries',
      plateBg: '#EAE6DF',
      palette: ['#161614', '#EAE6DF', '#FF5A00'],
      summary: 'Kestrel built reference monitors that looked identical to every matte-black box on the rack. We introduced an acoustic aperture mark, high-contrast stencil typography, and a single signal-orange power indicator across packaging and firmware.',
      stats: [
        { label: 'Dealer inquiries (90d)', value: '+38%' },
        { label: 'Packaging SKUs unified', value: '14' }
      ],
      deliverables: [
        'Primary wordmark & aperture mark',
        'Hardware silk-screen stencils',
        'Box & foam print templates',
        'Web & datasheet token sheet'
      ],
      svg: `<svg viewBox="0 0 180 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="28" y="14" width="124" height="72" rx="8" stroke="#161614" stroke-width="3"/>
        <circle cx="72" cy="50" r="24" stroke="#161614" stroke-width="3"/>
        <circle cx="72" cy="50" r="9" fill="#FF5A00"/>
        <line x1="112" y1="36" x2="136" y2="36" stroke="#161614" stroke-width="3" stroke-linecap="round"/>
        <line x1="112" y1="50" x2="136" y2="50" stroke="#161614" stroke-width="3" stroke-linecap="round"/>
        <line x1="112" y1="64" x2="128" y2="64" stroke="#FF5A00" stroke-width="3" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'ochre-salt',
      client: 'Ochre & Salt',
      sector: 'Small-batch sea salt & spices',
      category: 'Packaging',
      year: '2025',
      deliverable: 'Tin architecture, label hierarchy, retail display grid',
      outcome: '2.4x shelf velocity',
      plateBg: '#FF5A00',
      palette: ['#161614', '#F4F2EE', '#FF5A00'],
      summary: 'A grocery shelf crowded with pastel jars hid Ochre & Salt. We shifted the entire range to stackable charcoal tins, color-coded mono origin strips, and oversized numeric grind indices legible from down the aisle.',
      stats: [
        { label: 'Retail shelf velocity', value: '2.4x' },
        { label: 'Stockist doors added', value: '42' }
      ],
      deliverables: [
        'Structural tin & refill pouch specs',
        '18-SKU label system',
        'Origin stamp iconography',
        'Wholesale trade kit'
      ],
      svg: `<svg viewBox="0 0 180 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="44" y="16" width="38" height="68" rx="4" fill="#161614"/>
        <rect x="44" y="34" width="38" height="16" fill="#F4F2EE"/>
        <rect x="98" y="28" width="38" height="56" rx="4" stroke="#161614" stroke-width="3" fill="#F4F2EE"/>
        <rect x="98" y="48" width="38" height="14" fill="#161614"/>
        <circle cx="117" cy="20" r="4" fill="#161614"/>
      </svg>`
    },
    {
      id: 'fieldnote-os',
      client: 'Fieldnote OS',
      sector: 'Civil engineering inspection software',
      category: 'Digital',
      year: '2026',
      deliverable: 'Brand tokens, outdoor-legible UI palette, report templates',
      outcome: '9.4:1 field contrast',
      plateBg: '#22211E',
      palette: ['#161614', '#F4F2EE', '#FF5A00'],
      summary: 'Site engineers use Fieldnote on tablets in direct glare. We replaced low-contrast grey dashboards with an ink-and-paper token architecture, sharp index marks, and automated PDF compliance covers.',
      stats: [
        { label: 'Outdoor screen contrast', value: '9.4:1' },
        { label: 'Onboarding time saved', value: '-31%' }
      ],
      deliverables: [
        'Light & high-glare CSS token sets',
        'Vector contour brand symbol',
        'Inspection PDF cover grid',
        'Marketing site art direction'
      ],
      svg: `<svg viewBox="0 0 180 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M26 76L62 28L96 62L124 38L154 76" stroke="#F4F2EE" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="62" cy="28" r="5" fill="#FF5A00"/>
        <circle cx="124" cy="38" r="5" fill="#F4F2EE"/>
        <line x1="22" y1="76" x2="158" y2="76" stroke="#F4F2EE" stroke-width="2" stroke-opacity="0.45"/>
      </svg>`
    },
    {
      id: 'bramwell-press',
      client: 'Bramwell Press',
      sector: 'Architectural monograph publisher',
      category: 'Identity',
      year: '2024',
      deliverable: 'Colophon mark, spine grid, exhibition catalog template',
      outcome: '3 sold-out print runs',
      plateBg: '#F4F2EE',
      palette: ['#161614', '#F4F2EE', '#B83E00'],
      summary: 'Bramwell needed a spine system that linked disparate monographs into one recognizable shelf presence. We built a modular proportional rule set, a compact geometric colophon, and uncoated stock specifications.',
      stats: [
        { label: 'First-year sellouts', value: '3 runs' },
        { label: 'Layout prep time', value: '-40%' }
      ],
      deliverables: [
        'Geometric publisher colophon',
        'Spine & cover grid system',
        'Paper & ink press specifications',
        'Digital reading room guidelines'
      ],
      svg: `<svg viewBox="0 0 180 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="42" y="16" width="18" height="68" fill="#161614"/>
        <rect x="64" y="16" width="18" height="68" fill="#FF5A00"/>
        <rect x="86" y="16" width="18" height="68" stroke="#161614" stroke-width="3"/>
        <rect x="108" y="16" width="30" height="68" stroke="#161614" stroke-width="3"/>
        <line x1="114" y1="30" x2="132" y2="30" stroke="#161614" stroke-width="2.5"/>
        <line x1="114" y1="40" x2="128" y2="40" stroke="#161614" stroke-width="2.5"/>
      </svg>`
    },
    {
      id: 'tallow-botanicals',
      client: 'Tallow Botanicals',
      sector: 'Refillable apothecary skincare',
      category: 'Packaging',
      year: '2025',
      deliverable: 'Bottle silhouette graphics, refill cartons, ingredient index',
      outcome: '62% refill reorder rate',
      plateBg: '#1E1D1A',
      palette: ['#161614', '#EAE6DF', '#FF5A00'],
      summary: 'Refill packaging often looks secondary beside the original bottle. We gave Tallow pouches bold typographic parity with the glass vessels, pairing raw ivory stock with clear dosage markers.',
      stats: [
        { label: 'Refill reorder rate', value: '62%' },
        { label: 'Ink colors per carton', value: '2 inks' }
      ],
      deliverables: [
        'Vessel & refill graphics system',
        'Two-color flexo carton files',
        'Dosage & ritual pictograms',
        'Direct-to-consumer mailer box'
      ],
      svg: `<svg viewBox="0 0 180 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="68" y="14" width="44" height="12" rx="2" fill="#F4F2EE"/>
        <rect x="60" y="26" width="60" height="58" rx="14" stroke="#F4F2EE" stroke-width="3"/>
        <line x1="60" y1="54" x2="120" y2="54" stroke="#F4F2EE" stroke-width="2"/>
        <circle cx="90" cy="68" r="6" fill="#FF5A00"/>
      </svg>`
    },
    {
      id: 'harborline-transit',
      client: 'Harborline Transit',
      sector: 'Regional ferry & dock ticketing',
      category: 'Digital',
      year: '2026',
      deliverable: 'Wayfinding chevrons, kiosk UI kit, mobile boarding pass',
      outcome: '-22% dock queue time',
      plateBg: '#D9D3C8',
      palette: ['#161614', '#D9D3C8', '#B83E00'],
      summary: 'Commuters missed departures because route codes blended into generic harbor maps. We designed directional berth icons, high-visibility timetable cards, and a consistent orange alert tier for schedule changes.',
      stats: [
        { label: 'Dock queue time', value: '-22%' },
        { label: 'Terminals rolled out', value: '9' }
      ],
      deliverables: [
        'Berth & vessel icon library',
        'Kiosk touch-target spec',
        'Mobile ticket wallet design',
        'Pier signage grid'
      ],
      svg: `<svg viewBox="0 0 180 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M36 50H136" stroke="#161614" stroke-width="3" stroke-linecap="round"/>
        <path d="M110 26L138 50L110 74" stroke="#FF5A00" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="44" cy="50" r="8" fill="#161614"/>
        <path d="M68 32L86 50L68 68" stroke="#161614" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    }
  ];

  const ARCHETYPES = {
    challenger: {
      label: 'Challenger',
      code: 'SPEC / CH-01',
      tagline: 'Direct visual tension that breaks category sameness.',
      markSvg: (accent, ink) => `<svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="48" height="48" rx="10" stroke="${ink}" stroke-width="3"/>
        <path d="M16 40L40 16M40 16H24M40 16V32" stroke="${accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    },
    minimalist: {
      label: 'Minimalist',
      code: 'SPEC / MN-02',
      tagline: 'Quiet structural balance built around negative space.',
      markSvg: (accent, ink) => `<svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="28" cy="28" r="22" stroke="${ink}" stroke-width="3"/>
        <circle cx="28" cy="28" r="8" fill="${accent}"/>
      </svg>`
    },
    heritage: {
      label: 'Heritage',
      code: 'SPEC / HR-03',
      tagline: 'Enduring grid proportions grounded in print authority.',
      markSvg: (accent, ink) => `<svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="8" width="40" height="40" stroke="${ink}" stroke-width="3"/>
        <line x1="28" y1="8" x2="28" y2="48" stroke="${ink}" stroke-width="3"/>
        <rect x="14" y="20" width="8" height="16" fill="${accent}"/>
      </svg>`
    }
  };

  /* Header condensation & mobile menu */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      menuToggle.setAttribute('aria-label', expanded ? 'Open navigation menu' : 'Close navigation menu');
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        mobileNav.hidden = true;
      });
    });
  }

  /* Reveal choreography */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');

  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  /* Work grid & filter tabs */
  const workGrid = document.getElementById('work-grid');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  let activeFilter = 'All';
  let lastTrigger = null;

  function renderWorkGrid(category) {
    if (!workGrid) return;
    const filtered = category === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === category);

    workGrid.innerHTML = filtered.map((item) => `
      <article class="work-card">
        <div class="work-plate" style="background-color:${item.plateBg}" aria-hidden="true">
          ${item.svg}
        </div>
        <div class="work-body">
          <div class="work-meta-top">
            <span>${item.category}</span>
            <span>${item.year}</span>
          </div>
          <h3 class="work-client">${item.client}</h3>
          <p class="work-deliverable">${item.deliverable}</p>
          <div class="work-foot">
            <span class="work-outcome">${item.outcome}</span>
            <button class="inspect-btn" type="button" data-case-id="${item.id}" aria-label="Inspect ${item.client} case study">
              <span>Inspect</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      </article>
    `).join('');

    workGrid.querySelectorAll('.inspect-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = CASE_STUDIES.find((c) => c.id === btn.dataset.caseId);
        if (found) openModal(found, btn);
      });
    });
  }

  filterTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      activeFilter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderWorkGrid(activeFilter);
    });

    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = filterTabs[(idx + dir + filterTabs.length) % filterTabs.length];
        next.focus();
        next.click();
      }
    });
  });

  renderWorkGrid('All');

  /* Modal */
  const modal = document.getElementById('case-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCta = document.getElementById('modal-cta');

  function openModal(item, trigger) {
    if (!modal) return;
    lastTrigger = trigger;
    document.getElementById('modal-category').textContent = item.category;
    document.getElementById('modal-year').textContent = item.year;
    document.getElementById('modal-title').textContent = item.client;
    document.getElementById('modal-sector').textContent = item.sector;
    document.getElementById('modal-summary').textContent = item.summary;

    const plate = document.getElementById('modal-plate');
    plate.style.backgroundColor = item.plateBg;
    plate.innerHTML = item.svg;

    const statsEl = document.getElementById('modal-stats');
    statsEl.innerHTML = item.stats.map((s) => `
      <div class="modal-stat">
        <dt>${s.label}</dt>
        <dd>${s.value}</dd>
      </div>
    `).join('');

    const delivEl = document.getElementById('modal-deliverables-list');
    delivEl.innerHTML = item.deliverables.map((d) => `<li>${d}</li>`).join('');

    const palEl = document.getElementById('modal-palette');
    palEl.innerHTML = item.palette.map((hex) => `
      <span class="modal-swatch" style="background-color:${hex}" title="${hex}"></span>
    `).join('');

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCta) modalCta.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  /* Live Identity Standout Lab — WCAG 2.1 contrast math */
  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function relativeLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const toLinear = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  }

  function contrastRatio(hexA, hexB) {
    const lumA = relativeLuminance(hexA);
    const lumB = relativeLuminance(hexB);
    const lighter = Math.max(lumA, lumB);
    const darker = Math.min(lumA, lumB);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function gradeContrast(ratio) {
    if (ratio >= 7) return 'AAA Pass';
    if (ratio >= 4.5) return 'AA Normal';
    if (ratio >= 3) return 'AA Large';
    return 'Display Only';
  }

  const labState = {
    wordmark: 'KESTREL',
    archetype: 'challenger',
    accent: '#FF5A00',
    accentName: 'Signal Orange',
    tracking: -0.04,
    weight: '800',
    ground: 'charcoal'
  };

  const wordmarkInput = document.getElementById('lab-wordmark-input');
  const trackingRange = document.getElementById('tracking-range');
  const trackingValue = document.getElementById('tracking-value');
  const swatchReadout = document.getElementById('swatch-readout');
  const specimenCard = document.getElementById('specimen-card');
  const specimenCode = document.getElementById('specimen-code');
  const specimenArchetype = document.getElementById('specimen-archetype');
  const specimenMark = document.getElementById('specimen-mark');
  const specimenWordmark = document.getElementById('specimen-wordmark');
  const specimenTagline = document.getElementById('specimen-tagline');
  const copyTokensBtn = document.getElementById('copy-tokens-btn');
  const copyTokensLabel = document.getElementById('copy-tokens-label');

  function updateSpecimen() {
    if (!specimenCard) return;
    const arch = ARCHETYPES[labState.archetype];
    const groundHex = labState.ground === 'ivory' ? '#F4F2EE' : '#161614';
    const inkHex = labState.ground === 'ivory' ? '#161614' : '#F4F2EE';
    const mutedHex = labState.ground === 'ivory' ? 'rgba(22, 22, 20, 0.72)' : 'rgba(244, 242, 238, 0.74)';
    const lineHex = labState.ground === 'ivory' ? 'rgba(22, 22, 20, 0.18)' : 'rgba(244, 242, 238, 0.2)';

    const btnWhiteRatio = contrastRatio(labState.accent, '#FFFFFF');
    const btnDarkRatio = contrastRatio(labState.accent, '#161614');
    const bestBtnInk = btnWhiteRatio >= btnDarkRatio ? '#FFFFFF' : '#161614';
    const bestBtnRatio = Math.max(btnWhiteRatio, btnDarkRatio);

    specimenCard.style.setProperty('--spec-bg', groundHex);
    specimenCard.style.setProperty('--spec-ink', inkHex);
    specimenCard.style.setProperty('--spec-muted', mutedHex);
    specimenCard.style.setProperty('--spec-line', lineHex);
    specimenCard.style.setProperty('--spec-accent', labState.accent);
    specimenCard.style.setProperty('--spec-btn-bg', labState.accent);
    specimenCard.style.setProperty('--spec-btn-ink', bestBtnInk);

    specimenCode.textContent = arch.code;
    specimenArchetype.textContent = arch.label;
    specimenMark.innerHTML = arch.markSvg(labState.accent, inkHex);
    specimenWordmark.textContent = labState.wordmark.trim() || 'BRAND';
    specimenWordmark.style.letterSpacing = `${labState.tracking.toFixed(2)}em`;
    specimenWordmark.style.fontWeight = labState.weight;
    specimenTagline.textContent = arch.tagline;

    trackingValue.textContent = `${labState.tracking >= 0 ? '+' : ''}${labState.tracking.toFixed(2)}em`;
    swatchReadout.textContent = `${labState.accentName} — ${labState.accent}`;

    const accentGround = contrastRatio(labState.accent, groundHex);
    const inkGround = contrastRatio(inkHex, groundHex);

    document.getElementById('contrast-accent-ground').textContent = `${accentGround.toFixed(2)}:1`;
    document.getElementById('badge-accent-ground').textContent = gradeContrast(accentGround);

    document.getElementById('contrast-ink-ground').textContent = `${inkGround.toFixed(2)}:1`;
    document.getElementById('badge-ink-ground').textContent = gradeContrast(inkGround);

    document.getElementById('contrast-btn-pair').textContent = `${bestBtnRatio.toFixed(2)}:1`;
    document.getElementById('badge-btn-pair').textContent = `${bestBtnInk === '#FFFFFF' ? 'White' : 'Ink'} · ${gradeContrast(bestBtnRatio)}`;

    document.getElementById('chip-ground').style.backgroundColor = groundHex;
    document.getElementById('chip-ink').style.backgroundColor = inkHex;
    document.getElementById('chip-accent').style.backgroundColor = labState.accent;
  }

  function wireRadioGroup(containerId, selector, onSelect) {
    const group = document.getElementById(containerId);
    if (!group) return;
    const buttons = Array.from(group.querySelectorAll(selector));
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', String(active));
        });
        onSelect(btn);
        updateSpecimen();
      });
    });
  }

  if (wordmarkInput) {
    wordmarkInput.addEventListener('input', () => {
      labState.wordmark = wordmarkInput.value;
      updateSpecimen();
    });
  }

  if (trackingRange) {
    trackingRange.addEventListener('input', () => {
      labState.tracking = parseFloat(trackingRange.value);
      updateSpecimen();
    });
  }

  wireRadioGroup('archetype-group', '.seg-btn', (btn) => {
    labState.archetype = btn.dataset.archetype;
  });

  wireRadioGroup('swatch-group', '.swatch-btn', (btn) => {
    labState.accent = btn.dataset.hex;
    labState.accentName = btn.dataset.name;
  });

  wireRadioGroup('weight-group', '.seg-btn', (btn) => {
    labState.weight = btn.dataset.weight;
  });

  wireRadioGroup('ground-group', '.seg-btn', (btn) => {
    labState.ground = btn.dataset.ground;
  });

  if (copyTokensBtn) {
    copyTokensBtn.addEventListener('click', async () => {
      const groundHex = labState.ground === 'ivory' ? '#F4F2EE' : '#161614';
      const inkHex = labState.ground === 'ivory' ? '#161614' : '#F4F2EE';
      const cssSnippet = `:root {\n  --brand-ground: ${groundHex};\n  --brand-ink: ${inkHex};\n  --brand-accent: ${labState.accent};\n  --brand-tracking: ${labState.tracking.toFixed(2)}em;\n  --brand-weight: ${labState.weight};\n}`;
      try {
        await navigator.clipboard.writeText(cssSnippet);
        copyTokensLabel.textContent = 'Copied tokens';
      } catch {
        copyTokensLabel.textContent = 'Tokens ready';
      }
      setTimeout(() => {
        copyTokensLabel.textContent = 'Copy CSS tokens';
      }, 1800);
    });
  }

  updateSpecimen();

  /* Validated studio inquiry form */
  const form = document.getElementById('inquiry-form');
  const confirmation = document.getElementById('form-confirmation');
  const confirmRef = document.getElementById('confirm-ref');
  const confirmSummary = document.getElementById('confirm-summary');
  const resetBtn = document.getElementById('reset-form-btn');

  function setError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (!input || !err) return;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', errorId);
      err.textContent = message;
    } else {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      err.textContent = '';
    }
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = document.getElementById('input-name').value.trim();
      const emailVal = document.getElementById('input-email').value.trim();
      const scopeVal = document.getElementById('input-scope').value.trim();
      const briefVal = document.getElementById('input-brief').value.trim();

      let valid = true;
      if (nameVal.length < 2) {
        setError('input-name', 'error-name', 'Enter your name (at least 2 characters).');
        valid = false;
      } else {
        setError('input-name', 'error-name', '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setError('input-email', 'error-email', 'Enter a valid work email address.');
        valid = false;
      } else {
        setError('input-email', 'error-email', '');
      }

      if (!scopeVal) {
        setError('input-scope', 'error-scope', 'Select a project scope.');
        valid = false;
      } else {
        setError('input-scope', 'error-scope', '');
      }

      if (briefVal.length < 20) {
        setError('input-brief', 'error-brief', 'Share at least 20 characters about the project.');
        valid = false;
      } else {
        setError('input-brief', 'error-brief', '');
      }

      if (!valid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const refNum = Math.floor(1000 + Math.random() * 9000);
      confirmRef.textContent = `MYB-${refNum}`;
      confirmSummary.textContent = `${nameVal} requested ${scopeVal} (${emailVal}). Brief recorded in preview state.`;
      form.hidden = true;
      confirmation.hidden = false;
      resetBtn.focus();
    });
  }

  if (resetBtn && form && confirmation) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      ['name', 'email', 'scope', 'brief'].forEach((k) => setError(`input-${k}`, `error-${k}`, ''));
      confirmation.hidden = true;
      form.hidden = false;
      document.getElementById('input-name').focus();
    });
  }
})();
