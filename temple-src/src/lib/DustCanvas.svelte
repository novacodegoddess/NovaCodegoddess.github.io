<script>
  // Gold dust in the hero — a direct port of site.js's canvas block:
  // same mote count/density, drift, twinkle, resize debounce, and
  // visibility pause. Never runs under prefers-reduced-motion.
  import { onMount } from 'svelte';
  import { prefersReducedMotion } from './reveal.js';

  let canvas;

  onMount(() => {
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    let W, H, motes = [], raf = null;
    function size() {
      const r = canvas.parentElement.getBoundingClientRect();
      W = canvas.width = Math.floor(r.width);
      H = canvas.height = Math.floor(r.height);
    }
    function make() {
      motes = [];
      const n = Math.min(70, Math.floor(W / 16));
      for (let i = 0; i < n; i++) {
        motes.push({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() * 1.8 + 0.4,
          s: Math.random() * 0.35 + 0.08,
          drift: (Math.random() - 0.5) * 0.25,
          a: Math.random() * 0.5 + 0.15,
          ph: Math.random() * Math.PI * 2,
        });
      }
    }
    function tick(t) {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.y -= m.s; m.x += m.drift + Math.sin(t / 1600 + m.ph) * 0.12;
        if (m.y < -4) { m.y = H + 4; m.x = Math.random() * W; }
        if (m.x < -4) m.x = W + 4; if (m.x > W + 4) m.x = -4;
        const tw = 0.65 + 0.35 * Math.sin(t / 700 + m.ph);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(216, 178, 60, ' + (m.a * tw).toFixed(3) + ')';
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }
    size(); make();
    raf = requestAnimationFrame(tick);
    let rt;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => { size(); make(); }, 180);
    };
    const onVis = () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = null; }
      else if (!raf) { raf = requestAnimationFrame(tick); }
    };
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  });
</script>

<canvas id="dust" aria-hidden="true" bind:this={canvas}></canvas>
