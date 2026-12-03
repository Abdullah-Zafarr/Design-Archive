(() => {
  const LAYERS = [
    {
      code: 'LAYER 01 / BREATHABILITY',
      title: 'Mono-Mesh Vapor Upper',
      desc: 'Single-piece engineered heather knit locks down the midfoot at 42 grams while venting heat on long threshold blocks.',
      ret: '84%',
      mass: '212 g',
      drop: '8 mm',
    },
    {
      code: 'LAYER 02 / STEP-IN RESPONSE',
      title: 'Nitrogen Pebax Top Bed',
      desc: 'Soft 38 A supercritical foam sits directly below the sockliner to cushion heel strikes before loading the plate.',
      ret: '86%',
      mass: '212 g',
      drop: '8 mm',
    },
    {
      code: 'LAYER 03 / PROPULSION',
      title: 'Electric Lime Carbon Spoon Plate',
      desc: 'Full-length 1.2 mm forked carbon-fiber chassis transfers vertical landing load into crisp forward toe-off.',
      ret: '89%',
      mass: '212 g',
      drop: '8 mm',
    },
    {
      code: 'LAYER 04 / STRUCTURAL STACK',
      title: 'Supercritical Heel Carrier',
      desc: 'Dual-density 38 mm heel geometry stabilizes late-marathon pronation when calf muscles fatigue.',
      ret: '82%',
      mass: '212 g',
      drop: '8 mm',
    },
    {
      code: 'LAYER 05 / TRACTION',
      title: 'Zoned Wet-Road Rubber',
      desc: '2.1 mm micro-siped rubber under the forefoot and lateral heel bites slick asphalt without deadening foam flex.',
      ret: '84%',
      mass: '212 g',
      drop: '8 mm',
    },
    {
      code: 'LAYER 06 / TRANSITION',
      title: 'Beveled Heel Crash Pad',
      desc: 'Rockered rear bevel smooths touchdown cadence into mid-stance across paces from 3:15/km to 5:00/km.',
      ret: '84%',
      mass: '212 g',
      drop: '8 mm',
    },
  ];

  const SLIDES = [
    { num: '01', eyebrow: 'NEW · STRATA 6', sub: 'Six layers of foam. 212 grams.' },
    { num: '02', eyebrow: 'CARBON · FORKED', sub: '84% measured energy return.' },
    { num: '03', eyebrow: 'STACK · 38 MM', sub: '8 mm drop for clean turnover.' },
    { num: '04', eyebrow: 'DROP · BATCH 06', sub: 'Men & women US 8 to 12.' },
  ];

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

  // Hero slide indicator
  let slideIdx = 0;
  const cycleBtn = document.getElementById('cycleSlideBtn');
  cycleBtn.addEventListener('click', () => {
    slideIdx = (slideIdx + 1) % SLIDES.length;
    const s = SLIDES[slideIdx];
    document.getElementById('slideNum').textContent = s.num;
    document.getElementById('heroEyebrow').textContent = s.eyebrow;
    document.getElementById('heroSub').textContent = s.sub;
  });

  // Layer explorer
  const layerBtns = document.querySelectorAll('.layer-btn');
  layerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = LAYERS[Number(btn.dataset.layer)];
      layerBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      document.getElementById('layerCode').textContent = data.code;
      document.getElementById('layerTitle').textContent = data.title;
      document.getElementById('layerDesc').textContent = data.desc;
      document.getElementById('layerReturn').textContent = data.ret;
      document.getElementById('layerMass').textContent = data.mass;
      document.getElementById('layerDrop').textContent = data.drop;
    });
  });

})();
