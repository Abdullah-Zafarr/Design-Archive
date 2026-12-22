(() => {
  'use strict';

  const STORAGE_KEY = 'motionflow_shortlist_v1';

  const HERO_STUDIES = [
    {
      index: '01 / 03',
      lines: ['A STUDY IN', 'FORM, SPEED', 'AND BALANCE.'],
      meta: 'MF-01 · 180° Möbius',
      progress: '33.333%',
      transform: 'scale(1) translate3d(0, 0, 0)',
      filter: 'saturate(1) contrast(1)',
    },
    {
      index: '02 / 03',
      lines: ['COUNTER-WEIGHTED', 'TORSION UNDER', 'QUIET AIRFLOW.'],
      meta: 'MF-02 · Twin Helix',
      progress: '66.666%',
      transform: 'scale(1.04) translate3d(-1.4%, 1%, 0)',
      filter: 'saturate(1.06) contrast(1.04)',
    },
    {
      index: '03 / 03',
      lines: ['CONTINUOUS EDGE', 'REFLECTION AT', 'LOW VELOCITY.'],
      meta: 'MF-05 · Folded Ribbon',
      progress: '100%',
      transform: 'scale(1.06) translate3d(-2.2%, -0.8%, 0)',
      filter: 'saturate(0.95) contrast(1.08)',
    },
  ];

  const SCULPTURES = [
    {
      id: 'MF-01',
      title: 'Möbius Arc IV',
      material: 'Anodized Steel',
      dimensions: '148 × 92 × 64 cm',
      weightKg: 14.2,
      rpm: '1.8 rpm',
      finishName: 'Emerald & Crimson',
      finishHex: '#0b5c46',
      accentHex: '#c71016',
      description: 'Single-loop brushed steel ribbon with lacquered crimson underside tuned to interior draft currents.',
      note: 'Suspended by a 1.6 mm aircraft cable rated to 180 kg. Ceramic pivot requires no annual lubrication.',
      diagram: 'mobius',
    },
    {
      id: 'MF-02',
      title: 'Helix Pair 02',
      material: 'Anodized Steel',
      dimensions: '210 × 68 × 68 cm',
      weightKg: 19.6,
      rpm: '1.2 rpm',
      finishName: 'Deep Pine Satin',
      finishHex: '#0d382f',
      accentHex: '#07221b',
      description: 'Counter-balanced vertical bands turning slowly in opposite directions around a shared plumb axis.',
      note: 'Milled from 4 mm marine-grade stainless sheet with hidden titanium stop pins for atrium HVAC safety.',
      diagram: 'helix',
    },
    {
      id: 'MF-03',
      title: 'Prism Pendulum',
      material: 'Lacquer Glass',
      dimensions: '132 × 54 × 48 cm',
      weightKg: 11.4,
      rpm: '2.4 rpm',
      finishName: 'Oxide Red Glass',
      finishHex: '#c71016',
      accentHex: '#07221b',
      description: 'Kiln-slumped borosilicate arc counterweighted by a blackened bronze sphere on an asymmetric beam.',
      note: 'Low-iron optical glass tinted in batch and kiln-annealed for 42 hours to prevent internal shear stress.',
      diagram: 'pendulum',
    },
    {
      id: 'MF-04',
      title: 'Meridian Loop',
      material: 'Lacquer Glass',
      dimensions: '164 × 112 × 36 cm',
      weightKg: 16.8,
      rpm: '0.9 rpm',
      finishName: 'Mint Frost',
      finishHex: '#9ac7b8',
      accentHex: '#0b5c46',
      description: 'Two translucent elliptical blades intersecting at 38 degrees for diffused daylight projection.',
      note: 'Etched matte exterior diffuses harsh skylight glare while polished inner edges track ambient angle.',
      diagram: 'meridian',
    },
    {
      id: 'MF-05',
      title: 'Vector Ribbon 09',
      material: 'Carbon Ribbon',
      dimensions: '240 × 126 × 78 cm',
      weightKg: 6.4,
      rpm: '3.1 rpm',
      finishName: 'Carbon / Vermilion',
      finishHex: '#152822',
      accentHex: '#f21d24',
      description: 'Autoclave-cured prepreg carbon band spanning over two meters while remaining light enough for thermal drift.',
      note: 'Built for plaster ceilings with limited point-load capacity. Matte exterior masks fiber weave at distance.',
      diagram: 'vector',
    },
    {
      id: 'MF-06',
      title: 'Cantilever Crest',
      material: 'Carbon Ribbon',
      dimensions: '188 × 74 × 52 cm',
      weightKg: 5.8,
      rpm: '2.6 rpm',
      finishName: 'Raw Graphite',
      finishHex: '#243a33',
      accentHex: '#c71016',
      description: 'Three stepped carbon blades cascading on offset brass fulcrums with harmonic phase separation.',
      note: 'Delivered flat-crated with laser-indexed balancing tabs for same-day gallery installation.',
      diagram: 'cantilever',
    },
  ];

  const JOURNAL_ENTRIES = [
    {
      date: '2026-11-18',
      title: 'Sub-gram static balancing for HVAC atriums',
      summary: 'How we weight trailing ribbon tips with tungsten pellets to prevent oscillation near linear ceiling diffusers.',
      tag: 'Engineering',
    },
    {
      date: '2026-10-04',
      title: 'Two-coat lacquer curing on curved anodized steel',
      summary: 'Notes from kiln testing crimson pigment adhesion along tight 48 mm interior bend radii.',
      tag: 'Finishes',
    },
    {
      date: '2026-08-22',
      title: 'Single-point rigging limits in heritage plaster rooms',
      summary: 'Replacing heavy steel hoops with 6 kg autoclave carbon ribbons under 80 N ceiling load caps.',
      tag: 'Rigging',
    },
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentStudyIdx = 0;
  let activeFilter = 'All';
  let shortlist = loadShortlist();
  let lastTriggerEl = null;

  function loadShortlist() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((id) => SCULPTURES.some((item) => item.id === id))
        : [];
    } catch {
      return [];
    }
  }

  function saveShortlist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(shortlist));
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }

  function getDiagramMarkup(type, mainHex, accentHex) {
    const strokeDark = '#07221b';
    switch (type) {
      case 'mobius':
        return `
          <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
            <line x1="140" y1="6" x2="140" y2="44" stroke="${strokeDark}" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
            <path d="M52 132 C34 86, 108 32, 184 52 C238 66, 246 122, 198 148 C154 172, 104 128, 128 84 C146 50, 196 54, 212 88" stroke="${mainHex}" stroke-width="18" stroke-linecap="round" opacity="0.92"/>
            <path d="M52 132 C84 166, 178 168, 224 106" stroke="${accentHex}" stroke-width="9" stroke-linecap="round"/>
            <path d="M52 132 C34 86, 108 32, 184 52" stroke="#e9f7f2" stroke-width="1.5" opacity="0.72"/>
            <circle cx="140" cy="44" r="3" fill="${strokeDark}"/>
          </svg>
        `;
      case 'helix':
        return `
          <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
            <line x1="140" y1="8" x2="140" y2="188" stroke="${strokeDark}" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
            <path d="M104 34 C194 52, 194 94, 104 114 C194 134, 194 166, 114 180" stroke="${mainHex}" stroke-width="11" stroke-linecap="round"/>
            <path d="M176 34 C86 52, 86 94, 176 114 C86 134, 86 166, 166 180" stroke="${accentHex}" stroke-width="5" stroke-linecap="round" opacity="0.88"/>
            <circle cx="140" cy="24" r="4" fill="${strokeDark}"/>
          </svg>
        `;
      case 'pendulum':
        return `
          <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
            <line x1="140" y1="8" x2="140" y2="66" stroke="${strokeDark}" stroke-width="1.2"/>
            <line x1="72" y1="90" x2="210" y2="54" stroke="${strokeDark}" stroke-width="2" stroke-linecap="round"/>
            <path d="M180 62 A 54 54 0 0 1 112 162" stroke="${mainHex}" stroke-width="14" stroke-linecap="round" opacity="0.9"/>
            <path d="M180 62 A 54 54 0 0 1 144 150" stroke="#e9f7f2" stroke-width="1.4" opacity="0.65"/>
            <circle cx="72" cy="90" r="15" fill="${accentHex}"/>
            <circle cx="140" cy="72" r="4" fill="${strokeDark}"/>
          </svg>
        `;
      case 'meridian':
        return `
          <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
            <line x1="140" y1="8" x2="140" y2="30" stroke="${strokeDark}" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
            <ellipse cx="140" cy="108" rx="84" ry="42" transform="rotate(-18 140 108)" stroke="${mainHex}" stroke-width="14" opacity="0.88"/>
            <ellipse cx="140" cy="108" rx="68" ry="26" transform="rotate(28 140 108)" stroke="${accentHex}" stroke-width="4"/>
            <circle cx="140" cy="30" r="3" fill="${strokeDark}"/>
          </svg>
        `;
      case 'vector':
        return `
          <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
            <line x1="140" y1="6" x2="140" y2="38" stroke="${strokeDark}" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
            <path d="M36 144 C78 62, 168 38, 240 62 C210 120, 146 154, 72 158 C126 112, 178 96, 224 128" stroke="${mainHex}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M168 58 L240 62 L212 110" stroke="${accentHex}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="140" cy="38" r="3" fill="${strokeDark}"/>
          </svg>
        `;
      default:
        return `
          <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
            <line x1="140" y1="8" x2="140" y2="52" stroke="${strokeDark}" stroke-width="1.2"/>
            <line x1="68" y1="68" x2="212" y2="44" stroke="${strokeDark}" stroke-width="1.8"/>
            <line x1="94" y1="112" x2="226" y2="100" stroke="${strokeDark}" stroke-width="1.5"/>
            <line x1="196" y1="47" x2="196" y2="103" stroke="${strokeDark}" stroke-width="1"/>
            <path d="M40 68 C58 58, 80 58, 96 68 L68 78 Z" fill="${accentHex}"/>
            <path d="M62 112 C90 98, 114 98, 134 112 L94 122 Z" fill="${mainHex}"/>
            <path d="M198 100 C216 86, 242 86, 256 104 L222 112 Z" fill="${mainHex}"/>
            <line x1="126" y1="109" x2="126" y2="156" stroke="${strokeDark}" stroke-width="1"/>
            <path d="M98 158 C126 144, 154 144, 174 162 L126 168 Z" fill="${accentHex}"/>
          </svg>
        `;
    }
  }

  /* Header scroll condensation */
  const siteHeader = document.getElementById('site-header');
  function updateHeader() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 28);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* Active nav highlight */
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sectionIds = ['home', 'collection', 'journal', 'about'];
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.nav === id);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
  );
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) navObserver.observe(el);
  });

  /* Hero study cycling */
  const heroStudyBtn = document.getElementById('hero-study-next');
  const heroProgressNum = document.getElementById('hero-progress-num');
  const heroProgressFill = document.getElementById('hero-progress-fill');
  const heroStudyLines = document.getElementById('hero-study-lines');
  const heroStudyMeta = document.getElementById('hero-study-meta');
  const heroRibbon = document.getElementById('hero-ribbon');

  function renderHeroStudy(idx) {
    const study = HERO_STUDIES[idx];
    heroProgressNum.textContent = study.index;
    heroProgressFill.style.width = study.progress;
    heroStudyLines.innerHTML = study.lines.map((line) => `<span>${line}</span>`).join('');
    heroStudyMeta.textContent = study.meta;
    heroStudyBtn.setAttribute('aria-label', `Cycle featured kinetic study, currently ${idx + 1} of ${HERO_STUDIES.length}`);
    if (!prefersReducedMotion && heroRibbon) {
      heroRibbon.style.transform = study.transform;
      heroRibbon.style.filter = study.filter;
    }
  }

  heroStudyBtn.addEventListener('click', () => {
    currentStudyIdx = (currentStudyIdx + 1) % HERO_STUDIES.length;
    renderHeroStudy(currentStudyIdx);
  });

  /* Collection rendering & tablist filtering */
  const collectionGrid = document.getElementById('collection-grid');
  const catalogSummary = document.getElementById('catalog-summary');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));

  function renderCollection() {
    const items = activeFilter === 'All'
      ? SCULPTURES
      : SCULPTURES.filter((item) => item.material === activeFilter);

    catalogSummary.textContent = `Showing ${items.length} of ${SCULPTURES.length} works`;

    collectionGrid.innerHTML = items.map((work) => {
      const saved = shortlist.includes(work.id);
      return `
        <article class="work-card">
          <div class="work-card-top">
            <span class="work-id mono">${work.id}</span>
            <span class="work-material">${work.material}</span>
          </div>
          <div class="work-plate">
            ${getDiagramMarkup(work.diagram, work.finishHex, work.accentHex)}
          </div>
          <h3 class="work-title">${work.title}</h3>
          <p class="work-desc">${work.description}</p>
          <dl class="work-specs">
            <div>
              <dt>Dimensions</dt>
              <dd class="mono">${work.dimensions}</dd>
            </div>
            <div>
              <dt>Weight</dt>
              <dd class="mono">${work.weightKg.toFixed(1)} kg</dd>
            </div>
            <div>
              <dt>Rotation speed</dt>
              <dd class="mono">${work.rpm}</dd>
            </div>
            <div>
              <dt>Finish</dt>
              <dd class="finish-cell">
                <span class="finish-swatch" style="background:${work.finishHex}" aria-hidden="true"></span>
                <span>${work.finishName}</span>
              </dd>
            </div>
          </dl>
          <div class="work-actions">
            <button
              type="button"
              class="btn-shortlist btn-interactive${saved ? ' is-saved' : ''}"
              data-shortlist="${work.id}"
              aria-pressed="${saved ? 'true' : 'false'}"
            >
              ${saved ? 'Shortlisted' : 'Shortlist Work'}
            </button>
            <button
              type="button"
              class="btn-inspect btn-interactive"
              data-inspect="${work.id}"
            >
              Inspect
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function setFilter(value) {
    activeFilter = value;
    filterTabs.forEach((tab) => {
      const selected = tab.dataset.filter === value;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
    renderCollection();
  }

  filterTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => setFilter(tab.dataset.filter));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const nextTab = filterTabs[(index + dir + filterTabs.length) % filterTabs.length];
        nextTab.focus();
        setFilter(nextTab.dataset.filter);
      }
    });
  });

  collectionGrid.addEventListener('click', (e) => {
    const shortlistBtn = e.target.closest('[data-shortlist]');
    if (shortlistBtn) {
      toggleShortlist(shortlistBtn.dataset.shortlist);
      return;
    }
    const inspectBtn = e.target.closest('[data-inspect]');
    if (inspectBtn) {
      openDetailModal(inspectBtn.dataset.inspect, inspectBtn);
    }
  });

  /* Journal Ledger */
  const journalLedger = document.getElementById('journal-ledger');
  journalLedger.innerHTML = JOURNAL_ENTRIES.map((entry) => `
    <article class="journal-row">
      <time class="journal-date mono" datetime="${entry.date}">${entry.date}</time>
      <h4 class="journal-row-title">${entry.title}</h4>
      <p class="journal-row-summary">${entry.summary}</p>
      <span class="journal-tag mono">${entry.tag}</span>
    </article>
  `).join('');

  /* Shortlist / Dossier state */
  const dossierToggle = document.getElementById('dossier-toggle');
  const dossierCountBadge = document.getElementById('dossier-count');
  const drawerDossierCount = document.getElementById('drawer-dossier-count');
  const dossierBody = document.getElementById('dossier-body');
  const dossierTotalItems = document.getElementById('dossier-total-items');
  const dossierTotalMass = document.getElementById('dossier-total-mass');
  const commissionShortlistStatus = document.getElementById('commission-shortlist-status');

  function toggleShortlist(id) {
    if (shortlist.includes(id)) {
      shortlist = shortlist.filter((item) => item !== id);
    } else {
      shortlist = [...shortlist, id];
    }
    saveShortlist();
    syncShortlistUI();
  }

  function syncShortlistUI() {
    const count = shortlist.length;
    dossierCountBadge.textContent = String(count);
    dossierCountBadge.classList.toggle('has-items', count > 0);
    drawerDossierCount.textContent = String(count);
    dossierToggle.setAttribute('aria-label', `Open shortlisted dossier, ${count} ${count === 1 ? 'work' : 'works'} saved`);
    dossierTotalItems.textContent = String(count);

    const savedWorks = SCULPTURES.filter((w) => shortlist.includes(w.id));
    const mass = savedWorks.reduce((sum, w) => sum + w.weightKg, 0);
    dossierTotalMass.textContent = `${mass.toFixed(1)} kg`;

    if (count === 0) {
      commissionShortlistStatus.textContent = 'No works attached yet.';
      dossierBody.innerHTML = `
        <div class="drawer-empty">
          <p>Your dossier is empty. Shortlist works from the collection to bundle mass estimates into a commission request.</p>
          <a href="#collection" class="bench-action-btn bench-action-ghost" data-close="dossier">Browse Collection</a>
        </div>
      `;
    } else {
      const codes = savedWorks.map((w) => w.id).join(', ');
      commissionShortlistStatus.textContent = `${count} ${count === 1 ? 'edition' : 'editions'} ready to attach (${codes}).`;
      dossierBody.innerHTML = savedWorks.map((w) => `
        <div class="dossier-item">
          <div>
            <h3 class="dossier-item-title">${w.title}</h3>
            <p class="dossier-item-meta mono">${w.id} · ${w.dimensions} · ${w.weightKg.toFixed(1)} kg</p>
          </div>
          <button type="button" class="dossier-remove" data-remove="${w.id}" aria-label="Remove ${w.title} from dossier">Remove</button>
        </div>
      `).join('');
    }

    renderCollection();
  }

  dossierBody.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove]');
    if (removeBtn) {
      toggleShortlist(removeBtn.dataset.remove);
      return;
    }
    const closeLink = e.target.closest('[data-close="dossier"]');
    if (closeLink) {
      closeAllOverlays();
    }
  });

  /* Drawers & Modals */
  const overlay = document.getElementById('nav-overlay');
  const navDrawer = document.getElementById('nav-drawer');
  const dossierDrawer = document.getElementById('dossier-drawer');
  const searchDialog = document.getElementById('search-dialog');
  const detailModal = document.getElementById('detail-modal');
  const menuToggle = document.getElementById('menu-toggle');
  const searchToggle = document.getElementById('search-toggle');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const detailCode = document.getElementById('detail-code');
  const detailBody = document.getElementById('detail-body');

  function closeAllOverlays() {
    navDrawer.classList.remove('is-open');
    navDrawer.setAttribute('aria-hidden', 'true');
    dossierDrawer.classList.remove('is-open');
    dossierDrawer.setAttribute('aria-hidden', 'true');
    overlay.hidden = true;
    searchDialog.hidden = true;
    detailModal.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    dossierToggle.setAttribute('aria-expanded', 'false');
    searchToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function openNavDrawer() {
    closeAllOverlays();
    lastTriggerEl = menuToggle;
    overlay.hidden = false;
    navDrawer.classList.add('is-open');
    navDrawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const closeBtn = navDrawer.querySelector('.drawer-close');
    if (closeBtn) closeBtn.focus();
  }

  function openDossierDrawer(trigger = dossierToggle) {
    closeAllOverlays();
    lastTriggerEl = trigger;
    overlay.hidden = false;
    dossierDrawer.classList.add('is-open');
    dossierDrawer.setAttribute('aria-hidden', 'false');
    dossierToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const closeBtn = dossierDrawer.querySelector('.drawer-close');
    if (closeBtn) closeBtn.focus();
  }

  function openSearchDialog() {
    closeAllOverlays();
    lastTriggerEl = searchToggle;
    searchDialog.hidden = false;
    searchToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    renderSearchResults('');
    searchInput.value = '';
    searchInput.focus();
  }

  function openDetailModal(id, trigger) {
    const work = SCULPTURES.find((item) => item.id === id);
    if (!work) return;
    closeAllOverlays();
    lastTriggerEl = trigger || null;
    const saved = shortlist.includes(work.id);
    detailCode.textContent = work.id;
    detailBody.innerHTML = `
      <div class="detail-plate">
        ${getDiagramMarkup(work.diagram, work.finishHex, work.accentHex)}
      </div>
      <h2 id="detail-title" class="detail-title">${work.title}</h2>
      <p class="detail-desc">${work.description}</p>
      <p class="detail-note">${work.note}</p>
      <dl class="work-specs">
        <div>
          <dt>Material</dt>
          <dd>${work.material}</dd>
        </div>
        <div>
          <dt>Dimensions</dt>
          <dd class="mono">${work.dimensions}</dd>
        </div>
        <div>
          <dt>Weight</dt>
          <dd class="mono">${work.weightKg.toFixed(1)} kg</dd>
        </div>
        <div>
          <dt>Rotation speed</dt>
          <dd class="mono">${work.rpm}</dd>
        </div>
      </dl>
      <div class="work-actions">
        <button type="button" class="btn-shortlist btn-interactive${saved ? ' is-saved' : ''}" id="detail-shortlist-btn" data-detail-save="${work.id}">
          ${saved ? 'Shortlisted' : 'Shortlist Work'}
        </button>
        <button type="button" class="btn-inspect" data-close="detail">Close</button>
      </div>
    `;
    detailModal.hidden = false;
    document.body.style.overflow = 'hidden';
    const saveBtn = document.getElementById('detail-shortlist-btn');
    if (saveBtn) saveBtn.focus();
  }

  detailBody.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-detail-save]');
    if (saveBtn) {
      const id = saveBtn.dataset.detailSave;
      toggleShortlist(id);
      const saved = shortlist.includes(id);
      saveBtn.classList.toggle('is-saved', saved);
      saveBtn.textContent = saved ? 'Shortlisted' : 'Shortlist Work';
      return;
    }
    if (e.target.closest('[data-close="detail"]')) {
      closeAllOverlays();
    }
  });

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = q === ''
      ? SCULPTURES
      : SCULPTURES.filter((w) =>
          `${w.id} ${w.title} ${w.material} ${w.finishName}`.toLowerCase().includes(q)
        );
    if (matches.length === 0) {
      searchResults.innerHTML = `<p class="search-empty">No editions match "${query}". Try MF-01, Steel, Glass, or Carbon.</p>`;
      return;
    }
    searchResults.innerHTML = matches.map((w) => `
      <button type="button" class="search-result-btn" data-search-open="${w.id}">
        <span><strong>${w.title}</strong> · ${w.material}</span>
        <span class="mono">${w.id}</span>
      </button>
    `).join('');
  }

  searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
  searchResults.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-search-open]');
    if (btn) openDetailModal(btn.dataset.searchOpen, searchToggle);
  });

  menuToggle.addEventListener('click', openNavDrawer);
  dossierToggle.addEventListener('click', () => openDossierDrawer(dossierToggle));
  document.getElementById('commission-open-dossier').addEventListener('click', (e) => openDossierDrawer(e.currentTarget));
  searchToggle.addEventListener('click', openSearchDialog);
  overlay.addEventListener('click', closeAllOverlays);

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', closeAllOverlays);
  });
  document.querySelectorAll('[data-drawer-nav]').forEach((link) => {
    link.addEventListener('click', closeAllOverlays);
  });
  searchDialog.addEventListener('click', (e) => {
    if (e.target === searchDialog) closeAllOverlays();
  });
  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) closeAllOverlays();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  document.getElementById('dossier-attach-btn').addEventListener('click', () => {
    const includeCheckbox = document.getElementById('include-shortlist');
    const briefInput = document.getElementById('project-brief');
    if (includeCheckbox) includeCheckbox.checked = true;
    if (shortlist.length > 0 && briefInput && briefInput.value.trim() === '') {
      briefInput.value = `Requesting structural review for shortlisted editions: ${shortlist.join(', ')}.`;
    }
    closeAllOverlays();
    document.getElementById('commission').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* Interactive Kinetic Motion Bench (HTML5 Canvas 3D projected ribbon) */
  const canvas = document.getElementById('motion-canvas');
  const ctx = canvas.getContext('2d');
  const modeTabs = Array.from(document.querySelectorAll('.mode-tab'));
  const speedSlider = document.getElementById('speed-slider');
  const speedOutput = document.getElementById('speed-output');
  const twistSlider = document.getElementById('twist-slider');
  const twistOutput = document.getElementById('twist-output');
  const playToggle = document.getElementById('bench-play-toggle');
  const playLabel = document.getElementById('bench-play-label');
  const resetBtn = document.getElementById('bench-reset');
  const hudMode = document.getElementById('hud-mode');
  const hudPhase = document.getElementById('hud-phase');
  const hudState = document.getElementById('hud-state');
  const metricOmega = document.getElementById('metric-omega');
  const metricPeriod = document.getElementById('metric-period');
  const metricLoad = document.getElementById('metric-load');

  const sim = {
    mode: 'mobius',
    speed: 1.0,
    twistDeg: 180,
    playing: !prefersReducedMotion,
    angle: 0.42,
    rafId: null,
    lastTime: 0,
  };

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(220, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function updateBenchReadouts() {
    const omega = (0.55 * sim.speed).toFixed(2);
    const period = (Math.PI * 2 / (0.55 * sim.speed)).toFixed(1);
    const baseLoad = sim.mode === 'helix' ? 4.1 : sim.mode === 'pendulum' ? 2.6 : 3.2;
    const load = (baseLoad + (sim.twistDeg / 360) * 0.9).toFixed(1);
    speedOutput.textContent = `${sim.speed.toFixed(1)}x`;
    twistOutput.textContent = `${sim.twistDeg}°`;
    metricOmega.textContent = `${omega} rad/s`;
    metricPeriod.textContent = `${period} s`;
    metricLoad.textContent = `${load} kg·m`;
    hudMode.textContent = `MODE · ${sim.mode === 'mobius' ? 'MÖBIUS' : sim.mode.toUpperCase()}`;
    hudState.textContent = sim.playing ? 'LIVE' : 'PAUSED';
    playToggle.setAttribute('aria-pressed', sim.playing ? 'true' : 'false');
    playLabel.textContent = sim.playing ? 'Pause motion' : 'Play motion';
  }

  function samplePoint(u, v, twistRad, t) {
    let x = 0;
    let y = 0;
    let z = 0;

    if (sim.mode === 'mobius') {
      const R = 158;
      const half = v * 38;
      const phi = u * twistRad * 0.5;
      const r = R + half * Math.cos(phi);
      x = r * Math.cos(u);
      y = half * Math.sin(phi) * 1.45 + Math.sin(u * 2 + t * 0.6) * 18;
      z = r * Math.sin(u);
    } else if (sim.mode === 'helix') {
      const turns = 1.65;
      const theta = u * turns + t * 0.35;
      const radius = 104 + Math.sin(u * 2) * 24;
      const height = ((u / (Math.PI * 2)) - 0.5) * 238;
      const w = v * 34;
      const tilt = u * (twistRad / (Math.PI * 2));
      x = (radius + w * Math.cos(tilt)) * Math.cos(theta);
      y = height + w * Math.sin(tilt) * 0.9;
      z = (radius + w * Math.cos(tilt)) * Math.sin(theta);
    } else {
      const swing = Math.sin(t * 1.35) * 0.55;
      const span = (u / (Math.PI * 2) - 0.5) * 320;
      const arc = Math.cos(span / 120) * 86 - 30;
      const phi = (span / 160) * twistRad * 0.65;
      const w = v * 40;
      const px = span;
      const py = arc + w * Math.sin(phi);
      const pz = w * Math.cos(phi);
      x = px * Math.cos(swing) - py * Math.sin(swing) * 0.25;
      y = py + Math.sin(u + t * 0.9) * 18;
      z = pz + px * Math.sin(swing) * 0.4;
    }

    const ry = t;
    const rx = 0.44 + Math.sin(t * 0.42) * 0.14;
    const x1 = x * Math.cos(ry) - z * Math.sin(ry);
    const z1 = x * Math.sin(ry) + z * Math.cos(ry);
    const y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
    const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
    return { x: x1, y: y2, z: z2 };
  }

  function renderFrame() {
    const { w, h } = resizeCanvas();
    ctx.clearRect(0, 0, w, h);

    // Subtle polar reference rings behind sculpture
    const cx = w * 0.5;
    const cy = h * 0.52;
    const scale = Math.min(w / 620, h / 420);

    ctx.save();
    ctx.strokeStyle = 'rgba(200, 242, 228, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 88 * scale, 182 * scale, 34 * scale, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, 30);
    ctx.lineTo(cx, h - 30);
    ctx.stroke();
    ctx.restore();

    const segments = 96;
    const twistRad = (sim.twistDeg * Math.PI) / 180;
    const fov = 560;
    const quads = [];

    for (let i = 0; i < segments; i++) {
      const u0 = (i / segments) * Math.PI * 2;
      const u1 = ((i + 1) / segments) * Math.PI * 2;

      const p00 = samplePoint(u0, -1, twistRad, sim.angle);
      const p01 = samplePoint(u0, 1, twistRad, sim.angle);
      const p11 = samplePoint(u1, 1, twistRad, sim.angle);
      const p10 = samplePoint(u1, -1, twistRad, sim.angle);

      const ax = p10.x - p00.x;
      const ay = p10.y - p00.y;
      const az = p10.z - p00.z;
      const bx = p01.x - p00.x;
      const by = p01.y - p00.y;
      const bz = p01.z - p00.z;
      const nx = ay * bz - az * by;
      const ny = az * bx - ax * bz;
      const nz = ax * by - ay * bx;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const lightDot = (nx * 0.42 + ny * -0.58 + nz * 0.69) / nLen;
      const frontFacing = nz >= 0;

      const project = (pt) => {
        const s = (fov / (fov + pt.z + 180)) * scale * 1.15;
        return { x: cx + pt.x * s, y: cy + pt.y * s };
      };

      const avgZ = (p00.z + p01.z + p11.z + p10.z) * 0.25;
      quads.push({
        z: avgZ,
        pts: [project(p00), project(p01), project(p11), project(p10)],
        shade: Math.max(0.18, Math.min(1, Math.abs(lightDot) * 0.92 + 0.16)),
        frontFacing,
      });
    }

    quads.sort((a, b) => b.z - a.z);

    for (const q of quads) {
      let r;
      let g;
      let b;
      if (q.frontFacing) {
        r = Math.round(12 + q.shade * 38);
        g = Math.round(58 + q.shade * 124);
        b = Math.round(44 + q.shade * 96);
      } else {
        r = Math.round(126 + q.shade * 116);
        g = Math.round(12 + q.shade * 26);
        b = Math.round(16 + q.shade * 28);
      }
      ctx.beginPath();
      ctx.moveTo(q.pts[0].x, q.pts[0].y);
      ctx.lineTo(q.pts[1].x, q.pts[1].y);
      ctx.lineTo(q.pts[2].x, q.pts[2].y);
      ctx.lineTo(q.pts[3].x, q.pts[3].y);
      ctx.closePath();
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fill();

      // Specular edge trim
      ctx.strokeStyle = q.frontFacing
        ? `rgba(233, 247, 242, ${0.18 + q.shade * 0.42})`
        : `rgba(255, 198, 198, ${0.14 + q.shade * 0.25})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(q.pts[0].x, q.pts[0].y);
      ctx.lineTo(q.pts[3].x, q.pts[3].y);
      ctx.stroke();
    }

    const phaseDeg = String(Math.round(((sim.angle * 180) / Math.PI) % 360 + 360) % 360).padStart(3, '0');
    hudPhase.textContent = `PHASE · ${phaseDeg}°`;
  }

  function tick(now) {
    if (!sim.lastTime) sim.lastTime = now;
    const dt = Math.min((now - sim.lastTime) / 1000, 0.05);
    sim.lastTime = now;
    if (sim.playing) {
      sim.angle += dt * 0.55 * sim.speed;
    }
    renderFrame();
    if (sim.playing) {
      sim.rafId = window.requestAnimationFrame(tick);
    } else {
      sim.rafId = null;
      sim.lastTime = 0;
    }
  }

  function startLoop() {
    if (sim.rafId === null && sim.playing) {
      sim.lastTime = 0;
      sim.rafId = window.requestAnimationFrame(tick);
    }
  }

  modeTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      sim.mode = tab.dataset.mode;
      modeTabs.forEach((t) => {
        const active = t.dataset.mode === sim.mode;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      updateBenchReadouts();
      renderFrame();
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = modeTabs[(index + dir + modeTabs.length) % modeTabs.length];
        next.focus();
        next.click();
      }
    });
  });

  speedSlider.addEventListener('input', (e) => {
    sim.speed = parseFloat(e.target.value);
    updateBenchReadouts();
    if (!sim.playing) renderFrame();
  });

  twistSlider.addEventListener('input', (e) => {
    sim.twistDeg = parseInt(e.target.value, 10);
    updateBenchReadouts();
    renderFrame();
  });

  playToggle.addEventListener('click', () => {
    sim.playing = !sim.playing;
    updateBenchReadouts();
    if (sim.playing) {
      startLoop();
    } else if (sim.rafId !== null) {
      window.cancelAnimationFrame(sim.rafId);
      sim.rafId = null;
    }
  });

  resetBtn.addEventListener('click', () => {
    sim.mode = 'mobius';
    sim.speed = 1.0;
    sim.twistDeg = 180;
    sim.angle = 0.42;
    speedSlider.value = '1.0';
    twistSlider.value = '180';
    modeTabs.forEach((t) => {
      const active = t.dataset.mode === 'mobius';
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    updateBenchReadouts();
    renderFrame();
  });

  window.addEventListener('resize', () => {
    if (!sim.playing) renderFrame();
  }, { passive: true });

  /* Commission Form Validation */
  const commissionForm = document.getElementById('commission-form');
  const commissionConfirm = document.getElementById('commission-confirm');
  const nameInput = document.getElementById('client-name');
  const emailInput = document.getElementById('client-email');
  const scaleSelect = document.getElementById('space-scale');
  const briefInput = document.getElementById('project-brief');
  const includeShortlist = document.getElementById('include-shortlist');

  function setFieldError(input, errorId, msg) {
    const el = document.getElementById(errorId);
    if (!el) return;
    if (msg) {
      input.setAttribute('aria-invalid', 'true');
      el.textContent = msg;
      el.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      el.textContent = '';
      el.hidden = true;
    }
  }

  commissionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const briefVal = briefInput.value.trim();
    let valid = true;

    if (nameVal.length < 2) {
      setFieldError(nameInput, 'error-name', 'Enter your full name.');
      valid = false;
    } else {
      setFieldError(nameInput, 'error-name', '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setFieldError(emailInput, 'error-email', 'Enter a valid email address.');
      valid = false;
    } else {
      setFieldError(emailInput, 'error-email', '');
    }

    if (briefVal.length < 12) {
      setFieldError(briefInput, 'error-brief', 'Add at least 12 characters describing the space or ceiling span.');
      valid = false;
    } else {
      setFieldError(briefInput, 'error-brief', '');
    }

    if (!valid) {
      const firstInvalid = commissionForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const refNum = String(1000 + Math.floor(Math.random() * 8999));
    document.getElementById('confirm-ref').textContent = `MF-2026-${refNum}`;
    document.getElementById('confirm-contact').textContent = `${nameVal} (${emailVal})`;
    document.getElementById('confirm-scale').textContent = scaleSelect.value;
    document.getElementById('confirm-works').textContent =
      includeShortlist.checked && shortlist.length > 0 ? shortlist.join(', ') : 'None';

    commissionForm.hidden = true;
    commissionConfirm.hidden = false;
    document.getElementById('commission-reset').focus();
  });

  document.getElementById('commission-reset').addEventListener('click', () => {
    commissionForm.reset();
    commissionForm.hidden = false;
    commissionConfirm.hidden = true;
    setFieldError(nameInput, 'error-name', '');
    setFieldError(emailInput, 'error-email', '');
    setFieldError(briefInput, 'error-brief', '');
    nameInput.focus();
  });

  /* Scroll Reveals */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
    window.requestAnimationFrame(() => {
      revealEls.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
          el.classList.add('is-visible');
        }
      });
    });
  }

  /* Initial synchronous render */
  syncShortlistUI();
  renderHeroStudy(currentStudyIdx);
  updateBenchReadouts();
  renderFrame();
  if (sim.playing) startLoop();
})();
