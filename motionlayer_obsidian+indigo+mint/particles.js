/**
 * Vesper 3D Particle Torus Engine
 * Perspective-projected ~5,000-point harmonic torus on HTML5 2D Canvas.
 * Renders synchronously on load and exposes window.vesperEngine.
 */
(function () {
  "use strict";

  const PALETTES = {
    "mint-indigo": {
      id: "mint-indigo",
      label: "Mint -> Indigo",
      stops: [
        [82, 242, 200],  // #52F2C8 mint crest
        [61, 168, 245],  // #3DA8F5 cerulean sides
        [117, 104, 255]  // #7568FF luminous indigo lower rim
      ],
      haze: "rgba(61, 148, 180, 0.24)"
    },
    "cyan-cobalt": {
      id: "cyan-cobalt",
      label: "Cyan -> Cobalt",
      stops: [
        [118, 247, 255], // #76F7FF luminous cyan
        [52, 144, 255],  // #3490FF cobalt mid
        [85, 88, 232]    // #5558E8 deep indigo
      ],
      haze: "rgba(52, 144, 255, 0.24)"
    },
    "glacier-violet": {
      id: "glacier-violet",
      label: "Glacier -> Violet",
      stops: [
        [176, 255, 234], // #B0FFEA glacier highlight
        [82, 242, 200],  // #52F2C8 mint mid
        [146, 107, 255]  // #926BFF soft violet rim
      ],
      haze: "rgba(82, 242, 200, 0.20)"
    }
  };

  const state = {
    turbulence: 1.0,
    damping: 0.08,
    density: 5000,
    palette: "mint-indigo",
    reducedMotion: false,
    fps: 60
  };

  const presence = {
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    velX: 0,
    velY: 0,
    lastClientX: null,
    lastClientY: null,
    lastMoveTime: 0,
    speed: 0,
    scrollRatio: 0,
    targetScroll: 0,
    dwellSeconds: 0,
    dwellStart: performance.now(),
    pointerInside: false
  };

  let canvas = null;
  let ctx = null;
  let width = 1440;
  let height = 900;
  let dpr = 1;

  // Typed arrays for fast zero-GC particle projection
  let count = 0;
  let uArr = new Float32Array(0);
  let vArr = new Float32Array(0);
  let jitterArr = new Float32Array(0);
  let projX = new Float32Array(0);
  let projY = new Float32Array(0);
  let projZ = new Float32Array(0);
  let projScale = new Float32Array(0);
  let projNormalZ = new Float32Array(0);
  let sortIndices = new Int32Array(0);

  // Ambient star specks
  const STAR_COUNT = 54;
  const stars = [];

  let rafId = 0;
  let time = 0;
  let lastFrameMs = performance.now();
  let fpsAccum = 0;
  let fpsFrames = 0;

  function clamp(val, min, max) {
    return val < min ? min : val > max ? max : val;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function buildLattice(targetDensity) {
    const safeDensity = clamp(Math.round(targetDensity), 1200, 8000);
    // Keep ~3.1:1 ratio between major ring segments and minor tube segments
    const nv = Math.max(18, Math.round(Math.sqrt(safeDensity / 3.1)));
    const nu = Math.max(48, Math.round(safeDensity / nv));
    count = nu * nv;

    uArr = new Float32Array(count);
    vArr = new Float32Array(count);
    jitterArr = new Float32Array(count * 2);
    projX = new Float32Array(count);
    projY = new Float32Array(count);
    projZ = new Float32Array(count);
    projScale = new Float32Array(count);
    projNormalZ = new Float32Array(count);
    sortIndices = new Int32Array(count);

    // Deterministic LCG so initial frame & density changes never flicker randomly
    let seed = 133742;
    function nextRand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    let idx = 0;
    for (let i = 0; i < nu; i++) {
      const uBase = (i / nu) * Math.PI * 2;
      for (let j = 0; j < nv; j++) {
        const vBase = (j / nv) * Math.PI * 2;
        uArr[idx] = uBase;
        vArr[idx] = vBase;
        jitterArr[idx * 2] = (nextRand() - 0.5) * 0.022;
        jitterArr[idx * 2 + 1] = (nextRand() - 0.5) * 0.022;
        sortIndices[idx] = idx;
        idx++;
      }
    }
    state.density = count;
  }

  function initStars() {
    stars.length = 0;
    let seed = 90817;
    function rand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    for (let i = 0; i < STAR_COUNT; i++) {
      const x = rand();
      const y = rand();
      // Bias stars away from dead-center torus core for cleaner contrast
      const dx = x - 0.5;
      const dy = y - 0.5;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const isHeroAccent = i % 11 === 0 && dist > 0.22;
      stars.push({
        x,
        y,
        r: isHeroAccent ? 1.55 : 0.65 + rand() * 0.75,
        alpha: isHeroAccent ? 0.82 : 0.14 + rand() * 0.34,
        phase: rand() * Math.PI * 2,
        tint: i % 3 === 0 ? "130, 224, 255" : i % 3 === 1 ? "82, 242, 200" : "215, 232, 255"
      });
    }
  }

  function resizeCanvas() {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    width = Math.max(320, Math.round(rect.width || window.innerWidth));
    height = Math.max(360, Math.round(rect.height || window.innerHeight));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function sampleGradient(t, paletteObj) {
    const stops = paletteObj.stops;
    const clamped = clamp(t, 0, 1);
    if (clamped < 0.5) {
      const k = clamped * 2;
      return [
        Math.round(lerp(stops[0][0], stops[1][0], k)),
        Math.round(lerp(stops[0][1], stops[1][1], k)),
        Math.round(lerp(stops[0][2], stops[1][2], k))
      ];
    }
    const k = (clamped - 0.5) * 2;
    return [
      Math.round(lerp(stops[1][0], stops[2][0], k)),
      Math.round(lerp(stops[1][1], stops[2][1], k)),
      Math.round(lerp(stops[1][2], stops[2][2], k))
    ];
  }

  function drawFrame(nowMs) {
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    const paletteObj = PALETTES[state.palette] || PALETTES["mint-indigo"];
    const isMobile = width < 700;

    // Subtle canvas-side ambient torus glow anchored around center
    const cx = width * 0.5;
    const cy = isMobile ? height * 0.435 : height * 0.465;
    const torusUnit = isMobile
      ? Math.min(width * 0.255, height * 0.155)
      : Math.min(width * 0.19, height * 0.262);

    const aura = ctx.createRadialGradient(cx, cy, torusUnit * 0.42, cx, cy, torusUnit * 2.65);
    aura.addColorStop(0, "rgba(61, 168, 245, 0.14)");
    aura.addColorStop(0.42, "rgba(85, 88, 232, 0.11)");
    aura.addColorStop(0.75, "rgba(61, 148, 180, 0.03)");
    aura.addColorStop(1, "rgba(3, 5, 8, 0)");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, width, height);

    // Ambient star specks (calm static-majority flicker)
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = state.reducedMotion
        ? 1
        : 0.72 + 0.28 * Math.sin(time * 0.75 + s.phase);
      ctx.fillStyle = `rgba(${s.tint}, ${(s.alpha * twinkle).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Damped presence transform
    const turb = state.turbulence;
    const tiltY = 0.12 + presence.curX * 0.26 + (state.reducedMotion ? 0 : Math.sin(time * 0.22) * 0.05);
    const tiltX = -0.14 - presence.curY * 0.22 + presence.scrollRatio * 0.32 + (state.reducedMotion ? 0 : Math.cos(time * 0.18) * 0.04);
    const rollZ = (state.reducedMotion ? 0 : time * 0.045) + presence.scrollRatio * 0.18;

    const cosY = Math.cos(tiltY);
    const sinY = Math.sin(tiltY);
    const cosX = Math.cos(tiltX);
    const sinX = Math.sin(tiltX);
    const cosZ = Math.cos(rollZ);
    const sinZ = Math.sin(rollZ);

    const R0 = 1.0;
    const r0 = 0.54;
    const camDist = 4.35;
    const fov = torusUnit * 2.75;
    const dwellRipple = state.reducedMotion ? 0 : Math.min(0.35, presence.dwellSeconds * 0.025);

    const pointerWorldX = presence.curX * 1.35;
    const pointerWorldY = presence.curY * 1.35;

    for (let i = 0; i < count; i++) {
      const u = uArr[i] + jitterArr[i * 2] * 0.45;
      const v = vArr[i] + jitterArr[i * 2 + 1] * 0.45;

      // Multi-harmonic smooth woven wave ridges matching d4_site.png
      const w1 = Math.sin(u * 12 + v * 3 + time * 0.72) * 0.044;
      const w2 = Math.cos(u * 8 - v * 2 + time * 0.46) * 0.036;
      const w3 = Math.sin(u * 16 + v * 4 - time * 0.92) * 0.022;
      const w4 = Math.cos(v * 5 + u * 3 + time * 0.34) * 0.018;

      const rTube = r0 + turb * (w1 + w2 + w3 + w4) + dwellRipple * 0.035 * Math.sin(u * 9 - time * 1.4);
      const RMain = R0 + turb * (Math.sin(u * 11 + v * 2 - time * 0.32) * 0.024 + Math.cos(u * 7 - v + time * 0.52) * 0.018);

      const cosU = Math.cos(u);
      const sinU = Math.sin(u);
      const cosV = Math.cos(v);
      const sinV = Math.sin(v);

      const ringR = RMain + rTube * cosV;
      let x = ringR * cosU;
      let y = ringR * sinU;
      let z = rTube * sinV;

      // Subtle localized pointer magnetic swell
      if (presence.pointerInside && !state.reducedMotion) {
        const dxp = x - pointerWorldX;
        const dyp = y - pointerWorldY;
        const d2 = dxp * dxp + dyp * dyp;
        if (d2 < 0.72) {
          const pull = (1 - d2 / 0.72) * 0.11 * turb;
          z += pull;
          x += dxp * pull * 0.35;
          y += dyp * pull * 0.35;
        }
      }

      // Rotate Z
      const xz = x * cosZ - y * sinZ;
      const yz = x * sinZ + y * cosZ;
      x = xz;
      y = yz;

      // Rotate Y
      const xy = x * cosY + z * sinY;
      const zy = -x * sinY + z * cosY;
      x = xy;
      z = zy;

      // Rotate X
      const yx = y * cosX - z * sinX;
      const zx = y * sinX + z * cosX;
      y = yx;
      z = zx;

      const persp = fov / (camDist - z);
      projX[i] = cx + x * persp;
      projY[i] = cy + y * persp;
      projZ[i] = z;
      projScale[i] = persp / fov;
      // Approximate normal z from tube vector for crest highlights
      projNormalZ[i] = sinV * cosX + cosV * sinY;
    }

    // Back-to-front depth sort
    sortIndices.sort((a, b) => projZ[a] - projZ[b]);

    const yMin = cy - torusUnit * 1.06;
    const ySpan = torusUnit * 2.12;

    for (let s = 0; s < count; s++) {
      const idx = sortIndices[s];
      const z = projZ[idx];
      // Normalize z roughly across [-1.15, +1.15]
      const depthNorm = clamp((z + 0.95) / 1.9, 0, 1);

      // Vertical gradient position inside torus bounds
      const gradT = clamp((projY[idx] - yMin) / ySpan, 0, 1);
      const rgb = sampleGradient(gradT, paletteObj);

      // Boost crest highlights cleanly on front-facing particles
      const crestBoost = clamp(projNormalZ[idx] * 0.5 + 0.5, 0, 1);
      const lum = 0.58 + depthNorm * 0.46 + crestBoost * 0.22;

      const rCol = Math.min(255, Math.round(rgb[0] * lum));
      const gCol = Math.min(255, Math.round(rgb[1] * lum));
      const bCol = Math.min(255, Math.round(rgb[2] * lum));

      const alpha = clamp(0.18 + Math.pow(depthNorm, 1.18) * 0.82, 0.18, 0.99);
      const dotR = (1.02 + depthNorm * 1.48) * (isMobile ? 0.84 : 1.16);

      ctx.fillStyle = `rgba(${rCol},${gCol},${bCol},${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(projX[idx], projY[idx], dotR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Track measured FPS
    fpsFrames++;
    fpsAccum += Math.max(1, nowMs - lastFrameMs);
    if (fpsAccum >= 500) {
      state.fps = Math.min(120, Math.round((fpsFrames * 1000) / fpsAccum));
      fpsFrames = 0;
      fpsAccum = 0;
    }
    lastFrameMs = nowMs;
  }

  function stepAnimation(nowMs) {
    // Damped spring toward pointer & scroll targets
    const damp = state.damping;
    presence.curX += (presence.targetX - presence.curX) * damp;
    presence.curY += (presence.targetY - presence.curY) * damp;
    presence.scrollRatio += (presence.targetScroll - presence.scrollRatio) * damp;
    presence.dwellSeconds = (nowMs - presence.dwellStart) / 1000;

    // Decay velocity when idle
    if (nowMs - presence.lastMoveTime > 90) {
      presence.speed *= 0.88;
      if (presence.speed < 0.5) presence.speed = 0;
    }

    time += 0.016;
    drawFrame(nowMs);

    if (!state.reducedMotion) {
      rafId = window.requestAnimationFrame(stepAnimation);
    } else {
      rafId = 0;
    }
  }

  function handlePointerMove(e) {
    const now = performance.now();
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;

    presence.targetX = clamp(nx, -1, 1);
    presence.targetY = clamp(ny, -1, 1);
    presence.pointerInside = true;

    if (presence.lastClientX !== null && presence.lastMoveTime > 0) {
      const dt = Math.max(0.008, (now - presence.lastMoveTime) / 1000);
      const dx = e.clientX - presence.lastClientX;
      const dy = e.clientY - presence.lastClientY;
      const instSpeed = Math.hypot(dx, dy) / dt;
      presence.speed = Math.round(lerp(presence.speed, Math.min(4800, instSpeed), 0.35));
    }
    presence.lastClientX = e.clientX;
    presence.lastClientY = e.clientY;
    presence.lastMoveTime = now;
  }

  function handlePointerLeave() {
    presence.pointerInside = false;
    presence.targetX = 0;
    presence.targetY = 0;
  }

  function handleScroll() {
    const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    presence.targetScroll = clamp(window.scrollY / docH, 0, 1);
  }

  function syncReducedMotion(mq) {
    state.reducedMotion = Boolean(mq && mq.matches);
    if (state.reducedMotion) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      drawFrame(performance.now());
    } else if (!rafId) {
      lastFrameMs = performance.now();
      rafId = window.requestAnimationFrame(stepAnimation);
    }
  }

  function initEngine() {
    canvas = document.getElementById("vesper-torus");
    if (!canvas) return;
    ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    state.reducedMotion = Boolean(mq && mq.matches);

    initStars();
    buildLattice(state.density);
    resizeCanvas();

    // Draw initial frame synchronously on load BEFORE first rAF tick
    drawFrame(performance.now());

    window.addEventListener("resize", () => {
      resizeCanvas();
      drawFrame(performance.now());
    }, { passive: true });

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    if (mq) {
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", syncReducedMotion);
      } else if (typeof mq.addListener === "function") {
        mq.addListener(syncReducedMotion);
      }
    }

    if (!state.reducedMotion) {
      rafId = window.requestAnimationFrame(stepAnimation);
    }
  }

  window.vesperEngine = {
    setTurbulence(val) {
      const n = Number(val);
      if (!Number.isNaN(n)) {
        state.turbulence = clamp(n, 0, 2.5);
        if (state.reducedMotion) drawFrame(performance.now());
      }
      return state.turbulence;
    },
    setDamping(val) {
      const n = Number(val);
      if (!Number.isNaN(n)) {
        state.damping = clamp(n, 0.01, 0.4);
      }
      return state.damping;
    },
    setDensity(val) {
      const n = Number(val);
      if (!Number.isNaN(n)) {
        buildLattice(n);
        drawFrame(performance.now());
      }
      return state.density;
    },
    setPalette(name) {
      if (PALETTES[name]) {
        state.palette = name;
        drawFrame(performance.now());
      }
      return state.palette;
    },
    getState() {
      return {
        turbulence: state.turbulence,
        damping: state.damping,
        density: state.density,
        palette: state.palette,
        reducedMotion: state.reducedMotion,
        fps: state.fps,
        presence: {
          x: presence.curX,
          y: presence.curY,
          speed: presence.speed,
          scroll: presence.scrollRatio,
          dwellSeconds: presence.dwellSeconds
        }
      };
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEngine);
  } else {
    initEngine();
  }
})();
