(() => {
  'use strict';

  const DISPATCHES = [
    {
      plate: 'PLATE 01',
      kicker: 'NIGHT ARCHITECTURE / 12 MIN READ',
      title: 'Sodium Vapor and Brutalist Courtyards',
      author: 'By Lukas Brenner / Recorded 02:40 CET',
      paragraphs: [
        'Low-pressure sodium lamps emit an almost monochromatic 589-nanometer amber glow that collapses color nuance into sharp planes of shadow and concrete grain.',
        'Across post-war utility depots in Berlin-Mitte, sound architects repurposed turbine halls whose bare reinforced ribs decay low frequencies evenly across thirty-meter spans.'
      ],
      specs: [
        { label: 'Location', value: 'Berlin-Mitte' },
        { label: 'Spectrum', value: '589 nm Amber' },
        { label: 'Decay RT60', value: '2.4 sec' }
      ]
    },
    {
      plate: 'PLATE 02',
      kicker: 'SOUND SYSTEMS / 10 MIN READ',
      title: 'Horn-Loaded Cabinets at 28 Hertz',
      author: 'By Kenji Takahashi / Recorded 01:15 JST',
      paragraphs: [
        'Tucked down six concrete steps off Yasukuni-dori, twelve-layer Finnish birch horns fill a twenty-seat room with tactile sub-bass without driving tweeters into fatigue.',
        'Owners adjust crossover slopes by ear between pressings, favoring warm 1970s discrete transistors over modern Class-D switching amplifiers.'
      ],
      specs: [
        { label: 'Location', value: 'Shinjuku, Tokyo' },
        { label: 'Crossover', value: '28 Hz - 18 kHz' },
        { label: 'Wood Stock', value: '18 mm Birch' }
      ]
    },
    {
      plate: 'PLATE 03',
      kicker: 'VISUAL CULTURE / 08 MIN READ',
      title: 'Cyanotype Photograms Under Blacklight',
      author: 'By Mara Solberg / Recorded 23:50 GMT',
      paragraphs: [
        'Working directly on light-sensitive ferric paper in a windowless Deptford cellar, printmakers expose pressed nocturnal iris stems under ultraviolet tubes for eleven minutes.',
        'A second pass through a single-drum risograph layers fluorescent vermilion veins across the deep Prussian-blue contact silhouette.'
      ],
      specs: [
        { label: 'Location', value: 'Deptford, London' },
        { label: 'Exposure', value: '11 min UV-A' },
        { label: 'Overprint', value: 'Spot Vermilion' }
      ]
    },
    {
      plate: 'PLATE 04',
      kicker: 'LATE PRESS / 07 MIN READ',
      title: '03:00 AM Broadsheets and Night Editions',
      author: 'By Bram Vermeer / Recorded 03:05 CET',
      paragraphs: [
        'While commuter presses wrap morning dailies, three Rotterdam collectives ink single-fold broadsheets tracking dockyard gigs, radio schedules, and essays.',
        'Printed in runs of 400 on uncoated newsprint, copies reach coffee counters and late-shift bakeries before sunrise.'
      ],
      specs: [
        { label: 'Location', value: 'Rotterdam' },
        { label: 'Print Run', value: '400 Copies' },
        { label: 'Press Time', value: '02:30 - 04:00' }
      ]
    },
    {
      plate: 'PLATE 05',
      kicker: 'SOUND SYSTEMS / 09 MIN READ',
      title: 'Cassette Delays in Abandoned Radio Booths',
      author: 'By Fiona MacLeod / Recorded 00:45 GMT',
      paragraphs: [
        'Using modified four-track chrome cassettes spliced into four-second physical loops, field artists capture harbor wind and transformer hum along the Clyde.',
        'Each pass degrades upper harmonics organically, leaving a velvet pulse suited to late-night broadcast beds.'
      ],
      specs: [
        { label: 'Location', value: 'Clydebank, Glasgow' },
        { label: 'Tape Speed', value: '3.75 ips' },
        { label: 'Loop Span', value: '4.2 sec' }
      ]
    },
    {
      plate: 'PLATE 06',
      kicker: 'VISUAL CULTURE / 11 MIN READ',
      title: 'Kinetic Type in Late-Night Cinema Trailers',
      author: 'By Claire Moreau / Recorded 01:55 CET',
      paragraphs: [
        'Between 1968 and 1984, repertory midnight houses commissioned condensed grotesque title cards inked directly onto 35mm leader.',
        'Tight letterspacing and stark black-on-red contrast turned lobby broadsheets into visual overtures before the projector struck.'
      ],
      specs: [
        { label: 'Location', value: 'Quartier Latin, Paris' },
        { label: 'Gauge', value: '35 mm Optical' },
        { label: 'Frame Rate', value: '24 fps' }
      ]
    }
  ];

  const TRACKS = [
    {
      title: '01 / Sub-Bass Concrete',
      meta: 'BERLIN / 55 HZ FUNDAMENTAL / 04:12',
      carrier: 55.0,
      harmonic: 110.0,
      cutoff: 340,
      drift: 0.18
    },
    {
      title: '02 / Sodium Vapor Rain',
      meta: 'TOKYO / 73.4 HZ FUNDAMENTAL / 06:48',
      carrier: 73.4,
      harmonic: 146.8,
      cutoff: 520,
      drift: 0.24
    },
    {
      title: '03 / Tape Loop Choir',
      meta: 'LONDON / 65.4 HZ FUNDAMENTAL / 05:15',
      carrier: 65.4,
      harmonic: 196.0,
      cutoff: 430,
      drift: 0.14
    },
    {
      title: '04 / Harbor Foghorn Study',
      meta: 'ROTTERDAM / 49.0 HZ FUNDAMENTAL / 07:04',
      carrier: 49.0,
      harmonic: 98.0,
      cutoff: 280,
      drift: 0.11
    }
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const announcer = document.getElementById('live-announcer');

  function announce(msg) {
    if (announcer) announcer.textContent = msg;
  }

  /* ---------------------------------------------------------
     1. Header Scroll Condensation
     --------------------------------------------------------- */
  const header = document.getElementById('site-header');
  function syncHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  /* ---------------------------------------------------------
     2. Navigation Drawer
     --------------------------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  let lastTrigger = null;

  function openDrawer() {
    if (!drawer || !drawerBackdrop) return;
    lastTrigger = document.activeElement;
    drawerBackdrop.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    drawer.classList.add('is-open');
    menuToggle?.setAttribute('aria-expanded', 'true');
    drawerClose?.focus();
  }

  function closeDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (lastTrigger instanceof HTMLElement) lastTrigger.focus();
  }

  menuToggle?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  /* ---------------------------------------------------------
     3. Scroll Reveals
     --------------------------------------------------------- */
  const revealEls = [...document.querySelectorAll('.reveal')];
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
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
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

})();
