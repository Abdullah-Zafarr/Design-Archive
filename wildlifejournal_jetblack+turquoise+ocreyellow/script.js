/* Patterns of Nature — Wildlife Series 04 */
(() => {
  'use strict';

  const STORAGE_KEY = 'patterns-nature-bookmarks-v1';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Data ---------------- */
  const HERO_SLIDES = [
    {
      code: '01 / ROSETTE FLOW',
      meta: 'Panthera pardus · 02°19′S 34°50′E',
      vortices: [
        { x: 0.92, y: 0.14, r: 0.28, swirl: 1.8, sign: 1 },
        { x: 0.49, y: 0.28, r: 0.24, swirl: 1.6, sign: -1 },
        { x: 0.83, y: 0.50, r: 0.30, swirl: 1.4, sign: 1 },
        { x: 0.35, y: 0.88, r: 0.26, swirl: 1.7, sign: -1 },
        { x: 0.76, y: 0.86, r: 0.29, swirl: 1.5, sign: 1 },
      ],
      phaseOffset: 0.0,
    },
    {
      code: '02 / DELTA CONTOURS',
      meta: 'Okavango Alluvial Fan · 19°00′S 22°30′E',
      vortices: [
        { x: 0.88, y: 0.20, r: 0.30, swirl: 2.1, sign: -1 },
        { x: 0.52, y: 0.36, r: 0.25, swirl: 1.8, sign: 1 },
        { x: 0.86, y: 0.62, r: 0.27, swirl: 1.6, sign: -1 },
        { x: 0.42, y: 0.82, r: 0.28, swirl: 1.9, sign: 1 },
        { x: 0.71, y: 0.90, r: 0.24, swirl: 1.4, sign: -1 },
      ],
      phaseOffset: 2.1,
    },
    {
      code: '03 / ESCARPMENT HARMONICS',
      meta: 'Sabi Sand Reserve · 24°47′S 31°29′E',
      vortices: [
        { x: 0.90, y: 0.12, r: 0.24, swirl: 1.5, sign: 1 },
        { x: 0.48, y: 0.48, r: 0.28, swirl: 2.0, sign: -1 },
        { x: 0.82, y: 0.40, r: 0.26, swirl: 1.7, sign: 1 },
        { x: 0.38, y: 0.76, r: 0.25, swirl: 1.4, sign: 1 },
        { x: 0.78, y: 0.80, r: 0.32, swirl: 1.9, sign: -1 },
      ],
      phaseOffset: 4.2,
    },
  ];

  const PATTERN_PLATES = [
    {
      id: 'pl-01',
      code: 'PL-01',
      category: 'rosette',
      categoryLabel: 'Rosette',
      title: 'Leopard Rosette',
      latin: 'Panthera pardus',
      coords: '02°19′S 34°50′E',
      region: 'Serengeti Plains',
      note: 'Broken melanin rings enclose warm ochre centers to match dappled acacia shadow on dry turf.',
      svg: () => `
        <svg viewBox="0 0 280 210" fill="none" aria-hidden="true">
          <g stroke="#13C4C2" stroke-width="1.2" opacity="0.22">
            <circle cx="140" cy="105" r="88" stroke-dasharray="3 5"/>
            <circle cx="140" cy="105" r="56"/>
            <line x1="20" y1="105" x2="260" y2="105"/>
            <line x1="140" y1="12" x2="140" y2="198"/>
          </g>
          <g stroke="#13C4C2" stroke-width="1.7" fill="rgba(19,196,194,0.08)">
            <path d="M114 72c10-12 28-14 38-3 11 12 8 30-5 39-14 9-31 4-38-10-4-9-3-19 5-26Z"/>
            <path d="M164 62c11-6 26-2 31 10 5 12-1 26-14 30-11 3-23-4-27-16-3-10 1-20 10-24Z"/>
            <path d="M74 96c8-8 22-8 30 1 8 9 7 24-4 31-10 6-24 2-29-9-4-8-3-17 3-23Z"/>
            <path d="M150 116c12-6 29-1 33 13 4 14-5 28-19 31-13 3-26-7-28-20-2-10 4-19 14-24Z"/>
            <path d="M100 132c9-6 22-3 27 7 5 10 0 23-10 27-10 4-22-2-25-13-2-8 1-16 8-21Z"/>
            <path d="M196 112c6-4 15-2 18 5 4 7 0 16-7 19-7 3-15-1-17-9-2-6 0-12 6-15Z"/>
          </g>
          <g stroke="#D4A017" stroke-width="1.8" fill="rgba(212,160,23,0.16)">
            <path d="M132 76c6-3 14-1 16 6 2 7-2 14-9 16-6 2-13-2-14-9-1-6 2-11 7-13Z"/>
            <circle cx="163" cy="134" r="5"/>
            <circle cx="89" cy="111" r="4"/>
          </g>
        </svg>`,
    },
    {
      id: 'pl-02',
      code: 'PL-02',
      category: 'hexagonal',
      categoryLabel: 'Hexagonal',
      title: 'Honeycomb Lattice',
      latin: 'Apis mellifera scutellata',
      coords: '19°21′S 22°54′E',
      region: 'Okavango Delta',
      note: '120-degree wall junctions minimize beeswax mass per stored volume while bearing continuous thermal load.',
      svg: () => {
        const hexes = [];
        const r = 24;
        const dx = r * 1.5;
        const dy = r * Math.sqrt(3);
        for (let col = 0; col < 5; col++) {
          for (let row = 0; row < 4; row++) {
            const cx = 62 + col * dx;
            const cy = 44 + row * dy + (col % 2 ? dy / 2 : 0);
            if (cy > 184) continue;
            const pts = [];
            for (let k = 0; k < 6; k++) {
              const a = (Math.PI / 3) * k;
              pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
            }
            const isFocus = col === 2 && row === 1;
            hexes.push(`<polygon points="${pts.join(' ')}" stroke="${isFocus ? '#D4A017' : '#13C4C2'}" stroke-width="${isFocus ? '2' : '1.2'}" fill="${isFocus ? 'rgba(212,160,23,0.16)' : 'rgba(19,196,194,0.05)'}"/>`);
          }
        }
        return `<svg viewBox="0 0 280 210" fill="none" aria-hidden="true">
          ${hexes.join('')}
          <circle cx="134" cy="85.6" r="3.5" fill="#D4A017"/>
          <text x="150" y="75" fill="#EFECE4" font-family="JetBrains Mono, monospace" font-size="9" opacity="0.78">120°</text>
        </svg>`;
      },
    },
    {
      id: 'pl-03',
      code: 'PL-03',
      category: 'spiral',
      categoryLabel: 'Spiral',
      title: 'Nautilus Log Spiral',
      latin: 'Nautilus pompilius',
      coords: '04°03′S 39°40′E',
      region: 'Coastal Margin',
      note: 'Constant-angle logarithmic growth preserves shell geometry across every buoyancy chamber addition.',
      svg: () => {
        const pts = [];
        const septa = [];
        const cx = 138;
        const cy = 116;
        const a = 5.4;
        const b = 0.215;
        for (let i = 0; i <= 180; i++) {
          const t = i * 0.088;
          const rad = a * Math.exp(b * t);
          if (rad > 100) break;
          const x = cx + rad * Math.cos(t);
          const y = cy + rad * Math.sin(t);
          pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
          if (i > 12 && i % 9 === 0) {
            const radPrev = a * Math.exp(b * Math.max(0, t - Math.PI * 2));
            const sx = cx + radPrev * Math.cos(t);
            const sy = cy + radPrev * Math.sin(t);
            septa.push(`<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#13C4C2" stroke-width="1" opacity="0.52"/>`);
          }
        }
        return `<svg viewBox="0 0 280 210" fill="none" aria-hidden="true">
          <g stroke="#13C4C2" stroke-width="0.8" opacity="0.22">
            <rect x="28" y="14" width="224" height="182"/>
            <line x1="138" y1="14" x2="138" y2="196"/>
            <line x1="28" y1="116" x2="252" y2="116"/>
          </g>
          ${septa.join('')}
          <polyline points="${pts.join(' ')}" stroke="#13C4C2" stroke-width="2" fill="none"/>
          <circle cx="${cx}" cy="${cy}" r="3.8" fill="#D4A017"/>
          <circle cx="${cx}" cy="${cy}" r="16" stroke="#D4A017" stroke-width="1.1" stroke-dasharray="2 3" opacity="0.85"/>
        </svg>`;
      },
    },
    {
      id: 'pl-04',
      code: 'PL-04',
      category: 'branching',
      categoryLabel: 'Branching',
      title: 'River Delta Fractal',
      latin: 'Okavango Alluvial Fan',
      coords: '19°00′S 22°30′E',
      region: 'Okavango Delta',
      note: 'Seasonal flood pulses split flow into bifurcating channels that equalize sediment deposition.',
      svg: () => {
        const segs = [];
        function branch(x, y, len, ang, depth) {
          if (depth === 0) return;
          const x2 = x + len * Math.cos(ang);
          const y2 = y + len * Math.sin(ang);
          const color = depth >= 4 ? '#D4A017' : '#13C4C2';
          const op = Math.min(1, 0.34 + depth * 0.14);
          segs.push(`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${(depth * 0.48).toFixed(2)}" opacity="${op.toFixed(2)}"/>`);
          branch(x2, y2, len * 0.72, ang - 0.38, depth - 1);
          branch(x2, y2, len * 0.74, ang + 0.34, depth - 1);
        }
        branch(140, 188, 48, -Math.PI / 2, 5);
        return `<svg viewBox="0 0 280 210" fill="none" aria-hidden="true">
          <g stroke="#13C4C2" stroke-width="0.8" opacity="0.16">
            <path d="M24 148 Q140 120 256 148"/>
            <path d="M24 98 Q140 70 256 98"/>
            <path d="M24 48 Q140 24 256 48"/>
          </g>
          ${segs.join('')}
          <circle cx="140" cy="188" r="3.5" fill="#D4A017"/>
        </svg>`;
      },
    },
    {
      id: 'pl-05',
      code: 'PL-05',
      category: 'rosette',
      categoryLabel: 'Rosette',
      title: 'Zebra Turing Wave',
      latin: 'Equus grevyi',
      coords: '00°21′N 37°35′E',
      region: 'Laikipia Plateau',
      note: 'Activator-inhibitor pigment waves lock into high-contrast stripe bifurcations across shoulder planes.',
      svg: () => {
        const paths = [];
        for (let i = 0; i < 11; i++) {
          const y0 = 20 + i * 16.5;
          const d = [];
          for (let x = 20; x <= 260; x += 12) {
            const wave = Math.sin(x * 0.042 + i * 0.55) * 9 + Math.cos(x * 0.018 - i * 0.25) * 5;
            d.push(`${x === 20 ? 'M' : 'L'}${x} ${(y0 + wave).toFixed(1)}`);
          }
          const isAccent = i === 5;
          paths.push(`<path d="${d.join(' ')}" stroke="${isAccent ? '#D4A017' : '#13C4C2'}" stroke-width="${isAccent ? '2.2' : '1.45'}" opacity="${isAccent ? '0.95' : '0.72'}" fill="none"/>`);
        }
        return `<svg viewBox="0 0 280 210" fill="none" aria-hidden="true">
          ${paths.join('')}
          <circle cx="140" cy="102" r="24" stroke="#EFECE4" stroke-width="0.9" stroke-dasharray="3 4" opacity="0.45"/>
        </svg>`;
      },
    },
    {
      id: 'pl-06',
      code: 'PL-06',
      category: 'hexagonal',
      categoryLabel: 'Hexagonal',
      title: 'Butterfly Wing Scale',
      latin: 'Papilio nireus',
      coords: '24°47′S 31°29′E',
      region: 'Sabi Sand Reserve',
      note: 'Overlapping chitin shingles scatter turquoise wavelengths through sub-micron ridge interference.',
      svg: () => {
        const scales = [];
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 6; c++) {
            const x = 42 + c * 36 + (r % 2 ? 18 : 0);
            const y = 32 + r * 30;
            if (x > 246) continue;
            const focus = r === 2 && c === 3;
            scales.push(`
              <path d="M${x - 14} ${y} L${x + 14} ${y} L${x + 11} ${y + 22} L${x + 4} ${y + 18} L${x} ${y + 24} L${x - 4} ${y + 18} L${x - 11} ${y + 22} Z"
                stroke="${focus ? '#D4A017' : '#13C4C2'}"
                stroke-width="${focus ? '1.8' : '1.15'}"
                fill="${focus ? 'rgba(212,160,23,0.16)' : 'rgba(19,196,194,0.06)'}"/>`);
          }
        }
        return `<svg viewBox="0 0 280 210" fill="none" aria-hidden="true">${scales.join('')}</svg>`;
      },
    },
  ];

  const HABITATS = {
    serengeti: {
      name: 'Serengeti Plains',
      country: 'Tanzania',
      coord: '02°19′S 34°50′E',
      status: 'Stable Corridor',
      desc: 'Granitic kopjes break open grassland into dappled hunting edges. Seasonal acacia drift defines primary ambush cover along river bends.',
      canopy: '18.4%',
      individuals: '980 – 1,120',
      corridor: '142 km',
      elevation: '1,540 m',
      driver: 'Kopje shadow & tall grass edge',
      rangeLabel: '920 m — 1,980 m',
      peaks: [
        [0, 152], [44, 146], [88, 128], [132, 134], [176, 98], [218, 66], [262, 102], [312, 118], [362, 82], [412, 112], [462, 144], [520, 150],
      ],
      focusPeak: { x: 218, y: 66, label: '1,980 m Moru Kopje' },
      canopyY: 122,
    },
    okavango: {
      name: 'Okavango Delta',
      country: 'Botswana',
      coord: '19°00′S 22°30′E',
      status: 'Seasonal Floodwatch',
      desc: 'Low-gradient alluvial islands rise only meters above braided flood channels. Riparian fig and palm islands concentrate arboreal resting sites.',
      canopy: '41.2%',
      individuals: '620 – 740',
      corridor: '218 km',
      elevation: '962 m',
      driver: 'Flood-channel bifurcation',
      rangeLabel: '932 m — 1,012 m',
      peaks: [
        [0, 174], [48, 166], [96, 156], [148, 144], [202, 162], [254, 138], [306, 150], [358, 126], [414, 148], [468, 168], [520, 172],
      ],
      focusPeak: { x: 358, y: 126, label: '1,012 m Chief’s Island' },
      canopyY: 142,
    },
    sabisand: {
      name: 'Sabi Sand Reserve',
      country: 'South Africa',
      coord: '24°47′S 31°29′E',
      status: 'Active Telemetry',
      desc: 'Steep sandstone drainage lines border open savanna woodland. Dense riverine reeds and knob-thorn canopies sustain high territorial overlap.',
      canopy: '33.6%',
      individuals: '185 – 215',
      corridor: '86 km',
      elevation: '418 m',
      driver: 'Sand-river gallery canopy',
      rangeLabel: '310 m — 590 m',
      peaks: [
        [0, 164], [52, 132], [96, 144], [146, 94], [198, 118], [248, 72], [304, 128], [358, 108], [412, 136], [466, 116], [520, 156],
      ],
      focusPeak: { x: 248, y: 72, label: '590 m Granite Ridge' },
      canopyY: 112,
    },
  };

  /* ---------------- Bookmark state ---------------- */
  function loadBookmarks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((id) => PATTERN_PLATES.some((p) => p.id === id)) : [];
    } catch {
      return [];
    }
  }

  let bookmarks = loadBookmarks();
  let activeFilter = 'all';

  function saveBookmarks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {}
    syncBookmarkUI();
  }

  function toggleBookmark(id) {
    if (bookmarks.includes(id)) {
      bookmarks = bookmarks.filter((x) => x !== id);
    } else {
      bookmarks = [...bookmarks, id];
    }
    saveBookmarks();
  }

  function syncBookmarkUI() {
    const count = bookmarks.length;
    const badge = document.getElementById('tray-count');
    const drawerCount = document.getElementById('drawer-tray-count');
    const listEl = document.getElementById('bookmark-list');
    const clearBtn = document.getElementById('clear-bookmarks-btn');

    if (badge) {
      badge.textContent = String(count);
      badge.classList.toggle('has-items', count > 0);
    }
    if (drawerCount) drawerCount.textContent = String(count);

    document.querySelectorAll('.btn-bookmark').forEach((btn) => {
      const saved = bookmarks.includes(btn.dataset.id);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
      btn.textContent = saved ? 'Bookmarked' : 'Bookmark Plate';
    });

    if (!listEl) return;
    if (count === 0) {
      listEl.innerHTML = '<p class="empty-state">No plates saved yet. Select Bookmark Plate in the Pattern Index to collect specimens.</p>';
      if (clearBtn) clearBtn.hidden = true;
      return;
    }

    listEl.innerHTML = bookmarks
      .map((id) => {
        const plate = PATTERN_PLATES.find((p) => p.id === id);
        if (!plate) return '';
        return `
          <div class="saved-item">
            <div>
              <p class="saved-item-title">${plate.title}</p>
              <span class="saved-item-meta">${plate.code} · ${plate.coords}</span>
            </div>
            <button class="saved-remove" type="button" data-remove="${plate.id}" aria-label="Remove ${plate.title}">Remove</button>
          </div>`;
      })
      .join('');

    if (clearBtn) clearBtn.hidden = false;
    listEl.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => toggleBookmark(btn.dataset.remove));
    });
  }

  /* ---------------- Pattern Plates rendering ---------------- */
  const platesGrid = document.getElementById('plates-grid');

  function renderPlates(filter = 'all') {
    if (!platesGrid) return;
    activeFilter = filter;
    const items = filter === 'all'
      ? PATTERN_PLATES
      : PATTERN_PLATES.filter((p) => p.category === filter);

    platesGrid.innerHTML = items.map((plate) => {
      const saved = bookmarks.includes(plate.id);
      return `
        <article class="plate-card" id="${plate.id}">
          <div class="plate-visual">
            <span class="plate-tag">${plate.code} · ${plate.categoryLabel}</span>
            ${plate.svg()}
          </div>
          <div class="plate-body">
            <div class="plate-meta">
              <span>${plate.coords}</span>
              <span>WGS84</span>
            </div>
            <h3 class="plate-title">${plate.title}</h3>
            <p class="plate-latin">${plate.latin}</p>
            <p class="plate-note">${plate.note}</p>
            <div class="plate-foot">
              <span class="plate-region">${plate.region}</span>
              <button
                class="btn-bookmark${saved ? ' is-saved' : ''}"
                type="button"
                data-id="${plate.id}"
                aria-pressed="${saved}"
              >${saved ? 'Bookmarked' : 'Bookmark Plate'}</button>
            </div>
          </div>
        </article>`;
    }).join('');

    platesGrid.querySelectorAll('.btn-bookmark').forEach((btn) => {
      btn.addEventListener('click', () => toggleBookmark(btn.dataset.id));
    });
  }

  /* ---------------- Filter Tabs ---------------- */
  const filterTabs = [...document.querySelectorAll('.filter-tab')];
  function activateFilterTab(tab) {
    filterTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    });
    if (platesGrid) platesGrid.setAttribute('aria-labelledby', tab.id);
    renderPlates(tab.dataset.filter);
  }
  filterTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateFilterTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = filterTabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + filterTabs.length) % filterTabs.length];
        next.focus();
        activateFilterTab(next);
      }
    });
  });

  /* ---------------- Habitat Range Switcher ---------------- */
  function buildElevationSVG(data) {
    const W = 520;
    const H = 260;
    const makeCurve = (pts, yShift = 0) => {
      const shifted = pts.map(([x, y]) => [x, Math.min(H - 18, y + yShift)]);
      let d = `M ${shifted[0][0]} ${shifted[0][1]}`;
      for (let i = 1; i < shifted.length; i++) {
        const [x0, y0] = shifted[i - 1];
        const [x1, y1] = shifted[i];
        const cx = ((x0 + x1) / 2).toFixed(1);
        d += ` C ${cx} ${y0.toFixed(1)}, ${cx} ${y1.toFixed(1)}, ${x1} ${y1.toFixed(1)}`;
      }
      return d;
    };

    const ridgePath = makeCurve(data.peaks, 0);
    const strataLines = [14, 28, 42, 56, 72, 88].map((off, i) => {
      const op = (0.72 - i * 0.09).toFixed(2);
      return `<path d="${makeCurve(data.peaks, off)}" fill="none" stroke="#13C4C2" stroke-width="${i === 0 ? 1.25 : 0.95}" opacity="${op}"/>`;
    }).join('');

    const fillPath = `${ridgePath} L ${W} ${H} L 0 ${H} Z`;
    const gridLines = [60, 110, 160, 210].map((y) => `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="rgba(239,236,228,0.08)" stroke-width="1"/>`).join('');
    const ticks = [0, 104, 208, 312, 416, 520].map((x, idx) => `<text x="${x === 520 ? x - 26 : x + 4}" y="${H - 4}" fill="rgba(239,236,228,0.48)" font-family="JetBrains Mono, monospace" font-size="9">${idx * 25} km</text>`).join('');
    const peak = data.focusPeak;

    return `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Elevation cross-section diagram for ${data.name}">
        <defs>
          <linearGradient id="elevGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#13C4C2" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#041316" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        ${gridLines}
        <line x1="0" y1="${data.canopyY}" x2="${W}" y2="${data.canopyY}" stroke="rgba(239,236,228,0.48)" stroke-width="1" stroke-dasharray="4 5"/>
        <text x="6" y="${data.canopyY - 6}" fill="rgba(239,236,228,0.68)" font-family="JetBrains Mono, monospace" font-size="9">CANOPY HORIZON · ${data.canopy}</text>
        <path d="${fillPath}" fill="url(#elevGrad)"/>
        ${strataLines}
        <path d="${ridgePath}" fill="none" stroke="#13C4C2" stroke-width="2"/>
        <line x1="${peak.x}" y1="${peak.y}" x2="${peak.x}" y2="${H - 22}" stroke="rgba(212,160,23,0.45)" stroke-width="1" stroke-dasharray="2 3"/>
        <circle cx="${peak.x}" cy="${peak.y}" r="8" fill="rgba(212,160,23,0.22)"/>
        <circle cx="${peak.x}" cy="${peak.y}" r="3.6" fill="#D4A017"/>
        <text x="${Math.min(W - 148, Math.max(10, peak.x + 12))}" y="${Math.max(24, peak.y - 8)}" fill="#D4A017" font-family="JetBrains Mono, monospace" font-size="10">${peak.label}</text>
        ${ticks}
      </svg>`;
  }

  const habitatTabs = [...document.querySelectorAll('.habitat-tab')];
  const habitatPanel = document.getElementById('habitat-panel');

  function selectRegion(regionKey) {
    const data = HABITATS[regionKey];
    if (!data) return;
    habitatTabs.forEach((tab) => {
      const active = tab.dataset.region === regionKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && habitatPanel) habitatPanel.setAttribute('aria-labelledby', tab.id);
    });
    document.getElementById('hab-coord').textContent = data.coord;
    document.getElementById('hab-status').textContent = data.status;
    document.getElementById('hab-title').textContent = data.name;
    document.getElementById('hab-desc').textContent = data.desc;
    document.getElementById('dl-canopy').textContent = data.canopy;
    document.getElementById('dl-individuals').textContent = data.individuals;
    document.getElementById('dl-corridor').textContent = data.corridor;
    document.getElementById('dl-elevation').textContent = data.elevation;
    document.getElementById('dl-driver').textContent = data.driver;
    document.getElementById('elev-range').textContent = data.rangeLabel;
    document.getElementById('elevation-svg-wrap').innerHTML = buildElevationSVG(data);
  }

  habitatTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectRegion(tab.dataset.region));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = habitatTabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + habitatTabs.length) % habitatTabs.length];
        next.focus();
        selectRegion(next.dataset.region);
      }
    });
  });

  /* ---------------- Synchronous HTML5 2D Contour Field Canvas ---------------- */
  const canvas = document.getElementById('contour-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;

  let activeSlideIdx = 0;
  let targetVortices = HERO_SLIDES[0].vortices.map((v) => ({ ...v }));
  let currentVortices = HERO_SLIDES[0].vortices.map((v) => ({ ...v }));
  let phaseCurrent = HERO_SLIDES[0].phaseOffset;
  let phaseTarget = HERO_SLIDES[0].phaseOffset;
  let animTime = 0;
  let canvasW = 1440;
  let canvasH = 900;
  let gridCols = 136;
  let gridRows = 86;
  let scalarField = new Float32Array((gridCols + 1) * (gridRows + 1));

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasW = Math.max(320, Math.round(rect.width));
    canvasH = Math.max(480, Math.round(rect.height));
    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    gridCols = canvasW < 640 ? 96 : 162;
    gridRows = canvasW < 640 ? 112 : 104;
    scalarField = new Float32Array((gridCols + 1) * (gridRows + 1));
  }

  function evalField(nx, ny, t) {
    // Organic topographic elevation + tight swirling eddy vortices on the right half
    const wx = nx + 0.032 * Math.sin(ny * 7.2 + t * 0.45) + 0.018 * Math.cos(nx * 5.8 - t * 0.3);
    const wy = ny + 0.030 * Math.cos(nx * 6.4 - t * 0.38) + 0.016 * Math.sin(ny * 5.2 + t * 0.25);

    let h =
      0.58 * Math.sin(wx * 4.4 + wy * 3.1 + phaseCurrent) +
      0.42 * Math.cos(wy * 5.0 - wx * 2.8 - phaseCurrent * 0.6) +
      0.24 * Math.sin((wx + wy) * 6.2 + t * 0.2);

    // Subtle ridge deflection around leopard spine (x ~ 0.62)
    const lx = (nx - 0.62) / 0.095;
    const ly = (ny - 0.50) / 0.36;
    const lDist2 = lx * lx + ly * ly;
    h += Math.exp(-lDist2 * 0.9) * 0.92;

    // Swirling radial vortex eyes matching crop_patterns-nature.png
    for (let i = 0; i < currentVortices.length; i++) {
      const v = currentVortices[i];
      const dx = nx - v.x;
      const dy = (ny - v.y) * (canvasH / canvasW);
      const dist = Math.sqrt(dx * dx + dy * dy);
      const env = Math.exp(-(dist * dist) / (v.r * v.r * 0.72));
      h += env * (1.28 * v.swirl + 0.42 * Math.sin(dist * 19.5 + t * 0.25 * v.sign));
      h += env * (0.34 * Math.cos(Math.atan2(dy, dx) * 2.0 + dist * 9.0 * v.sign));
    }
    return h;
  }

  function interp(a, b, level) {
    const d = b - a;
    if (Math.abs(d) < 1e-6) return 0.5;
    const u = (level - a) / d;
    return u < 0 ? 0 : u > 1 ? 1 : u;
  }

  function drawContours(t) {
    if (!ctx) return;

    // Pure void base + subtle deep teal wash around right half
    ctx.clearRect(0, 0, canvasW, canvasH);
    const bgGrad = ctx.createRadialGradient(
      canvasW * 0.72, canvasH * 0.54, canvasW * 0.06,
      canvasW * 0.66, canvasH * 0.50, canvasW * 0.78
    );
    bgGrad.addColorStop(0, '#042A2F');
    bgGrad.addColorStop(0.45, '#021619');
    bgGrad.addColorStop(0.78, '#00080A');
    bgGrad.addColorStop(1, '#000000');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Sample scalar elevation grid
    let minV = Infinity;
    let maxV = -Infinity;
    const stride = gridCols + 1;
    for (let r = 0; r <= gridRows; r++) {
      const ny = r / gridRows;
      const rowOff = r * stride;
      for (let c = 0; c <= gridCols; c++) {
        const nx = c / gridCols;
        const val = evalField(nx, ny, t);
        scalarField[rowOff + c] = val;
        if (val < minV) minV = val;
        if (val > maxV) maxV = val;
      }
    }

    const cellW = canvasW / gridCols;
    const cellH = canvasH / gridRows;
    const levelCount = 46;
    const span = maxV - minV || 1;

    // Left mask factor softens contour density near hero display type
    const fadeStart = canvasW < 640 ? 0.05 : 0.22;
    const fadeEnd = canvasW < 640 ? 0.52 : 0.58;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (let li = 1; li < levelCount; li++) {
      const frac = li / levelCount;
      const level = minV + span * frac;
      const isMajor = li % 3 === 0;
      const isCrest = li % 6 === 0;

      // Batch segments into two brightness buckets (left/dim vs right/bright turquoise)
      ctx.beginPath();
      for (let r = 0; r < gridRows; r++) {
        const y0 = r * cellH;
        const y1 = y0 + cellH;
        const rowOff = r * stride;
        const nextOff = rowOff + stride;
        for (let c = 0; c < gridCols; c++) {
          const xCenter = (c + 0.5) / gridCols;
          if (xCenter < fadeStart - 0.06) continue;

          const v0 = scalarField[rowOff + c];
          const v1 = scalarField[rowOff + c + 1];
          const v2 = scalarField[nextOff + c + 1];
          const v3 = scalarField[nextOff + c];

          let mask = 0;
          if (v0 >= level) mask |= 8;
          if (v1 >= level) mask |= 4;
          if (v2 >= level) mask |= 2;
          if (v3 >= level) mask |= 1;
          if (mask === 0 || mask === 15) continue;

          const x0 = c * cellW;
          const x1 = x0 + cellW;

          const top = [x0 + interp(v0, v1, level) * cellW, y0];
          const right = [x1, y0 + interp(v1, v2, level) * cellH];
          const bottom = [x0 + interp(v3, v2, level) * cellW, y1];
          const left = [x0, y0 + interp(v0, v3, level) * cellH];

          const addSeg = (p, q) => {
            ctx.moveTo(p[0], p[1]);
            ctx.lineTo(q[0], q[1]);
          };

          switch (mask) {
            case 1: case 14: addSeg(left, bottom); break;
            case 2: case 13: addSeg(bottom, right); break;
            case 3: case 12: addSeg(left, right); break;
            case 4: case 11: addSeg(top, right); break;
            case 5: addSeg(left, top); addSeg(bottom, right); break;
            case 6: case 9: addSeg(top, bottom); break;
            case 7: case 8: addSeg(left, top); break;
            case 10: addSeg(top, right); addSeg(left, bottom); break;
          }
        }
      }

      const alpha = isCrest ? 0.90 : isMajor ? 0.62 : 0.36;
      ctx.strokeStyle = isCrest
        ? `rgba(34, 232, 224, ${alpha})`
        : isMajor
          ? `rgba(19, 196, 194, ${alpha})`
          : `rgba(12, 146, 148, ${alpha})`;
      ctx.lineWidth = isCrest ? 1.25 : isMajor ? 0.92 : 0.64;
      ctx.stroke();
    }

    // Soft horizontal mask blending left contour edge smoothly into obsidian void
    const maskGrad = ctx.createLinearGradient(canvasW * fadeStart, 0, canvasW * fadeEnd, 0);
    maskGrad.addColorStop(0, 'rgba(0, 6, 8, 1)');
    maskGrad.addColorStop(0.55, 'rgba(0, 8, 10, 0.72)');
    maskGrad.addColorStop(1, 'rgba(0, 8, 10, 0)');
    ctx.fillStyle = maskGrad;
    ctx.fillRect(0, 0, canvasW * fadeEnd, canvasH);
  }

  let rafId = null;
  let lastFrame = 0;

  function stepAnimation(now) {
    if (now - lastFrame >= 36) {
      lastFrame = now;
      animTime += 0.022;
      phaseCurrent += (phaseTarget - phaseCurrent) * 0.08;
      for (let i = 0; i < currentVortices.length; i++) {
        currentVortices[i].x += (targetVortices[i].x - currentVortices[i].x) * 0.08;
        currentVortices[i].y += (targetVortices[i].y - currentVortices[i].y) * 0.08;
        currentVortices[i].r += (targetVortices[i].r - currentVortices[i].r) * 0.08;
        currentVortices[i].swirl += (targetVortices[i].swirl - currentVortices[i].swirl) * 0.08;
      }
      drawContours(animTime);
    }
    rafId = window.requestAnimationFrame(stepAnimation);
  }

  /* ---------------- Hero 01 / 02 / 03 Index Switcher ---------------- */
  const indexButtons = [...document.querySelectorAll('.index-btn')];
  const indexBar = document.getElementById('hero-index-bar');
  const noteCode = document.getElementById('fieldnote-code');
  const noteMeta = document.getElementById('fieldnote-meta');

  function setHeroSlide(idx) {
    activeSlideIdx = idx;
    const slide = HERO_SLIDES[idx];
    if (!slide) return;

    indexButtons.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    if (indexBar) indexBar.style.transform = `translateY(${idx * 42}px)`;
    if (noteCode) noteCode.textContent = slide.code;
    if (noteMeta) noteMeta.textContent = slide.meta;

    targetVortices = slide.vortices.map((v) => ({ ...v }));
    phaseTarget = slide.phaseOffset;

    if (reducedMotion) {
      currentVortices = slide.vortices.map((v) => ({ ...v }));
      phaseCurrent = slide.phaseOffset;
      drawContours(0);
    }
  }

  indexButtons.forEach((btn) => {
    btn.addEventListener('click', () => setHeroSlide(Number(btn.dataset.slide)));
  });

  /* ---------------- Header Scroll State ---------------- */
  const header = document.getElementById('site-header');
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ---------------- Drawers & Search ---------------- */
  const backdrop = document.getElementById('drawer-backdrop');
  const navDrawer = document.getElementById('nav-drawer');
  const trayDrawer = document.getElementById('bookmark-drawer');
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');
  const trayOpenBtn = document.getElementById('tray-open-btn');
  const trayCloseBtn = document.getElementById('tray-close-btn');
  const clearBookmarksBtn = document.getElementById('clear-bookmarks-btn');
  const searchDialog = document.getElementById('search-dialog');
  const searchOpenBtn = document.getElementById('search-open-btn');
  const searchCloseBtn = document.getElementById('search-close-btn');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  function closeAllOverlays() {
    [navDrawer, trayDrawer].forEach((d) => {
      if (!d) return;
      d.classList.remove('is-open');
      d.setAttribute('aria-hidden', 'true');
      d.hidden = true;
    });
    if (backdrop) backdrop.hidden = true;
    if (searchDialog) searchDialog.hidden = true;
    [menuOpenBtn, trayOpenBtn, searchOpenBtn].forEach((b) => b?.setAttribute('aria-expanded', 'false'));
  }

  function openDrawer(drawer, trigger) {
    closeAllOverlays();
    if (!drawer || !backdrop) return;
    backdrop.hidden = false;
    drawer.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => drawer.classList.add('is-open'));
    trigger?.setAttribute('aria-expanded', 'true');
  }

  menuOpenBtn?.addEventListener('click', () => openDrawer(navDrawer, menuOpenBtn));
  menuCloseBtn?.addEventListener('click', closeAllOverlays);
  trayOpenBtn?.addEventListener('click', () => openDrawer(trayDrawer, trayOpenBtn));
  trayCloseBtn?.addEventListener('click', closeAllOverlays);
  backdrop?.addEventListener('click', closeAllOverlays);
  clearBookmarksBtn?.addEventListener('click', () => {
    bookmarks = [];
    saveBookmarks();
  });

  navDrawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', closeAllOverlays);
  });

  function renderSearch(query = '') {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const plateHits = PATTERN_PLATES.filter((p) =>
      !q || `${p.title} ${p.latin} ${p.categoryLabel} ${p.region} ${p.note}`.toLowerCase().includes(q)
    ).map((p) => ({ label: p.title, meta: `Plate · ${p.code}`, href: `#${p.id}`, type: 'plate', id: p.id }));

    const habHits = Object.entries(HABITATS).filter(([, h]) =>
      !q || `${h.name} ${h.country} ${h.driver} ${h.desc}`.toLowerCase().includes(q)
    ).map(([key, h]) => ({ label: h.name, meta: `Habitat · ${h.country}`, href: '#habitat', type: 'habitat', key }));

    const all = [...plateHits, ...habHits];
    if (all.length === 0) {
      searchResults.innerHTML = '<li class="empty-state">No matching field plates or corridors found.</li>';
      return;
    }
    searchResults.innerHTML = all.map((item) => `
      <li>
        <a href="${item.href}" data-type="${item.type}" data-target="${item.key || item.id}">
          <span>${item.label}</span>
          <span class="search-res-type">${item.meta}</span>
        </a>
      </li>`).join('');

    searchResults.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        if (a.dataset.type === 'plate' && activeFilter !== 'all') {
          activateFilterTab(document.getElementById('tab-all'));
        }
        if (a.dataset.type === 'habitat') {
          selectRegion(a.dataset.target);
        }
        closeAllOverlays();
      });
    });
  }

  searchOpenBtn?.addEventListener('click', () => {
    closeAllOverlays();
    if (!searchDialog) return;
    searchDialog.hidden = false;
    searchOpenBtn.setAttribute('aria-expanded', 'true');
    renderSearch('');
    setTimeout(() => searchInput?.focus(), 40);
  });
  searchCloseBtn?.addEventListener('click', closeAllOverlays);
  searchInput?.addEventListener('input', (e) => renderSearch(e.target.value));
  searchDialog?.addEventListener('click', (e) => {
    if (e.target === searchDialog) closeAllOverlays();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  /* ---------------- Dispatch Form Validation & Confirmation ---------------- */
  const form = document.getElementById('dispatch-form');
  const confirmBox = document.getElementById('dispatch-confirmation');
  const resetBtn = document.getElementById('dispatch-reset-btn');

  function makeDossierId(email, focus) {
    let hash = 0;
    const seed = `${email}|${focus}`;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash * 31 + seed.charCodeAt(i)) % 900;
    }
    const prefix = focus.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X');
    return `WN04-${prefix}-2026-${String(100 + hash).padStart(3, '0')}`;
  }

  function setError(inputId, errId, msg) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg;
    return !msg;
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('req-name').value.trim();
    const email = document.getElementById('req-email').value.trim();
    const focus = document.getElementById('req-focus').value;

    const okName = setError('req-name', 'err-name', name.length >= 2 ? '' : 'Enter your full name.');
    const okEmail = setError('req-email', 'err-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Enter a valid email address.');
    const okFocus = setError('req-focus', 'err-focus', focus ? '' : 'Choose a primary research focus.');

    if (!okName || !okEmail || !okFocus) return;

    const dossierId = makeDossierId(email, focus);
    document.getElementById('confirm-id').textContent = dossierId;
    document.getElementById('confirm-text').textContent = `Dossier registered for ${name}. Dispatch coordinates queue for the next quarterly folio.`;
    document.getElementById('confirm-email').textContent = email;
    document.getElementById('confirm-focus').textContent = focus;

    form.hidden = true;
    confirmBox.hidden = false;
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    ['req-name', 'req-email', 'req-focus'].forEach((id) => {
      document.getElementById(id)?.removeAttribute('aria-invalid');
    });
    ['err-name', 'err-email', 'err-focus'].forEach((id) => {
      document.getElementById(id).textContent = '';
    });
    confirmBox.hidden = true;
    form.hidden = false;
    document.getElementById('req-name')?.focus();
  });

  /* ---------------- Synchronous Initial Paint ---------------- */
  resizeCanvas();
  drawContours(0);
  renderPlates('all');
  selectRegion('serengeti');
  syncBookmarkUI();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resizeCanvas();
      drawContours(animTime);
    }, 120);
  });

  if (!reducedMotion) {
    rafId = window.requestAnimationFrame(stepAnimation);
  }
})();
