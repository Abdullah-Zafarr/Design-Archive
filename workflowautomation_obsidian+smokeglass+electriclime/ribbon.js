/**
 * Relay Volumetric Fiber-Optic Ribbon Canvas
 * Renders a layered lime-gold (#CCF646 / #879C67) silk ribbon sweeping
 * from top-right to a center-left parabolic loop and out bottom-right.
 * Renders frame 0 synchronously so static and headless captures show immediately.
 */
(() => {
  const canvas = document.getElementById('hero-ribbon');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionQuery.matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  let startTime = performance.now();
  let heroVisible = true;

  // Deterministic micro-specks so starfield stays consistent across frames
  const specks = Array.from({ length: 48 }, (_, i) => {
    const seed1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    const seed2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
    const seed3 = Math.sin(i * 419.2 + 97.1) * 43758.5453;
    return {
      x: seed1 - Math.floor(seed1),
      y: seed2 - Math.floor(seed2),
      r: 0.55 + (seed3 - Math.floor(seed3)) * 0.9,
      a: 0.14 + ((i * 19) % 10) * 0.03,
    };
  });

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    width = Math.max(320, Math.round(rect.width));
    height = Math.max(480, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function cubicPoint(p0, p1, p2, p3, t) {
    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;
    return {
      x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
      y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
    };
  }

  function render(timeSec) {
    if (!width || !height) return;

    ctx.clearRect(0, 0, width, height);

    // Subtle dark void dust specks
    ctx.save();
    for (let i = 0; i < specks.length; i++) {
      const s = specks[i];
      ctx.fillStyle = `rgba(226, 238, 210, ${s.a})`;
      ctx.beginPath();
      ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const isNarrow = width < 760;
    const apexX = isNarrow ? width * 0.62 : width * 0.405;
    const apexY = isNarrow ? height * 0.46 : height * 0.655;

    const driftA = reducedMotion ? 0 : Math.sin(timeSec * 0.42) * 8;
    const driftB = reducedMotion ? 0 : Math.cos(timeSec * 0.34) * 6;
    const driftC = reducedMotion ? 0 : Math.sin(timeSec * 0.26 + 1.1) * 10;

    // 1. Ambient atmospheric blooms anchoring the parabolic fold and upper-right entry
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    const apexBloom = ctx.createRadialGradient(
      apexX + 22,
      apexY,
      4,
      apexX + 22,
      apexY,
      Math.max(width, height) * (isNarrow ? 0.28 : 0.36)
    );
    apexBloom.addColorStop(0, isNarrow ? 'rgba(204, 246, 70, 0.18)' : 'rgba(244, 255, 204, 0.30)');
    apexBloom.addColorStop(0.18, isNarrow ? 'rgba(135, 156, 103, 0.12)' : 'rgba(204, 246, 70, 0.22)');
    apexBloom.addColorStop(0.45, 'rgba(135, 156, 103, 0.08)');
    apexBloom.addColorStop(1, 'rgba(9, 12, 8, 0)');
    ctx.fillStyle = apexBloom;
    ctx.fillRect(0, 0, width, height);

    const upperBloom = ctx.createRadialGradient(
      width * 0.88,
      height * 0.14,
      10,
      width * 0.82,
      height * 0.2,
      width * 0.45
    );
    upperBloom.addColorStop(0, 'rgba(135, 178, 165, 0.14)');
    upperBloom.addColorStop(0.45, 'rgba(135, 156, 103, 0.08)');
    upperBloom.addColorStop(1, 'rgba(9, 12, 8, 0)');
    ctx.fillStyle = upperBloom;
    ctx.fillRect(0, 0, width, height);

    // 2. Upper-right diagonal teal-sage silk veil entering behind navbar and glass card
    const veilStrands = 20;
    for (let i = 0; i < veilStrands; i++) {
      const n = i / (veilStrands - 1);
      const spread = (n - 0.5) * (isNarrow ? 90 : 210);
      const p0 = { x: width * 1.08, y: height * -0.02 + spread * 0.85 + driftC * 0.4 };
      const p1 = { x: width * 0.8, y: height * 0.24 + spread * 0.65 + driftB * 0.5 };
      const p2 = { x: width * 0.56, y: height * 0.44 + spread * 0.35 + driftA * 0.4 };
      const p3 = { x: apexX - 8 + spread * 0.12, y: apexY - 10 + spread * 0.1 };

      const hueMix = i % 3 === 0 ? '132, 188, 184' : '156, 186, 106';
      const alpha = (0.045 + Math.sin(n * Math.PI) * 0.055) * (isNarrow ? 0.5 : 1);

      ctx.strokeStyle = `rgba(${hueMix}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.6 + Math.sin(n * Math.PI) * 1.4;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
      ctx.stroke();
    }

    // 3. Primary parabolic fiber-optic silk fold: Top-Right -> Center-Left U-turn -> Bottom-Right
    const primaryCount = 34;
    for (let i = 0; i < primaryCount; i++) {
      const n = i / (primaryCount - 1);
      const offsetTop = (n - 0.5) * (isNarrow ? 80 : 185);
      const offsetLoop = (n - 0.5) * (isNarrow ? 18 : 38);
      const offsetBot = (n - 0.5) * (isNarrow ? 90 : 210);

      // Single continuous parabolic curve via smooth vertical tangent at (apexX, apexY)
      const u0 = { x: width * 1.07, y: height * 0.09 + offsetTop + driftB * 0.45 };
      const u1 = { x: width * 0.78, y: height * 0.22 + offsetTop * 0.72 + driftA * 0.4 };
      const u2 = { x: apexX + offsetLoop * 0.35, y: apexY - height * 0.16 + offsetLoop * 0.28 };
      const u3 = { x: apexX + offsetLoop * 0.28, y: apexY };

      const l1 = { x: apexX + offsetLoop * 0.35, y: apexY + height * 0.16 - offsetLoop * 0.28 };
      const l2 = { x: width * 0.64, y: height * 0.87 + offsetBot * 0.52 - driftA * 0.4 };
      const l3 = { x: width * 1.06, y: height * 0.99 + offsetBot * 0.82 - driftC * 0.4 };

      const centerWeight = Math.sin(n * Math.PI);
      const narrowMul = isNarrow ? 0.52 : 1;
      const grad = ctx.createLinearGradient(apexX - 40, apexY, width * 0.95, height * 0.32);
      grad.addColorStop(0, `rgba(242, 255, 198, ${((0.06 + centerWeight * 0.18) * narrowMul).toFixed(3)})`);
      grad.addColorStop(0.28, `rgba(204, 246, 70, ${((0.045 + centerWeight * 0.15) * narrowMul).toFixed(3)})`);
      grad.addColorStop(0.68, `rgba(135, 156, 103, ${((0.03 + centerWeight * 0.085) * narrowMul).toFixed(3)})`);
      grad.addColorStop(1, `rgba(116, 154, 146, ${((0.02 + centerWeight * 0.045) * narrowMul).toFixed(3)})`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.1 + centerWeight * 2.1;
      ctx.beginPath();
      ctx.moveTo(u0.x, u0.y);
      ctx.bezierCurveTo(u1.x, u1.y, u2.x, u2.y, u3.x, u3.y);
      ctx.bezierCurveTo(l1.x, l1.y, l2.x, l2.y, l3.x, l3.y);
      ctx.stroke();
    }

    // 4. Secondary tight high-intensity optical core filament at the hairpin bend
    const coreCount = 14;
    for (let i = 0; i < coreCount; i++) {
      const n = i / (coreCount - 1);
      const off = (n - 0.5) * (isNarrow ? 12 : 24);
      const c0 = { x: width * 0.98, y: height * 0.16 + off * 2.4 + driftB * 0.3 };
      const c1 = { x: width * 0.68, y: height * 0.34 + off * 1.3 };
      const c2 = { x: apexX + off * 0.25, y: apexY - height * 0.12 + off * 0.2 };
      const c3 = { x: apexX + off * 0.2, y: apexY };
      const c4 = { x: apexX + off * 0.25, y: apexY + height * 0.12 - off * 0.2 };
      const c5 = { x: width * 0.66, y: height * 0.89 + off * 1.6 };
      const c6 = { x: width * 1.02, y: height * 0.95 + off * 2.5 - driftA * 0.35 };

      const w = Math.sin(n * Math.PI);
      const narrowMul = isNarrow ? 0.5 : 1;
      const coreGrad = ctx.createRadialGradient(apexX + 10, apexY, 2, apexX + 10, apexY, width * 0.42);
      coreGrad.addColorStop(0, `rgba(252, 255, 224, ${((0.12 + w * 0.22) * narrowMul).toFixed(3)})`);
      coreGrad.addColorStop(0.25, `rgba(204, 246, 70, ${((0.08 + w * 0.15) * narrowMul).toFixed(3)})`);
      coreGrad.addColorStop(0.65, `rgba(135, 156, 103, ${((0.03 + w * 0.055) * narrowMul).toFixed(3)})`);
      coreGrad.addColorStop(1, 'rgba(135, 156, 103, 0)');

      ctx.strokeStyle = coreGrad;
      ctx.lineWidth = 0.9 + w * 1.4;
      ctx.beginPath();
      ctx.moveTo(c0.x, c0.y);
      ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, c3.x, c3.y);
      ctx.bezierCurveTo(c4.x, c4.y, c5.x, c5.y, c6.x, c6.y);
      ctx.stroke();
    }

    // 5. Smooth glowing crescent highlight hugging the exact apex curve without pinching
    const crestStart = cubicPoint(
      { x: width * 0.68, y: height * 0.34 },
      { x: apexX, y: apexY - height * 0.12 },
      { x: apexX, y: apexY },
      { x: apexX, y: apexY },
      0.58
    );
    const crestEnd = cubicPoint(
      { x: apexX, y: apexY },
      { x: apexX, y: apexY + height * 0.12 },
      { x: width * 0.66, y: height * 0.89 },
      { x: width * 1.02, y: height * 0.95 },
      0.42
    );

    const crestGrad = ctx.createRadialGradient(apexX, apexY, 2, apexX + 16, apexY, isNarrow ? 100 : 190);
    crestGrad.addColorStop(0, isNarrow ? 'rgba(244, 255, 208, 0.38)' : 'rgba(255, 255, 232, 0.66)');
    crestGrad.addColorStop(0.35, isNarrow ? 'rgba(204, 246, 70, 0.22)' : 'rgba(204, 246, 70, 0.38)');
    crestGrad.addColorStop(1, 'rgba(204, 246, 70, 0)');

    ctx.strokeStyle = crestGrad;
    ctx.lineWidth = isNarrow ? 2.4 : 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(crestStart.x, crestStart.y);
    ctx.quadraticCurveTo(apexX - 8, apexY, crestEnd.x, crestEnd.y);
    ctx.stroke();

    ctx.restore();
  }

  function loop(now) {
    if (reducedMotion || !heroVisible || document.hidden) {
      rafId = 0;
      return;
    }
    const elapsed = (now - startTime) / 1000;
    render(elapsed);
    rafId = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (reducedMotion || rafId || !heroVisible || document.hidden) return;
    rafId = requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  // Synchronous initial sizing & first frame so headless/initial paints never miss the ribbon
  resize();
  render(0);

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      render((performance.now() - startTime) / 1000);
    }, 80);
  });

  if ('IntersectionObserver' in window && canvas.parentElement) {
    const io = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
        if (heroVisible) {
          render((performance.now() - startTime) / 1000);
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas.parentElement);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else if (heroVisible) {
      render((performance.now() - startTime) / 1000);
      startLoop();
    }
  });

  motionQuery.addEventListener('change', (e) => {
    reducedMotion = e.matches;
    if (reducedMotion) {
      stopLoop();
      render(0);
    } else {
      startLoop();
    }
  });

  startLoop();
})();
