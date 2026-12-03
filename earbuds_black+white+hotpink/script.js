(() => {
  const MODES = {
    studio: {
      title: 'Studio Reference Curve',
      badge: '-46 dB Seal',
      desc: 'Linear sub-bass extension down to 20 Hz with controlled 3 kHz vocal presence for zero listener fatigue across 8-hour sessions.',
      driver: '11 mm Be',
      iso: '-46 dB',
      latency: '38 ms',
      codec: 'LDAC 24-bit',
      readout: '+1.5 dB @ 60 Hz',
      path: 'M40 165 C110 130, 170 120, 240 142 C310 162, 390 122, 460 112 C495 108, 520 125, 536 142',
    },
    anc: {
      title: 'Nocturne Hybrid ANC',
      badge: '48 kHz Sample',
      desc: 'Phase-inverted low-frequency attenuation locks onto cabin drone and subway rumble while preserving upper vocal sparkle.',
      driver: '11 mm Be',
      iso: '-48 dB',
      latency: '42 ms',
      codec: 'AAC / LDAC',
      readout: '+3.0 dB @ 45 Hz',
      path: 'M40 140 C105 102, 168 112, 240 146 C315 170, 392 130, 462 120 C495 116, 520 132, 536 150',
    },
    ambient: {
      title: 'Open Transparency Pass',
      badge: '0 ms Bleed',
      desc: 'Natural spatial pass-through mixes street awareness cleanly underneath acoustic tracks without metallic microphone hiss.',
      driver: '11 mm Be',
      iso: '-12 dB',
      latency: '18 ms',
      codec: 'LC3 Low-Lat',
      readout: '0.0 dB Flat',
      path: 'M40 156 C120 150, 200 148, 280 145 C360 142, 440 136, 536 144',
    },
  };

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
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

  // Acoustic tabs
  const tabs = document.querySelectorAll('.mode-tab');
  const curvePath = document.getElementById('curvePath');
  const curveArea = document.getElementById('curveArea');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const data = MODES[tab.dataset.mode];
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      document.getElementById('modeTitle').textContent = data.title;
      document.getElementById('modeBadge').textContent = data.badge;
      document.getElementById('modeDesc').textContent = data.desc;
      document.getElementById('metricDriver').textContent = data.driver;
      document.getElementById('metricIso').textContent = data.iso;
      document.getElementById('metricLatency').textContent = data.latency;
      document.getElementById('metricCodec').textContent = data.codec;
      document.getElementById('curveReadout').textContent = data.readout;
      curvePath.setAttribute('d', data.path);
      curveArea.setAttribute('d', `${data.path} L536 240 L40 240 Z`);
    });
  });

})();
