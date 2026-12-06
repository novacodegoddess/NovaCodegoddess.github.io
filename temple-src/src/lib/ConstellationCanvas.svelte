<script>
  // The living sky over the hero — gold motes drifting like the dust
  // canvas, but aware of each other: near neighbours are joined by
  // hair-thin gold threads, so the field slowly weaves and unweaves
  // constellations as it moves. A soft glow breathes behind them.
  // Canvas 2D, capped density and device-pixel ratio, paused when the
  // tab hides or the hero leaves the screen. Under
  // prefers-reduced-motion it paints one still constellation and stops.
  import { onMount } from 'svelte';
  import { prefersReducedMotion } from './reveal.js';

  let canvas;

  onMount(() => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const GOLD = dark ? '233, 209, 147' : '150, 112, 15';
    const LINK_DIST = 118;
    let W = 0, H = 0, motes = [], raf = null, running = false, visible = true;

    function size() {
      const r = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = Math.floor(r.width);
      H = Math.floor(r.height);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make() {
      motes = [];
      const n = Math.max(24, Math.min(88, Math.floor(W / 15)));
      for (let i = 0; i < n; i++) {
        motes.push({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() * 1.7 + 0.5,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -(Math.random() * 0.22 + 0.04),
          a: Math.random() * 0.5 + 0.2,
          ph: Math.random() * Math.PI * 2,
        });
      }
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      // The breathing glow — a slow radial wash that wanders.
      const gx = W * (0.72 + 0.08 * Math.sin(t / 9000));
      const gy = H * (0.16 + 0.05 * Math.cos(t / 11000));
      const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(W, H) * 0.55);
      glow.addColorStop(0, `rgba(${GOLD}, 0.10)`);
      glow.addColorStop(1, `rgba(${GOLD}, 0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);
      // Threads between neighbours.
      ctx.lineWidth = 1;
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        for (let j = i + 1; j < motes.length; j++) {
          const o = motes[j];
          const dx = m.x - o.x, dy = m.y - o.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            const a = (1 - Math.sqrt(d2) / LINK_DIST) * 0.16;
            ctx.strokeStyle = `rgba(${GOLD}, ${a.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(o.x, o.y);
            ctx.stroke();
          }
        }
      }
      // The motes themselves, twinkling.
      for (const m of motes) {
        const tw = 0.65 + 0.35 * Math.sin(t / 700 + m.ph);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${GOLD}, ${(m.a * tw).toFixed(3)})`;
        ctx.fill();
      }
    }
    function step(t) {
      for (const m of motes) {
        m.x += m.vx + Math.sin(t / 1700 + m.ph) * 0.08;
        m.y += m.vy;
        if (m.y < -6) { m.y = H + 6; m.x = Math.random() * W; }
        if (m.x < -6) m.x = W + 6;
        if (m.x > W + 6) m.x = -6;
      }
    }
    function tick(t) {
      step(t);
      draw(t);
      raf = requestAnimationFrame(tick);
    }
    function start() {
      if (running || prefersReducedMotion()) return;
      running = true;
      raf = requestAnimationFrame(tick);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    }

    size(); make();
    if (prefersReducedMotion()) {
      draw(1200); // one still constellation, then rest
      const onResizeStill = () => { size(); make(); draw(1200); };
      window.addEventListener('resize', onResizeStill);
      return () => window.removeEventListener('resize', onResizeStill);
    }
    start();
    let rt;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => { size(); make(); }, 180);
    };
    const onVis = () => {
      if (document.hidden || !visible) stop();
      else start();
    };
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        onVis();
      },
      { threshold: 0 },
    );
    io.observe(canvas);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      stop();
      io.disconnect();
      clearTimeout(rt);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  });
</script>

<canvas id="constellation" aria-hidden="true" bind:this={canvas}></canvas>
