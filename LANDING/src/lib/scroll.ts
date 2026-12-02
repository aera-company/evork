/**
 * One passive scroll listener + one rAF for the whole page.
 * Subscribers read layout and write styles straight to refs: no React state
 * on the scroll path (rule inherited from new-3d-landbase/CLAUDE.md).
 */
type Fn = () => void;
const subs = new Set<Fn>();
let ticking = false;
let bound = false;

function flush() {
  ticking = false;
  subs.forEach((fn) => fn());
}
function request() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(flush);
}

export function onScrollFrame(fn: Fn): () => void {
  subs.add(fn);
  if (!bound) {
    bound = true;
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
  }
  request();
  return () => {
    subs.delete(fn);
  };
}

export const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);
/** 0..1 progress of a tall section whose inner stage is pinned (sticky). */
export function pinProgress(el: HTMLElement): number {
  const r = el.getBoundingClientRect();
  const total = r.height - window.innerHeight;
  return total <= 0 ? 0 : clamp01(-r.top / total);
}
export const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeIn = (t: number) => t * t * t;

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
