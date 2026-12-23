(() => {
  const HERO_ZONES = [
    {
      index: '01 / 04',
      label: 'Epipelagic · 0–200 m',
      caption: 'SURFACE\nLIGHT\nTO SILENCE',
      depth: 80,
    },
    {
      index: '02 / 04',
      label: 'Mesopelagic · 200–1,000 m',
      caption: 'DIM\nTWILIGHT\nSCATTERING',
      depth: 550,
    },
    {
      index: '03 / 04',
      label: 'Bathypelagic · 1,000–4,000 m',
      caption: 'SILENCE\nBEYOND\nTHE NOISE',
      depth: 1450,
    },
    {
      index: '04 / 04',
      label: 'Abyssopelagic · 4,000–6,000 m',
      caption: 'COLD\nFLOOR\nAT 600 ATM',
      depth: 4600,
    },
  ];

  const DEPTH_BANDS = [
    {
      max: 200,
      name: 'Epipelagic (Sunlight Zone)',
      specimen: 'Aurelia aurita — Moon Jellyfish',
      desc: 'Translucent bell drifts inside the mixed surface layer where blue-green daylight drives planktonic blooms.',
      meta: 'Station P-01 · 0–200 m · 0–480 nm daylight',
    },
    {
      max: 1000,
      name: 'Mesopelagic (Twilight Zone)',
      specimen: 'Chauliodus sloani — Sloane’s Viperfish',
      desc: 'Undertakes vertical migrations toward 200 m at dusk using ventral photophores for counter-illumination.',
      meta: 'Station P-02 · 200–1,000 m · 475 nm peak',
    },
    {
      max: 4000,
      name: 'Bathypelagic (Midnight Zone)',
      specimen: 'Atolla wyvillei — Alarm Jellyfish',
      desc: 'Circular bioluminescent flashes travel around the bell margin at 470 nm when disturbed in perpetual darkness.',
      meta: 'Station P-04 · 1,000–4,000 m · 470 nm peak',
    },
    {
      max: 5500,
      name: 'Abyssopelagic (Abyssal Zone)',
      specimen: 'Melanocetus johnsonii — Black Seadevil',
      desc: 'Symbiotic bacteria inside the dorsal esca emit steady 490 nm light across cold, high-pressure plains.',
      meta: 'Station P-06 · 4,000–5,500 m · 490 nm peak',
    },
    {
      max: 6000,
      name: 'Hadal Trench (Upper Margin)',
      specimen: 'Pseudoliparis swirei — Trench Snailfish',
      desc: 'Gelatinous body structure avoids swim-bladder collapse at hydrostatic loads exceeding 550 atmospheres.',
      meta: 'Station H-01 · 5,500–6,000 m · 460 nm ambient trace',
    },
  ];

  const SVG_ART = {
    crownJelly: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M40 62 C42 24, 138 24, 140 62 C122 52, 58 52, 40 62 Z" fill="rgba(240,24,216,0.22)" stroke="#F018D8" />
      <path d="M58 60 Q70 30 90 26 Q110 30 122 60" stroke="currentColor" opacity="0.65" />
      <path d="M52 60 C46 86, 62 104, 52 128" />
      <path d="M74 58 C68 88, 86 106, 76 132" stroke="#F018D8" />
      <path d="M98 58 C104 86, 88 106, 98 130" stroke="#F018D8" />
      <path d="M124 60 C130 88, 114 102, 126 126" />
      <circle cx="90" cy="44" r="3" fill="#F018D8" stroke="none" />
    </svg>`,
    glassSquid: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M90 16 C112 36, 116 70, 90 92 C64 70, 68 36, 90 16 Z" fill="rgba(248,246,252,0.08)" />
      <path d="M90 16 L90 92" opacity="0.4" />
      <path d="M72 34 Q90 20 108 34" stroke="#F018D8" />
      <circle cx="80" cy="96" r="4" fill="#F018D8" stroke="none" />
      <circle cx="100" cy="96" r="4" fill="#F018D8" stroke="none" />
      <path d="M78 100 C72 114, 66 122, 60 128" />
      <path d="M86 101 C84 114, 82 122, 80 130" />
      <path d="M94 101 C96 114, 98 122, 100 130" />
      <path d="M102 100 C108 114, 114 122, 120 128" />
    </svg>`,
    viperfish: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M22 76 C56 54, 108 58, 152 68 C134 78, 100 84, 52 84 Z" fill="rgba(248,246,252,0.07)" />
      <path d="M44 64 L54 22 C66 36, 86 46, 106 54" stroke="#F018D8" />
      <path d="M22 76 L10 62 M22 76 L10 90" />
      <path d="M142 66 L154 54 M134 80 L146 92" />
      <circle cx="132" cy="68" r="2.6" fill="currentColor" stroke="none" />
      <circle cx="62" cy="78" r="1.8" fill="#F018D8" stroke="none" />
      <circle cx="78" cy="79" r="1.8" fill="#F018D8" stroke="none" />
      <circle cx="94" cy="79" r="1.8" fill="#F018D8" stroke="none" />
      <circle cx="110" cy="77" r="1.8" fill="#F018D8" stroke="none" />
    </svg>`,
    anglerfish: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M46 76 C48 44, 108 38, 132 68 C126 102, 74 114, 46 76 Z" fill="rgba(248,246,252,0.08)" />
      <path d="M46 76 L24 62 L24 92 Z" />
      <path d="M108 46 C118 22, 146 22, 152 46" stroke="#F018D8" />
      <circle cx="152" cy="50" r="6" fill="rgba(240,24,216,0.3)" stroke="#F018D8" />
      <circle cx="152" cy="50" r="2.2" fill="#FFFFFF" stroke="none" />
      <path d="M104 82 L130 74 M110 88 L112 78 M120 84 L122 76" />
      <circle cx="110" cy="62" r="2.5" fill="currentColor" stroke="none" />
    </svg>`,
    combJelly: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <ellipse cx="90" cy="70" rx="44" ry="50" fill="rgba(240,24,216,0.14)" />
      <path d="M90 20 C68 42, 68 98, 90 120" stroke="#F018D8" />
      <path d="M90 20 C112 42, 112 98, 90 120" stroke="#F018D8" />
      <path d="M90 20 L90 120" opacity="0.55" />
      <path d="M62 44 C78 48, 102 48, 118 44" opacity="0.45" />
      <path d="M52 70 C72 74, 108 74, 128 70" opacity="0.45" />
      <path d="M62 96 C78 92, 102 92, 118 96" opacity="0.45" />
    </svg>`,
    siphonophore: `<svg viewBox="0 0 180 140" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M24 34 C66 28, 74 72, 110 66 C134 62, 142 98, 162 110" stroke="#F018D8" stroke-width="2" />
      <circle cx="24" cy="34" r="5" fill="#F018D8" stroke="none" />
      <path d="M52 36 L48 64 M64 46 L58 76 M76 58 L70 90 M94 66 L88 102 M116 68 L112 106 M136 82 L134 118" opacity="0.72" />
      <circle cx="94" cy="66" r="2.6" fill="currentColor" stroke="none" />
      <circle cx="136" cy="82" r="2.6" fill="currentColor" stroke="none" />
    </svg>`,
  };

  const SPECIES = [
    {
      id: 'atolla-wyvillei',
      code: 'SP-01',
      name: 'Alarm Jellyfish',
      latin: 'Atolla wyvillei',
      zone: 'midnight',
      zoneLabel: 'Midnight',
      depth: '1,000–4,000 m',
      wavelength: '470 nm',
      station: 'P-04 · 11°22′N 142°35′E',
      art: SVG_ART.crownJelly,
      desc: 'Emits a rotating pinwheel flash around its corrugated bell when attacked, startling midwater predators in total darkness.',
    },
    {
      id: 'galiteuthis-phyllura',
      code: 'SP-02',
      name: 'Cockatoo Glass Squid',
      latin: 'Galiteuthis phyllura',
      zone: 'twilight',
      zoneLabel: 'Twilight',
      depth: '200–950 m',
      wavelength: '478 nm',
      station: 'M-02 · 36°47′N 122°03′W',
      art: SVG_ART.glassSquid,
      desc: 'Maintains neutral buoyancy with an ammonia-filled mantle cavity and matches residual downwelling blue light below its eyes.',
    },
    {
      id: 'chauliodus-sloani',
      code: 'SP-03',
      name: 'Sloane’s Viperfish',
      latin: 'Chauliodus sloani',
      zone: 'twilight',
      zoneLabel: 'Twilight',
      depth: '250–1,000 m',
      wavelength: '475 nm',
      station: 'M-05 · 35°19′N 123°44′W',
      art: SVG_ART.viperfish,
      desc: 'Suspends an elongated dorsal fin spine over its jaw as a photophore lure while ventral organs hide its silhouette.',
    },
    {
      id: 'melanocetus-johnsonii',
      code: 'SP-04',
      name: 'Black Seadevil',
      latin: 'Melanocetus johnsonii',
      zone: 'abyssal',
      zoneLabel: 'Abyssal',
      depth: '4,000–4,850 m',
      wavelength: '490 nm',
      station: 'A-01 · 29°31′N 042°58′W',
      art: SVG_ART.anglerfish,
      desc: 'Ultra-black melanin skin absorbs more than 99.5% of ambient bioluminescent flashes, leaving only the glowing esca visible.',
    },
    {
      id: 'lampocteis-cruentiventer',
      code: 'SP-05',
      name: 'Bloodybelly Comb Jelly',
      latin: 'Lampocteis cruentiventer',
      zone: 'midnight',
      zoneLabel: 'Midnight',
      depth: '1,200–3,100 m',
      wavelength: '465 nm',
      station: 'P-07 · 36°42′N 122°18′W',
      art: SVG_ART.combJelly,
      desc: 'Eight ciliary comb rows refract faint blue light across a crimson stomach wall that masks glowing prey swallowed whole.',
    },
    {
      id: 'prayid-siphonophore',
      code: 'SP-06',
      name: 'Giant Siphonophore',
      latin: 'Praya dubia',
      zone: 'abyssal',
      zoneLabel: 'Abyssal',
      depth: '4,050–5,200 m',
      wavelength: '482 nm',
      station: 'A-04 · 14°08′N 141°52′E',
      art: SVG_ART.siphonophore,
      desc: 'Colonial string of specialized zooids extending past 30 meters, drifting slowly along abyssal contour currents.',
    },
  ];

  const DISPATCHES = [
    {
      code: 'LOG 04-19',
      title: 'Acoustic scattering layer shift near 1,840 meters',
      sub: '12 Nov 2026 · 1,840 m · 11°22′N 142°35′E',
      href: '#research',
    },
    {
      code: 'LOG 04-23',
      title: 'Spectral decay calibration on crown jellyfish bells',
      sub: '28 Nov 2026 · 2,410 m · 36°47′N 122°03′W',
      href: '#research',
    },
    {
      code: 'LOG 04-27',
      title: 'Cold-seep sediment recovery below 4,900 meters',
      sub: '09 Dec 2026 · 4,920 m · 29°31′N 042°58′W',
      href: '#research',
    },
  ];

  // Header scroll condensation
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Hero zone cycle (default 01 / 04 showing Bathypelagic silhouette vibe)
  let heroZoneIdx = 2;
  const heroZoneCounter = document.getElementById('hero-zone-counter');
  const heroZoneLabel = document.getElementById('hero-zone-label');
  const heroZoneCaption = document.getElementById('hero-zone-caption');
  const heroNextBtn = document.getElementById('hero-next-zone');
  const zoneSegs = [...document.querySelectorAll('.zone-seg')];

  function renderHeroZone(idx, syncCounterOnly = false) {
    const z = HERO_ZONES[idx];
    heroZoneCounter.textContent = z.index;
    heroZoneLabel.textContent = z.label;
    heroZoneCaption.innerHTML = z.caption.replace(/\n/g, '<br />');
    zoneSegs.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    if (!syncCounterOnly) {
      updateDepthUI(z.depth);
    }
  }

  // Match initial visual counter 01 / 04 from crop_depths.png while keeping cycling exact
  heroZoneIdx = 0;
  heroZoneCounter.textContent = '01 / 04';
  heroZoneLabel.textContent = 'Bathypelagic · 1,000–4,000 m';
  heroZoneCaption.innerHTML = 'SILENCE<br />BEYOND<br />THE NOISE';

  heroNextBtn.addEventListener('click', () => {
    heroZoneIdx = (heroZoneIdx + 1) % HERO_ZONES.length;
    renderHeroZone(heroZoneIdx);
  });

  zoneSegs.forEach((btn) => {
    btn.addEventListener('click', () => {
      heroZoneIdx = Number(btn.dataset.zoneIdx);
      renderHeroZone(heroZoneIdx);
    });
  });

  // Slide-out drawer
  const menuToggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('nav-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');

  function setDrawerOpen(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      drawer.hidden = false;
      drawerBackdrop.hidden = false;
      drawer.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => drawer.classList.add('is-open'));
      drawerClose.focus();
    } else {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      setTimeout(() => {
        if (!drawer.classList.contains('is-open')) {
          drawer.hidden = true;
          drawerBackdrop.hidden = true;
        }
      }, 280);
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener('click', () => setDrawerOpen(drawer.hidden));
  drawerClose.addEventListener('click', () => setDrawerOpen(false));
  drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
  drawer.querySelectorAll('[data-drawer-link]').forEach((a) => {
    a.addEventListener('click', () => setDrawerOpen(false));
  });

  // Depth Explorer
  const depthSlider = document.getElementById('depth-slider');
  const depthOutput = document.getElementById('depth-output');
  const zoneNameOutput = document.getElementById('zone-name-output');
  const metricPressure = document.getElementById('metric-pressure');
  const metricTemp = document.getElementById('metric-temp');
  const metricLight = document.getElementById('metric-light');
  const metricSound = document.getElementById('metric-sound');
  const columnMarker = document.getElementById('column-marker');
  const zoneSpecimenName = document.getElementById('zone-specimen-name');
  const zoneSpecimenDesc = document.getElementById('zone-specimen-desc');
  const zoneSpecimenMeta = document.getElementById('zone-specimen-meta');
  const presetBtns = [...document.querySelectorAll('.preset-btn')];

  function calcMetrics(depthM) {
    const pressure = 1 + depthM / 10;
    const temp = depthM <= 200
      ? 18.5 - (depthM / 200) * 6.5
      : depthM <= 1000
        ? 12.0 - ((depthM - 200) / 800) * 8.0
        : Math.max(1.4, 4.0 - ((depthM - 1000) / 5000) * 2.6);
    const light = depthM >= 1000 ? 0 : Math.max(0, 100 * Math.exp(-depthM / 95));
    const sound = 1448 + 4.6 * temp - 0.053 * temp * temp + 0.016 * depthM;
    return { pressure, temp, light, sound };
  }

  function updateDepthUI(rawDepth) {
    const depth = Math.max(0, Math.min(6000, Number(rawDepth)));
    depthSlider.value = String(depth);
    depthOutput.textContent = `${depth.toLocaleString('en-US')} m`;

    const band = DEPTH_BANDS.find((b) => depth <= b.max) || DEPTH_BANDS[DEPTH_BANDS.length - 1];
    zoneNameOutput.textContent = band.name;
    zoneSpecimenName.textContent = band.specimen;
    zoneSpecimenDesc.textContent = band.desc;
    zoneSpecimenMeta.textContent = band.meta;

    const { pressure, temp, light, sound } = calcMetrics(depth);
    metricPressure.textContent = `${pressure.toFixed(1)} atm`;
    metricTemp.textContent = `${temp.toFixed(1)} °C`;
    metricLight.textContent = light < 0.05 ? '0.0%' : `${light.toFixed(1)}%`;
    metricSound.textContent = `${Math.round(sound).toLocaleString('en-US')} m/s`;

    const pct = (depth / 6000) * 96 + 2;
    columnMarker.style.top = `${pct}%`;

    presetBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.depth) === depth);
    });
  }

  depthSlider.addEventListener('input', (e) => updateDepthUI(e.target.value));
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => updateDepthUI(btn.dataset.depth));
  });
  document.querySelectorAll('[data-footer-depth]').forEach((link) => {
    link.addEventListener('click', () => updateDepthUI(link.dataset.footerDepth));
  });
  updateDepthUI(1450);

  // Species Catalog & Filter
  const speciesGrid = document.getElementById('species-grid');
  const filterTabs = [...document.querySelectorAll('.filter-tab')];
  const specimenDialog = document.getElementById('specimen-dialog');
  const specimenClose = document.getElementById('specimen-close');

  function openSpecimenModal(sp) {
    document.getElementById('modal-species-code').textContent = `${sp.code} · ${sp.zoneLabel} Zone`;
    document.getElementById('modal-species-name').textContent = sp.name;
    document.getElementById('modal-species-latin').textContent = sp.latin;
    document.getElementById('modal-species-svg').innerHTML = sp.art;
    document.getElementById('modal-species-desc').textContent = sp.desc;
    document.getElementById('modal-depth').textContent = sp.depth;
    document.getElementById('modal-wavelength').textContent = sp.wavelength;
    document.getElementById('modal-zone').textContent = sp.zoneLabel;
    document.getElementById('modal-station').textContent = sp.station;
    if (typeof specimenDialog.showModal === 'function') {
      specimenDialog.showModal();
    }
  }

  specimenClose.addEventListener('click', () => specimenDialog.close());
  specimenDialog.addEventListener('click', (e) => {
    if (e.target === specimenDialog) specimenDialog.close();
  });

  function renderSpecies(filter = 'all') {
    const items = filter === 'all' ? SPECIES : SPECIES.filter((s) => s.zone === filter);
    speciesGrid.innerHTML = items.map((sp) => `
      <article class="species-card">
        <div class="species-card-top">
          <span class="species-code">${sp.code}</span>
          <span class="species-zone-badge">${sp.zoneLabel}</span>
        </div>
        <div class="species-svg-stage">${sp.art}</div>
        <h3 class="species-name">${sp.name}</h3>
        <p class="species-latin">${sp.latin}</p>
        <dl class="species-metrics">
          <div>
            <dt>Depth range</dt>
            <dd class="mono-num">${sp.depth}</dd>
          </div>
          <div>
            <dt>Emission peak</dt>
            <dd class="mono-num">${sp.wavelength}</dd>
          </div>
        </dl>
        <button type="button" class="inspect-btn btn-interactive" data-species-id="${sp.id}">
          <span>Inspect</span>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="4" y1="12" x2="12" y2="4" />
            <polyline points="6 4 12 4 12 10" />
          </svg>
        </button>
      </article>
    `).join('');

    speciesGrid.querySelectorAll('[data-species-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sp = SPECIES.find((x) => x.id === btn.dataset.speciesId);
        if (sp) openSpecimenModal(sp);
      });
    });
  }

  filterTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      speciesGrid.setAttribute('aria-labelledby', tab.id);
      renderSpecies(tab.dataset.filter);
    });

    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = e.key === 'ArrowRight'
          ? (idx + 1) % filterTabs.length
          : (idx - 1 + filterTabs.length) % filterTabs.length;
        filterTabs[next].focus();
        filterTabs[next].click();
      }
    });
  });

  renderSpecies('all');

  // Search Dialog
  const searchToggle = document.getElementById('search-toggle');
  const searchDialog = document.getElementById('search-dialog');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    const spHits = SPECIES.filter((s) =>
      !q || `${s.name} ${s.latin} ${s.zoneLabel} ${s.depth} ${s.wavelength} ${s.code}`.toLowerCase().includes(q)
    );
    const logHits = DISPATCHES.filter((d) =>
      !q || `${d.code} ${d.title} ${d.sub}`.toLowerCase().includes(q)
    );

    if (spHits.length === 0 && logHits.length === 0) {
      searchResults.innerHTML = `<p class="search-empty">No matching species or logs found for "${q}".</p>`;
      return;
    }

    const spMarkup = spHits.map((s) => `
      <button type="button" class="search-hit" data-hit-species="${s.id}">
        <span>
          <span class="search-hit-title">${s.name}</span>
          <span class="search-hit-sub">${s.latin} · ${s.depth} · ${s.wavelength}</span>
        </span>
        <span class="mono-num" style="font-size:12px;">${s.code}</span>
      </button>
    `).join('');

    const logMarkup = logHits.map((d) => `
      <button type="button" class="search-hit" data-hit-href="${d.href}">
        <span>
          <span class="search-hit-title">${d.title}</span>
          <span class="search-hit-sub">${d.sub}</span>
        </span>
        <span class="mono-num" style="font-size:12px;">${d.code}</span>
      </button>
    `).join('');

    searchResults.innerHTML = spMarkup + logMarkup;

    searchResults.querySelectorAll('[data-hit-species]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sp = SPECIES.find((x) => x.id === btn.dataset.hitSpecies);
        searchDialog.close();
        if (sp) openSpecimenModal(sp);
      });
    });

    searchResults.querySelectorAll('[data-hit-href]').forEach((btn) => {
      btn.addEventListener('click', () => {
        searchDialog.close();
        const el = document.querySelector(btn.dataset.hitHref);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  searchToggle.addEventListener('click', () => {
    renderSearch('');
    searchInput.value = '';
    if (typeof searchDialog.showModal === 'function') {
      searchDialog.showModal();
      searchInput.focus();
    }
  });
  searchClose.addEventListener('click', () => searchDialog.close());
  searchDialog.addEventListener('click', (e) => {
    if (e.target === searchDialog) searchDialog.close();
  });
  searchInput.addEventListener('input', (e) => renderSearch(e.target.value));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) {
      setDrawerOpen(false);
    }
  });

  // Briefing form validation & local confirmation
  const briefingForm = document.getElementById('briefing-form');
  const emailInput = document.getElementById('briefing-email');
  const emailError = document.getElementById('email-error');
  const briefingConfirm = document.getElementById('briefing-confirm');
  const confirmHeading = document.getElementById('confirm-heading');
  const confirmDetail = document.getElementById('confirm-detail');
  const briefingReset = document.getElementById('briefing-reset');

  briefingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const name = document.getElementById('briefing-name').value.trim();
    const zoneSelect = document.getElementById('briefing-zone');
    const zoneText = zoneSelect.options[zoneSelect.selectedIndex].text;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailInput.setAttribute('aria-invalid', 'true');
      emailError.textContent = 'Enter a valid email address to register for the briefing.';
      emailError.hidden = false;
      emailInput.focus();
      return;
    }

    emailInput.removeAttribute('aria-invalid');
    emailError.hidden = true;
    briefingForm.hidden = true;
    briefingConfirm.hidden = false;
    confirmHeading.textContent = name
      ? `Briefing saved for ${name}.`
      : 'Briefing saved for this session.';
    confirmDetail.textContent = `${email} is set to receive ${zoneText.toLowerCase()}. Because this archive runs locally, no message was transmitted.`;
    briefingReset.focus();
  });

  emailInput.addEventListener('input', () => {
    if (emailInput.getAttribute('aria-invalid') === 'true') {
      emailInput.removeAttribute('aria-invalid');
      emailError.hidden = true;
    }
  });

  briefingReset.addEventListener('click', () => {
    briefingForm.reset();
    briefingConfirm.hidden = true;
    briefingForm.hidden = false;
    emailInput.focus();
  });

  // Scroll reveals
  const revealEls = [...document.querySelectorAll('.reveal')];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    requestAnimationFrame(() => {
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.add('is-visible');
        }
      });
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  }
})();
