(() => {
  'use strict';

  const STORAGE_KEY = 'style_edit_saved_v1';

  const COVER_SLIDES = [
    {
      kicker: 'SPRING 2026',
      lines: ['The New', 'Style Edit'],
      lead: 'Fashion, culture, and modern living.',
      cta: 'EXPLORE',
      code: '14.01',
      note: 'Pleated geometry and wool discipline',
    },
    {
      kicker: 'OBJECT STUDY',
      lines: ['Kiln and', 'Concrete'],
      lead: 'Raw pigment, cast plaster, and domestic rooms.',
      cta: 'READ INDEX',
      code: '14.03',
      note: 'Four ceramic studios working outside glaze trends',
    },
    {
      kicker: 'ARCHIVAL ISSUE',
      lines: ['The Quiet', 'Archive'],
      lead: 'Private garment catalogs kept by patternmakers.',
      cta: 'VIEW ESSAYS',
      code: '14.06',
      note: 'Paper sloper libraries in Ghent and Antwerp',
    },
  ];

  const STORIES = [
    {
      id: 'story-1401',
      code: '14.01',
      category: 'Tailoring',
      title: 'Pleats That Hold a Room',
      deck: 'How Biella mills twist high-density merino so pressed folds survive daily movement without synthetic blends.',
      author: 'Nadia Mensah',
      readTime: '6 min read',
      swatchSvg: `<svg viewBox="0 0 112 112" xmlns="http://www.w3.org/2000/svg"><rect width="112" height="112" fill="#263134"/><rect x="12" y="0" width="12" height="112" fill="#F4510B"/><rect x="34" y="0" width="12" height="112" fill="#F4510B"/><rect x="56" y="0" width="12" height="112" fill="#F4510B"/><rect x="78" y="0" width="12" height="112" fill="#F4510B"/><rect x="24" y="18" width="64" height="76" fill="none" stroke="#F3F0EB" stroke-width="2"/></svg>`,
      excerpt: [
        'Sharp pleating begins long before steam hits the pressing table. At a family-run weaving house north of Biella, yarn is twisted to twice the normal tension so every vertical crease acts like a hinge rather than a dead fold.',
        'The result replaces stiff interlining with mass and recovery. Unlined vests keep a square shoulder profile across twelve hours of wear, returning to plumb on a wooden hanger overnight.',
      ],
    },
    {
      id: 'story-1402',
      code: '14.02',
      category: 'Objects',
      title: 'Brushed Steel for the Table',
      deck: 'Small-batch flatware and spun aluminum trays built without mirror polish or decorative bevels.',
      author: 'Henrik Dal',
      readTime: '4 min read',
      swatchSvg: `<svg viewBox="0 0 112 112" xmlns="http://www.w3.org/2000/svg"><rect width="112" height="112" fill="#303B3B"/><circle cx="56" cy="56" r="34" fill="#F3F0EB"/><rect x="56" y="0" width="56" height="56" fill="#F4510B" fill-opacity="0.92"/><rect x="18" y="18" width="76" height="76" fill="none" stroke="#171819" stroke-width="2"/></svg>`,
      excerpt: [
        'Domestic metal improves faster when left matte. A 240-grit directional brush softens glare in morning light and disguises the fine network of cutlery marks gathered over years of meals.',
        'Our spring table survey tracks three foundries stamping thick-gauge serving trays that stack flat inside narrow apartment cabinets.',
      ],
    },
    {
      id: 'story-1403',
      code: '14.03',
      category: 'Spaces',
      title: 'Kiln and Concrete Rooms',
      deck: 'Inside four Lisbon and Oaxaca studios pairing lime plaster walls with unglazed terracotta joinery.',
      author: 'Sofia Almeida',
      readTime: '8 min read',
      swatchSvg: `<svg viewBox="0 0 112 112" xmlns="http://www.w3.org/2000/svg"><rect width="112" height="112" fill="#F4510B"/><rect x="0" y="0" width="56" height="56" fill="#1B2326"/><rect x="56" y="56" width="56" height="56" fill="#F3F0EB"/><rect x="20" y="20" width="72" height="72" fill="none" stroke="#F3F0EB" stroke-width="2"/></svg>`,
      excerpt: [
        'Thick mineral plaster changes how a room holds late afternoon heat. Left unpainted, hand-troweled walls register subtle shifts in cloud cover while keeping visual noise low around sculptural seating.',
        'In place of glossy backsplash tile, each studio fits modular brick shelves fired to a matte iron red matching the spring issue cover stock.',
      ],
    },
    {
      id: 'story-1404',
      code: '14.04',
      category: 'Profiles',
      title: 'Sade Adeyemi on Proportion',
      deck: 'The London pattern cutter discusses grading sleeves, lowering belt tension, and removing excess lining.',
      author: 'Kemi Balogun',
      readTime: '7 min read',
      swatchSvg: `<svg viewBox="0 0 112 112" xmlns="http://www.w3.org/2000/svg"><rect width="112" height="112" fill="#1B2326"/><rect x="0" y="64" width="112" height="48" fill="#F4510B"/><rect x="28" y="16" width="56" height="48" fill="none" stroke="#F3F0EB" stroke-width="2"/><line x1="28" y1="40" x2="84" y2="40" stroke="#F4510B" stroke-width="2"/></svg>`,
      excerpt: [
        '“Most coats fail at the upper back before the hem is even pinned,” Adeyemi says beside her chalk table in Hackney. By pitching the shoulder forward three millimeters, a heavy wool trench clears the chest without pulling open.',
        'Her archive favors two-piece trousers cut high enough to anchor tucked knitwear without hardware digging into the waist.',
      ],
    },
    {
      id: 'story-1405',
      code: '14.05',
      category: 'Objects',
      title: 'Paper Weight and Binding',
      deck: 'Why print quarterlies are returning to exposed Smyth-sewn spines and 120 GSM uncoated rag sheets.',
      author: 'Tomasz Kowalski',
      readTime: '5 min read',
      swatchSvg: `<svg viewBox="0 0 112 112" xmlns="http://www.w3.org/2000/svg"><rect width="112" height="112" fill="#E6E0D6"/><rect x="14" y="14" width="38" height="84" fill="#263134"/><rect x="52" y="14" width="46" height="40" fill="#F4510B"/><rect x="52" y="58" width="46" height="40" fill="none" stroke="#171819" stroke-width="2"/></svg>`,
      excerpt: [
        'A magazine that refuses to lie flat resists careful reading. Exposed linen sewing allows every spread to open completely, turning wide photography and specification ledgers into single uninterrupted plates.',
        'Uncoated cotton-blend stock absorbs burnt-orange spot ink deeply, yielding velvet solids with zero overhead glare under desk lamps.',
      ],
    },
    {
      id: 'story-1406',
      code: '14.06',
      category: 'Tailoring',
      title: 'The Quiet Archive in Ghent',
      deck: 'Three decades of numbered cotton toiles cataloged by collar height, armhole depth, and pocket angle.',
      author: 'Claire Vermeulen',
      readTime: '9 min read',
      swatchSvg: `<svg viewBox="0 0 112 112" xmlns="http://www.w3.org/2000/svg"><rect width="112" height="112" fill="#263134"/><rect x="14" y="14" width="36" height="36" fill="#F4510B"/><rect x="50" y="50" width="48" height="48" fill="#F4510B"/><rect x="14" y="58" width="28" height="18" fill="none" stroke="#F4510B" stroke-width="1.5"/><rect x="14" y="80" width="28" height="18" fill="none" stroke="#F4510B" stroke-width="1.5"/></svg>`,
      excerpt: [
        'Behind an unmarked brick warehouse door sit 420 canvas garment blocks hung strictly by year and shoulder slope. Nothing is labeled by season trend; every piece carries only mill origin, yarn count, and wearer feedback notes.',
        'For young designers studying structure, the room offers plain evidence that small millimeter shifts redefine posture more clearly than ornament.',
      ],
    },
  ];

  const LOOKS = [
    {
      id: 'look-01',
      code: 'LOOK 01 / S26-A4',
      lot: 'DYE LOT #F4510B',
      category: 'Tailoring Study',
      title: 'Pleated Column',
      desc: 'High-twist merino pressed into uniform vertical channels over a tubular fine-gauge base. Unlined shoulders preserve an unbroken line from collar to trouser hem.',
      specs: [
        { label: 'Fabric weight', value: '285 GSM', primary: true },
        { label: 'Drape index', value: '0.62 structured' },
        { label: 'Mill origin', value: 'Biella, Italy' },
        { label: 'Fiber blend', value: '100% Virgin Merino' },
        { label: 'Construction', value: 'Knife-pleat, unlined' },
        { label: 'Silhouette', value: 'Straight high-waist' },
      ],
      chips: [
        { name: 'Burnt Orange', hex: '#F4510B' },
        { name: 'Charcoal Slate', hex: '#263134' },
        { name: 'Warm Ivory', hex: '#F3F0EB' },
      ],
      swatchSvg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="300" fill="#1B2326"/>
        <g fill="#F4510B">
          <rect x="28" y="0" width="22" height="300"/>
          <rect x="66" y="0" width="22" height="300"/>
          <rect x="104" y="0" width="22" height="300"/>
          <rect x="142" y="0" width="22" height="300"/>
          <rect x="180" y="0" width="22" height="300"/>
          <rect x="218" y="0" width="22" height="300"/>
          <rect x="256" y="0" width="22" height="300"/>
          <rect x="294" y="0" width="22" height="300"/>
          <rect x="332" y="0" width="22" height="300"/>
        </g>
        <rect x="60" y="42" width="280" height="216" fill="none" stroke="#F3F0EB" stroke-width="2.5"/>
        <rect x="92" y="106" width="52" height="44" fill="#1B2326" stroke="#F4510B" stroke-width="2"/>
        <rect x="92" y="156" width="52" height="44" fill="#1B2326" stroke="#F4510B" stroke-width="2"/>
      </svg>`,
    },
    {
      id: 'look-02',
      code: 'LOOK 02 / S26-B7',
      lot: 'DYE LOT #303B3B',
      category: 'Outerwear Study',
      title: 'Belted Trench',
      desc: 'Tightly woven double-warp cotton gabardine treated with dry wax rather than glossy coating. Deep storm pleats swing open on stride and anchor cleanly under a flat leather buckle.',
      specs: [
        { label: 'Fabric weight', value: '340 GSM', primary: true },
        { label: 'Drape index', value: '0.78 architectural' },
        { label: 'Mill origin', value: 'Guimarães, Portugal' },
        { label: 'Fiber blend', value: '100% Organic Cotton' },
        { label: 'Construction', value: 'Raglan, taped seams' },
        { label: 'Silhouette', value: 'Full calf length' },
      ],
      chips: [
        { name: 'Field Charcoal', hex: '#303B3B' },
        { name: 'Signal Orange', hex: '#F4510B' },
        { name: 'Rag Ivory', hex: '#F3F0EB' },
      ],
      swatchSvg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="twill" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="24" height="24" fill="#263134"/>
            <rect x="0" y="0" width="8" height="24" fill="#364345"/>
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#twill)"/>
        <rect x="220" y="0" width="180" height="120" fill="#F4510B"/>
        <rect x="0" y="180" width="140" height="120" fill="#F3F0EB"/>
        <rect x="52" y="38" width="296" height="224" fill="none" stroke="#F3F0EB" stroke-width="2.5"/>
        <line x1="52" y1="150" x2="348" y2="150" stroke="#F4510B" stroke-width="3"/>
      </svg>`,
    },
    {
      id: 'look-03',
      code: 'LOOK 03 / S26-C2',
      lot: 'DYE LOT #E6E0D6',
      category: 'Knitwear Study',
      title: 'Monolith Knit',
      desc: 'Five-gauge combed fisherman rib knitted in a single seamless tube. Extended turtleneck height folds once cleanly without collapsing across the collarbone.',
      specs: [
        { label: 'Fabric weight', value: '410 GSM', primary: true },
        { label: 'Drape index', value: '0.54 lofty' },
        { label: 'Mill origin', value: 'Hawick, Scotland' },
        { label: 'Fiber blend', value: '100% Combed Lambswool' },
        { label: 'Construction', value: 'Whole-garment rib' },
        { label: 'Silhouette', value: 'Boxy dropped shoulder' },
      ],
      chips: [
        { name: 'Chalk Ivory', hex: '#F3F0EB' },
        { name: 'Deep Charcoal', hex: '#1B2326' },
        { name: 'Kiln Orange', hex: '#D14206' },
      ],
      swatchSvg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="300" fill="#F3F0EB"/>
        <g stroke="#263134" stroke-width="6">
          <line x1="32" y1="0" x2="32" y2="300"/>
          <line x1="56" y1="0" x2="56" y2="300"/>
          <line x1="80" y1="0" x2="80" y2="300"/>
          <line x1="104" y1="0" x2="104" y2="300"/>
          <line x1="128" y1="0" x2="128" y2="300"/>
          <line x1="152" y1="0" x2="152" y2="300"/>
          <line x1="176" y1="0" x2="176" y2="300"/>
          <line x1="200" y1="0" x2="200" y2="300"/>
          <line x1="224" y1="0" x2="224" y2="300"/>
          <line x1="248" y1="0" x2="248" y2="300"/>
          <line x1="272" y1="0" x2="272" y2="300"/>
          <line x1="296" y1="0" x2="296" y2="300"/>
          <line x1="320" y1="0" x2="320" y2="300"/>
          <line x1="344" y1="0" x2="344" y2="300"/>
          <line x1="368" y1="0" x2="368" y2="300"/>
        </g>
        <rect x="0" y="96" width="168" height="108" fill="#F4510B"/>
        <rect x="48" y="42" width="304" height="216" fill="none" stroke="#171819" stroke-width="3"/>
      </svg>`,
    },
  ];

  // State
  let activeCategory = 'All';
  let activeLookIndex = 0;
  let activeSlideIndex = 0;
  let currentReaderStory = null;
  let lastFocusedEl = null;

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = JSON.parse(raw || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function persistSaved(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }

  let savedItems = loadSaved();

  function isSaved(id) {
    return savedItems.some((item) => item.id === id);
  }

  function toggleSaved(entry) {
    if (isSaved(entry.id)) {
      savedItems = savedItems.filter((item) => item.id !== entry.id);
    } else {
      savedItems = [entry, ...savedItems];
    }
    persistSaved(savedItems);
    syncSavedUI();
  }

  function syncSavedUI() {
    const count = savedItems.length;
    const headerBadge = document.getElementById('header-saved-count');
    const footerCount = document.getElementById('footer-saved-count');
    headerBadge.textContent = String(count);
    headerBadge.hidden = count === 0;
    footerCount.textContent = String(count);

    // Sync story card toggles
    document.querySelectorAll('[data-save-story]').forEach((btn) => {
      const id = btn.getAttribute('data-save-story');
      const saved = isSaved(id);
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
      btn.textContent = saved ? 'Saved' : 'Save';
    });

    // Sync dossier save button
    const currentLook = LOOKS[activeLookIndex];
    const dossierBtn = document.getElementById('dossier-save-btn');
    const dossierLabel = document.getElementById('dossier-save-label');
    if (dossierBtn && dossierLabel) {
      const savedLook = isSaved(currentLook.id);
      dossierBtn.setAttribute('aria-pressed', String(savedLook));
      dossierLabel.textContent = savedLook ? 'Saved to list' : 'Save look to list';
    }

    // Sync modal save button
    const readerSaveBtn = document.getElementById('reader-save-btn');
    if (readerSaveBtn && currentReaderStory) {
      const savedStory = isSaved(currentReaderStory.id);
      readerSaveBtn.setAttribute('aria-pressed', String(savedStory));
      readerSaveBtn.textContent = savedStory ? 'Saved in list' : 'Save to list';
    }

    renderSavedDrawer();
  }

  function renderSavedDrawer() {
    const body = document.getElementById('saved-list-body');
    const clearBtn = document.getElementById('clear-saved-btn');
    if (savedItems.length === 0) {
      body.innerHTML = `<p class="saved-empty">Your reading list is empty. Save essays from Issue 14 or silhouettes from the Runway Dossier to keep them here.</p>`;
      clearBtn.hidden = true;
      return;
    }

    clearBtn.hidden = false;
    body.innerHTML = savedItems
      .map(
        (item) => `
        <article class="saved-item">
          <div>
            <p class="saved-item-type">${escapeHtml(item.kind)} · ${escapeHtml(item.code)}</p>
            <h4 class="saved-item-title">${escapeHtml(item.title)}</h4>
            <p class="saved-item-meta">${escapeHtml(item.meta)}</p>
          </div>
          <button type="button" class="saved-remove-btn" data-remove-id="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.title)}">Remove</button>
        </article>`
      )
      .join('');

    body.querySelectorAll('[data-remove-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-remove-id');
        savedItems = savedItems.filter((item) => item.id !== id);
        persistSaved(savedItems);
        syncSavedUI();
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  // Hero cover switcher
  const heroEl = document.getElementById('hero');
  const heroKicker = document.getElementById('hero-kicker');
  const heroTitle = document.getElementById('hero-title');
  const heroLead = document.getElementById('hero-lead');
  const heroCtaSpan = document.querySelector('#hero-cta span');
  const heroSlideNote = document.getElementById('hero-slide-note');
  const heroDots = [...document.querySelectorAll('.hero-dot')];

  function setHeroSlide(index) {
    activeSlideIndex = index;
    const slide = COVER_SLIDES[index];
    heroEl.classList.add('is-swapping');
    heroEl.setAttribute('data-cover', String(index));

    heroDots.forEach((dot, i) => {
      const selected = i === index;
      dot.classList.toggle('is-active', selected);
      dot.setAttribute('aria-selected', String(selected));
    });

    window.setTimeout(() => {
      heroKicker.textContent = slide.kicker;
      heroTitle.innerHTML = `<span class="hero-line">${escapeHtml(slide.lines[0])}</span><span class="hero-line">${escapeHtml(slide.lines[1])}</span>`;
      heroLead.textContent = slide.lead;
      heroCtaSpan.textContent = slide.cta;
      heroSlideNote.innerHTML = `<span class="mono-num">${escapeHtml(slide.code)}</span><span>${escapeHtml(slide.note)}</span>`;
      heroEl.classList.remove('is-swapping');
    }, 150);
  }

  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      setHeroSlide(Number(dot.getAttribute('data-slide')));
    });
    dot.addEventListener('keydown', (e) => {
      const idx = Number(dot.getAttribute('data-slide'));
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = (idx + 1) % COVER_SLIDES.length;
        heroDots[next].focus();
        setHeroSlide(next);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = (idx - 1 + COVER_SLIDES.length) % COVER_SLIDES.length;
        heroDots[prev].focus();
        setHeroSlide(prev);
      }
    });
  });

  // Render Editorial Index
  const gridEl = document.getElementById('editorial-grid');
  const countLabel = document.getElementById('story-count-label');
  const clearFilterBtn = document.getElementById('clear-filter-btn');
  const emptyEl = document.getElementById('index-empty');

  function renderStories() {
    const filtered =
      activeCategory === 'All'
        ? STORIES
        : STORIES.filter((story) => story.category === activeCategory);

    const total = String(STORIES.length).padStart(2, '0');
    const shown = String(filtered.length).padStart(2, '0');
    countLabel.innerHTML = `Showing <span class="mono-num">${shown}</span> of <span class="mono-num">${total}</span> entries`;
    clearFilterBtn.hidden = activeCategory === 'All';

    if (filtered.length === 0) {
      gridEl.hidden = true;
      emptyEl.hidden = false;
      return;
    }

    gridEl.hidden = false;
    emptyEl.hidden = true;

    gridEl.innerHTML = filtered
      .map((story) => {
        const saved = isSaved(story.id);
        return `
          <article class="story-card reveal is-visible">
            <div class="story-swatch" aria-hidden="true">${story.swatchSvg}</div>
            <div class="story-body">
              <div class="story-meta-row">
                <span class="story-tag">${escapeHtml(story.code)}</span>
                <span class="story-cat">${escapeHtml(story.category)}</span>
              </div>
              <h3 class="story-title">${escapeHtml(story.title)}</h3>
              <p class="story-deck">${escapeHtml(story.deck)}</p>
              <div class="story-footer">
                <span class="story-byline">${escapeHtml(story.author)} · <span class="mono-num">${escapeHtml(story.readTime)}</span></span>
                <div class="story-actions">
                  <button type="button" class="story-read-btn" data-read-story="${escapeHtml(story.id)}">Read excerpt</button>
                  <button type="button" class="save-toggle-btn ${saved ? 'is-saved' : ''}" data-save-story="${escapeHtml(story.id)}" aria-pressed="${saved}">${saved ? 'Saved' : 'Save'}</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    gridEl.querySelectorAll('[data-save-story]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const story = STORIES.find((s) => s.id === btn.getAttribute('data-save-story'));
        if (!story) return;
        toggleSaved({
          id: story.id,
          kind: 'Essay',
          code: story.code,
          title: story.title,
          meta: `${story.author} · ${story.readTime}`,
        });
      });
    });

    gridEl.querySelectorAll('[data-read-story]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const story = STORIES.find((s) => s.id === btn.getAttribute('data-read-story'));
        if (story) openReaderModal(story);
      });
    });
  }

  const filterTabs = [...document.querySelectorAll('.filter-tab')];
  function setCategory(cat) {
    activeCategory = cat;
    filterTabs.forEach((tab) => {
      const selected = tab.getAttribute('data-category') === cat;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
    renderStories();
  }

  filterTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => setCategory(tab.getAttribute('data-category')));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = filterTabs[(idx + 1) % filterTabs.length];
        next.focus();
        setCategory(next.getAttribute('data-category'));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = filterTabs[(idx - 1 + filterTabs.length) % filterTabs.length];
        prev.focus();
        setCategory(prev.getAttribute('data-category'));
      } else if (e.key === 'Home') {
        e.preventDefault();
        filterTabs[0].focus();
        setCategory(filterTabs[0].getAttribute('data-category'));
      } else if (e.key === 'End') {
        e.preventDefault();
        const last = filterTabs[filterTabs.length - 1];
        last.focus();
        setCategory(last.getAttribute('data-category'));
      }
    });
  });

  clearFilterBtn.addEventListener('click', () => setCategory('All'));
  document.getElementById('empty-reset-btn').addEventListener('click', () => setCategory('All'));

  // Nav filter deep links
  document.querySelectorAll('[data-filter-link]').forEach((link) => {
    link.addEventListener('click', () => {
      const cat = link.getAttribute('data-filter-link');
      setCategory(cat);
      closeAllOverlays();
    });
  });

  // Runway Dossier Switcher
  const lookTabs = [...document.querySelectorAll('.look-tab')];
  function renderLook(idx) {
    activeLookIndex = idx;
    const look = LOOKS[idx];
    lookTabs.forEach((tab, i) => {
      const selected = i === idx;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });

    document.getElementById('dossier-swatch').innerHTML = look.swatchSvg;
    document.getElementById('dossier-code').textContent = look.code;
    document.getElementById('dossier-lot').textContent = look.lot;
    document.getElementById('dossier-category').textContent = look.category;
    document.getElementById('dossier-title').textContent = look.title;
    document.getElementById('dossier-desc').textContent = look.desc;

    document.getElementById('dossier-chips').innerHTML = look.chips
      .map(
        (c) => `
        <div class="dye-chip">
          <span class="dye-dot" style="background:${escapeHtml(c.hex)}" aria-hidden="true"></span>
          <div class="dye-info">
            <span class="dye-name">${escapeHtml(c.name)}</span>
            <span class="dye-hex">${escapeHtml(c.hex)}</span>
          </div>
        </div>`
      )
      .join('');

    document.getElementById('dossier-specs').innerHTML = look.specs
      .map(
        (s) => `
        <div class="spec-cell ${s.primary ? 'is-primary' : ''}">
          <dt>${escapeHtml(s.label)}</dt>
          <dd>${escapeHtml(s.value)}</dd>
        </div>`
      )
      .join('');

    syncSavedUI();
  }

  lookTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => renderLook(idx));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = (idx + 1) % LOOKS.length;
        lookTabs[next].focus();
        renderLook(next);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = (idx - 1 + LOOKS.length) % LOOKS.length;
        lookTabs[prev].focus();
        renderLook(prev);
      }
    });
  });

  document.getElementById('dossier-save-btn').addEventListener('click', () => {
    const look = LOOKS[activeLookIndex];
    toggleSaved({
      id: look.id,
      kind: 'Dossier',
      code: look.code.split(' / ')[0],
      title: look.title,
      meta: `${look.specs[0].value} · ${look.specs[2].value}`,
    });
  });

  // Print Edition Dispatch Form Validation
  const form = document.getElementById('dispatch-form');
  const confirmPanel = document.getElementById('dispatch-confirm');
  const nameInput = document.getElementById('sub-name');
  const emailInput = document.getElementById('sub-email');
  const citySelect = document.getElementById('sub-city');

  function setFieldError(input, errId, msg) {
    const el = document.getElementById(errId);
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

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const city = citySelect.value.trim();

    let firstInvalid = null;

    if (name.length < 2) {
      setFieldError(nameInput, 'err-name', 'Enter your full name.');
      firstInvalid = firstInvalid || nameInput;
    } else {
      setFieldError(nameInput, 'err-name', '');
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setFieldError(emailInput, 'err-email', 'Enter a valid email address.');
      firstInvalid = firstInvalid || emailInput;
    } else {
      setFieldError(emailInput, 'err-email', '');
    }

    if (!city) {
      setFieldError(citySelect, 'err-city', 'Choose a delivery city.');
      firstInvalid = firstInvalid || citySelect;
    } else {
      setFieldError(citySelect, 'err-city', '');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const refNum = 100 + ((name.length * 37 + email.length * 13) % 899);
    document.getElementById('confirm-ref').textContent = `REF SE-14-${refNum}`;
    document.getElementById('confirm-body').textContent = `${name}, Issue 14 is held for ${city} dispatch. Confirmation details are mapped to ${email}.`;
    form.hidden = true;
    confirmPanel.hidden = false;
    document.getElementById('dispatch-reset-btn').focus();
  });

  document.getElementById('dispatch-reset-btn').addEventListener('click', () => {
    form.reset();
    setFieldError(nameInput, 'err-name', '');
    setFieldError(emailInput, 'err-email', '');
    setFieldError(citySelect, 'err-city', '');
    confirmPanel.hidden = true;
    form.hidden = false;
    nameInput.focus();
  });

  // Overlays / Drawers / Search / Modal
  const backdrop = document.getElementById('drawer-backdrop');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const savedDrawer = document.getElementById('saved-drawer');
  const searchOverlay = document.getElementById('search-overlay');
  const readerModal = document.getElementById('reader-modal');
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const savedOpenBtn = document.getElementById('saved-open-btn');
  const searchOpenBtn = document.getElementById('search-open-btn');

  function closeAllOverlays() {
    backdrop.hidden = true;
    mobileDrawer.hidden = true;
    savedDrawer.hidden = true;
    searchOverlay.hidden = true;
    readerModal.hidden = true;
    menuOpenBtn.setAttribute('aria-expanded', 'false');
    savedOpenBtn.setAttribute('aria-expanded', 'false');
    searchOpenBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function openMobileDrawer() {
    closeAllOverlays();
    lastFocusedEl = document.activeElement;
    backdrop.hidden = false;
    mobileDrawer.hidden = false;
    menuOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    document.getElementById('menu-close-btn').focus();
  }

  function openSavedDrawer() {
    closeAllOverlays();
    lastFocusedEl = document.activeElement;
    backdrop.hidden = false;
    savedDrawer.hidden = false;
    savedOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    document.getElementById('saved-close-btn').focus();
  }

  function openSearchOverlay() {
    closeAllOverlays();
    lastFocusedEl = document.activeElement;
    searchOverlay.hidden = false;
    searchOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const input = document.getElementById('search-input');
    input.value = '';
    renderSearchResults('');
    input.focus();
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const hits = STORIES.filter(
      (s) =>
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.deck.toLowerCase().includes(q) ||
        s.author.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    );
    const out = document.getElementById('search-results');
    if (hits.length === 0) {
      out.innerHTML = `<p class="search-empty">No Issue 14 stories match "${escapeHtml(query)}".</p>`;
      return;
    }
    out.innerHTML = hits
      .map(
        (s) => `
        <button type="button" class="search-hit" data-search-story="${escapeHtml(s.id)}">
          <span>
            <span class="search-hit-title">${escapeHtml(s.title)}</span>
            <span class="search-hit-meta">${escapeHtml(s.code)} · ${escapeHtml(s.category)} · ${escapeHtml(s.author)}</span>
          </span>
          <span class="mono-num">${escapeHtml(s.readTime)}</span>
        </button>`
      )
      .join('');
    out.querySelectorAll('[data-search-story]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const story = STORIES.find((s) => s.id === btn.getAttribute('data-search-story'));
        if (story) {
          openReaderModal(story);
        }
      });
    });
  }

  function openReaderModal(story) {
    closeAllOverlays();
    currentReaderStory = story;
    lastFocusedEl = document.activeElement;
    document.getElementById('reader-meta').textContent = `${story.code} · ${story.category}`;
    document.getElementById('reader-swatch').innerHTML = story.swatchSvg;
    document.getElementById('reader-title').textContent = story.title;
    document.getElementById('reader-byline').textContent = `${story.author} · ${story.readTime}`;
    document.getElementById('reader-copy').innerHTML = story.excerpt
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join('');
    readerModal.hidden = false;
    document.body.style.overflow = 'hidden';
    syncSavedUI();
    document.getElementById('reader-close-btn').focus();
  }

  menuOpenBtn.addEventListener('click', openMobileDrawer);
  savedOpenBtn.addEventListener('click', openSavedDrawer);
  searchOpenBtn.addEventListener('click', openSearchOverlay);
  document.getElementById('footer-saved-btn').addEventListener('click', openSavedDrawer);

  document.getElementById('menu-close-btn').addEventListener('click', closeAllOverlays);
  document.getElementById('saved-close-btn').addEventListener('click', closeAllOverlays);
  document.getElementById('search-close-btn').addEventListener('click', closeAllOverlays);
  document.getElementById('reader-close-btn').addEventListener('click', closeAllOverlays);
  document.getElementById('reader-done-btn').addEventListener('click', closeAllOverlays);
  document.getElementById('saved-browse-link').addEventListener('click', closeAllOverlays);
  backdrop.addEventListener('click', closeAllOverlays);

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeAllOverlays();
  });
  readerModal.addEventListener('click', (e) => {
    if (e.target === readerModal) closeAllOverlays();
  });

  document.getElementById('search-input').addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  document.getElementById('clear-saved-btn').addEventListener('click', () => {
    savedItems = [];
    persistSaved(savedItems);
    syncSavedUI();
  });

  document.getElementById('reader-save-btn').addEventListener('click', () => {
    if (!currentReaderStory) return;
    toggleSaved({
      id: currentReaderStory.id,
      kind: 'Essay',
      code: currentReaderStory.code,
      title: currentReaderStory.title,
      meta: `${currentReaderStory.author} · ${currentReaderStory.readTime}`,
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!mobileDrawer.hidden || !savedDrawer.hidden || !searchOverlay.hidden || !readerModal.hidden) {
        closeAllOverlays();
      }
    }
  });

  // Mobile drawer link close
  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (!link.hasAttribute('data-filter-link')) closeAllOverlays();
    });
  });

  // Header scroll condensation
  const siteHeader = document.getElementById('site-header');
  function updateHeader() {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 28);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Initial render
  renderStories();
  renderLook(0);
  syncSavedUI();
})();
