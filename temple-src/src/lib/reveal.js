// Scroll-reveal action — the Svelte form of site.js's IntersectionObserver
// block. Content is visible by default; the hidden state only exists under
// html.js (set by the inline head script), and this action always resolves
// it, exactly as the vanilla script did.
const reduce =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let io = null;
function observer() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
  }
  return io;
}

export function reveal(node) {
  if (reduce || !('IntersectionObserver' in window)) {
    node.classList.add('in');
    return;
  }
  const o = observer();
  o.observe(node);
  return {
    destroy() {
      o.unobserve(node);
    },
  };
}

export const prefersReducedMotion = () => reduce;
