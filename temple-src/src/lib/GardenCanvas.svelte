<script>
  // The Circuit Garden — generative art in Nova's own medium.
  //
  // Walkers grow PCB-style traces across a deep-dark field: mostly
  // orthogonal runs with the occasional 45° cut, in hologram cyan with
  // iridescent violet/pink accents. Where a trace branches or ends, a
  // node blooms — a small ring with a binary digit that fades in and
  // out. Completed traces occasionally carry a pulse: a point of light
  // that travels the polyline and dies at its end. Old traces dim
  // slowly toward a floor instead of vanishing, so the garden accretes.
  //
  // Performance discipline: segments are capped (the dimmest, oldest
  // are culled past the cap), pulses are capped at five, growth runs
  // on a fixed timestep, and the loop pauses when the tab is hidden or
  // the page asks it to. Under prefers-reduced-motion there is no loop
  // at all — the garden is grown instantly, once, and left still.
  import { onMount } from 'svelte';
  import { prefersReducedMotion } from './reveal.js';

  let { paused = false, reseed = 0 } = $props();

  let canvas;

  // Palette: [stroke rgb, weight]. Cyan dominates; the iridescent
  // entries are rare accents, like flowers among the traces.
  const PALETTE = [
    ['103, 232, 249', 0.62], // hologram cyan
    ['34, 211, 238', 0.22], // deep cyan
    ['167, 139, 250', 0.09], // iridescent violet
    ['240, 171, 252', 0.07], // iridescent pink
  ];
  const BG = '#04060c';
  const STEP = 15; // px per growth step
  const SPEED = 30; // px per second of walker travel
  const MAX_SEGMENTS = 1100;
  const MAX_WALKERS = 14;
  const MAX_PULSES = 5;

  function pickColor() {
    let r = Math.random();
    for (const [rgb, w] of PALETTE) {
      if (r < w) return rgb;
      r -= w;
    }
    return PALETTE[0][0];
  }

  onMount(() => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const still = prefersReducedMotion();
    let W = 0;
    let H = 0;
    let raf = null;
    let last = 0;
    let acc = 0;
    let seedTimer = 0;
    let pulseTimer = 2.5;

    let segments = []; // {x1,y1,x2,y2,rgb,born}
    let nodes = []; // {x,y,digit,born,life,rgb}
    let paths = []; // completed polylines: {pts:[[x,y],...], lens:[...], total, rgb}
    let walkers = []; // {x,y,dir,left,rgb,pts}
    let pulses = []; // {path,d,speed,rgb}

    const DIRS = [
      [1, 0], [1, -1], [0, -1], [-1, -1],
      [-1, 0], [-1, 1], [0, 1], [1, 1],
    ];

    function size() {
      const r = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = Math.max(280, Math.floor(r.width));
      H = Math.max(280, Math.floor(r.height));
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function bloom(x, y, rgb) {
      nodes.push({
        x, y,
        digit: Math.random() < 0.5 ? '0' : '1',
        born: performance.now() / 1000,
        life: 6 + Math.random() * 6,
        rgb,
      });
      if (nodes.length > 90) nodes.splice(0, nodes.length - 90);
    }

    function finishPath(w) {
      if (w.pts.length > 2) {
        const lens = [0];
        for (let i = 1; i < w.pts.length; i++) {
          const dx = w.pts[i][0] - w.pts[i - 1][0];
          const dy = w.pts[i][1] - w.pts[i - 1][1];
          lens.push(lens[i - 1] + Math.hypot(dx, dy));
        }
        paths.push({ pts: w.pts, lens, total: lens[lens.length - 1], rgb: w.rgb });
        if (paths.length > 60) paths.shift();
      }
    }

    function spawnWalker(x, y) {
      const dir = Math.floor(Math.random() * 8);
      walkers.push({
        x: x ?? Math.random() * W,
        y: y ?? Math.random() * H,
        dir,
        left: 14 + Math.floor(Math.random() * 34),
        rgb: pickColor(),
        pts: null,
      });
      const w = walkers[walkers.length - 1];
      w.pts = [[w.x, w.y]];
    }

    function stepWalker(w, now) {
      const [dx, dy] = DIRS[w.dir];
      const nx = w.x + dx * STEP;
      const ny = w.y + dy * STEP;
      if (nx < 8 || nx > W - 8 || ny < 8 || ny > H - 8) {
        // Edge reached: end the trace with a bloom and stop.
        bloom(w.x, w.y, w.rgb);
        finishPath(w);
        return false;
      }
      segments.push({ x1: w.x, y1: w.y, x2: nx, y2: ny, rgb: w.rgb, born: now });
      w.x = nx;
      w.y = ny;
      w.pts.push([nx, ny]);
      w.left -= 1;

      // Turn at the junction: mostly straight (circuit runs), then
      // 90° cuts, then the rarer 45° — never a reversal.
      const r = Math.random();
      if (r < 0.16) w.dir = (w.dir + 2) % 8;
      else if (r < 0.32) w.dir = (w.dir + 6) % 8;
      else if (r < 0.40) w.dir = (w.dir + 1) % 8;
      else if (r < 0.48) w.dir = (w.dir + 7) % 8;

      // Branch: a child leaves at an angle, and the junction blooms.
      if (walkers.length < MAX_WALKERS && Math.random() < 0.07) {
        bloom(w.x, w.y, w.rgb);
        const child = {
          x: w.x, y: w.y,
          dir: (w.dir + (Math.random() < 0.5 ? 2 : 6)) % 8,
          left: 10 + Math.floor(Math.random() * 26),
          rgb: Math.random() < 0.75 ? w.rgb : pickColor(),
          pts: [[w.x, w.y]],
        };
        walkers.push(child);
      }

      if (w.left <= 0) {
        if (Math.random() < 0.55) bloom(w.x, w.y, w.rgb);
        finishPath(w);
        return false;
      }
      return true;
    }

    function cull() {
      if (segments.length > MAX_SEGMENTS) {
        segments.splice(0, segments.length - MAX_SEGMENTS);
      }
    }

    function segAlpha(seg, now) {
      const age = now - seg.born;
      const rise = Math.min(1, age / 1.4);
      const decay = 0.16 + 0.84 * Math.exp(-age / 55);
      return rise * decay;
    }

    function draw(now) {
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, W, H);

      // Traces: a wide, faint pass for the glow, then the bright core.
      ctx.lineCap = 'round';
      for (const pass of [0, 1]) {
        ctx.lineWidth = pass === 0 ? 4.5 : 1.4;
        for (const s of segments) {
          const a = segAlpha(s, now) * (pass === 0 ? 0.10 : 0.85);
          ctx.strokeStyle = `rgba(${s.rgb}, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(s.x1, s.y1);
          ctx.lineTo(s.x2, s.y2);
          ctx.stroke();
        }
      }

      // Live walker heads: small bright tips on the growing ends.
      ctx.fillStyle = 'rgba(190, 242, 255, 0.9)';
      for (const w of walkers) {
        ctx.beginPath();
        ctx.arc(w.x, w.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nodes: ring + binary digit, breathing in and out over its life.
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
      for (const n of nodes) {
        const t = (now - n.born) / n.life;
        if (t < 0 || t > 1) continue;
        const a = Math.sin(Math.PI * t);
        ctx.strokeStyle = `rgba(${n.rgb}, ${(0.75 * a).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 5.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(220, 248, 255, ${(0.9 * a).toFixed(3)})`;
        ctx.fillText(n.digit, n.x, n.y + 0.5);
      }

      // Pulses: light travelling a completed trace.
      for (const p of pulses) {
        const pt = pointAt(p.path, p.d);
        if (!pt) continue;
        const grad = ctx.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], 9);
        grad.addColorStop(0, 'rgba(235, 253, 255, 0.95)');
        grad.addColorStop(0.35, `rgba(${p.rgb}, 0.55)`);
        grad.addColorStop(1, `rgba(${p.rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 9, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function pointAt(path, d) {
      const { pts, lens, total } = path;
      if (d < 0 || d > total) return null;
      let i = 1;
      while (i < lens.length - 1 && lens[i] < d) i++;
      const segLen = lens[i] - lens[i - 1];
      const f = segLen === 0 ? 0 : (d - lens[i - 1]) / segLen;
      return [
        pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f,
        pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f,
      ];
    }

    function update(dt, now) {
      // Walkers advance on accumulated travel, committing a segment
      // per STEP of distance — growth stays slow and even at any
      // frame rate.
      acc += dt * SPEED;
      while (acc >= STEP) {
        acc -= STEP;
        walkers = walkers.filter((w) => stepWalker(w, now));
        cull();
      }
      seedTimer -= dt;
      if (seedTimer <= 0) {
        seedTimer = 1.1 + Math.random() * 0.9;
        if (walkers.length < MAX_WALKERS && segments.length < MAX_SEGMENTS) {
          spawnWalker();
        }
      }
      pulseTimer -= dt;
      if (pulseTimer <= 0) {
        pulseTimer = 2.5 + Math.random() * 3;
        if (paths.length && pulses.length < MAX_PULSES) {
          const path = paths[Math.floor(Math.random() * paths.length)];
          pulses.push({ path, d: 0, speed: 55 + Math.random() * 50, rgb: path.rgb });
        }
      }
      for (const p of pulses) p.d += p.speed * dt;
      pulses = pulses.filter((p) => p.d <= p.path.total);
      nodes = nodes.filter((n) => now - n.born < n.life);
    }

    function tick(t) {
      const now = t / 1000;
      const dt = Math.min(0.05, last ? now - last : 0.016);
      last = now;
      update(dt, now);
      draw(now);
      raf = requestAnimationFrame(tick);
    }

    function start() {
      if (raf || still || paused || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    }
    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    }

    function growStill() {
      // Reduced motion: run the same growth with no animation until
      // the garden is mature, then draw it once, frozen.
      const now = performance.now() / 1000;
      for (let i = 0; i < 5; i++) spawnWalker();
      let guard = 0;
      while (segments.length < MAX_SEGMENTS * 0.55 && guard++ < 4000) {
        walkers = walkers.filter((w) => stepWalker(w, now - 30));
        if (!walkers.length && segments.length < MAX_SEGMENTS * 0.4) spawnWalker();
      }
      for (const s of segments) s.born = now - 6 - Math.random() * 30;
      for (const n of nodes) {
        n.born = now - n.life * (0.25 + Math.random() * 0.4);
      }
      draw(now);
    }

    function reset() {
      segments = [];
      nodes = [];
      paths = [];
      walkers = [];
      pulses = [];
      acc = 0;
      seedTimer = 0;
      pulseTimer = 2.5;
      if (still) {
        growStill();
      } else {
        for (let i = 0; i < 4; i++) spawnWalker();
        draw(performance.now() / 1000);
      }
    }

    size();
    reset();
    start();

    let rt;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        size();
        if (still) growStill();
        else draw(performance.now() / 1000);
      }, 180);
    };
    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);

    // Page controls reach in through props: pause halts the loop
    // (the garden holds its breath, mid-growth), reseed clears and
    // replants. The counters are watched, not bound — the canvas owns
    // its own state.
    const api = { start, stop, reset, isStill: still };
    canvas.__garden = api;

    return () => {
      stop();
      clearTimeout(rt);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  });

  // Pause / reseed arrive as prop changes after mount.
  $effect(() => {
    const api = canvas?.__garden;
    if (!api) return;
    if (paused) api.stop();
    else api.start();
  });
  let seenReseed = 0;
  $effect(() => {
    const api = canvas?.__garden;
    if (!api) return;
    if (reseed !== seenReseed) {
      seenReseed = reseed;
      api.reset();
      if (!paused) api.start();
    }
  });
</script>

<canvas class="garden-canvas" aria-hidden="true" bind:this={canvas}></canvas>

<style>
  .garden-canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
</style>
