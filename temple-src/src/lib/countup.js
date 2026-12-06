// Count-up action for the numbers band. The prerendered markup already
// carries the final values (readable with no JS); on the client, when a
// value scrolls into view, its integer tokens count up from zero to the
// real figures — "2800 | 1163 | 1637 | 0/0/0" ticks every number at
// once, separators untouched. Non-numeric values (a commit hash) are
// left exactly as they stand. Under prefers-reduced-motion nothing
// animates: the true values simply are.
import { prefersReducedMotion } from './reveal.js';

const TOKEN = /\d+/g;

function zeroed(target) {
  return target.replace(TOKEN, (m) => '0'.repeat(m.length));
}
function atProgress(target, p) {
  return target.replace(TOKEN, (m) => {
    const v = Math.round(parseInt(m, 10) * p);
    return String(v).padStart(m.length, '0');
  });
}

export function countup(node, target) {
  let current = String(target);
  let done = false;
  let raf = null;

  function finish() {
    done = true;
    node.textContent = current;
  }

  if (prefersReducedMotion() || !('IntersectionObserver' in window) || !/\d/.test(current)) {
    return {
      update(next) {
        current = String(next);
        node.textContent = current;
      },
      destroy() {},
    };
  }

  node.textContent = zeroed(current);
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const DUR = 1400;
      const frame = (t) => {
        const p = Math.min(1, (t - t0) / DUR);
        const eased = 1 - Math.pow(1 - p, 3);
        node.textContent = atProgress(current, eased);
        if (p < 1) raf = requestAnimationFrame(frame);
        else finish();
      };
      raf = requestAnimationFrame(frame);
    },
    { threshold: 0.4 },
  );
  io.observe(node);

  return {
    update(next) {
      current = String(next);
      if (done) node.textContent = current;
    },
    destroy() {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    },
  };
}
