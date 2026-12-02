"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { asset } from "@/content/assets";
import type { Dictionary, Locale } from "@/content/i18n";
import { slots, type Slot } from "@/content/slots";
import { prefersReducedMotion } from "@/lib/scroll";
import { FilmButton } from "./FilmButton";
import { LazyVideo } from "./LazyVideo";
import { SlotTag } from "./SlotTag";

/**
 * Scene 6. The three-band monogram assembles out of particles over a slow
 * macro of fiber. Canvas 2D, one rAF that only runs while the scene is on
 * screen; static frame with reduced motion.
 */
// the three bands of the E in the 78x100 monogram box: [y0, right edge at y0]
const BANDS: [number, number][] = [[0, 78], [38, 64], [76, 78]];
/** bone to signal orange as the particles settle (t from 0 to 1) */
const mix = (t: number) => {
  const k = Math.max(0, Math.min(1, (t - 0.55) / 0.45));
  return `rgb(${Math.round(248 + (255 - 248) * k)},${Math.round(246 + (107 - 246) * k)},${Math.round(241 + (24 - 241) * k)})`;
};
const inMark = (x: number, y: number) =>
  BANDS.some(([y0, xr]) => y >= y0 && y <= y0 + 24 && x >= 0 && x <= xr - ((y - y0) / 24) * 7.4);

export function Finale({ locale, t }: { locale: Locale; t: Dictionary }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const f = t.v2.finale;
  const loop: Slot = slots.finaleLoop;

  useEffect(() => {
    const cv = canvas.current!, sec = section.current!;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const still = prefersReducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type P = { hx: number; hy: number; x: number; y: number; s: number; ph: number; hot: boolean };
    let pts: P[] = [], w = 0, h = 0, raf = 0, visible = false, t0 = 0, mx = -9999, my = -9999;

    const build = () => {
      const r = cv.getBoundingClientRect();
      w = r.width;
      h = r.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const size = Math.min(h * 0.86, w * 0.5);          // monogram height in px
      const k = size / 100;
      const ox = w / 2 - (78 * k) / 2, oy = h / 2 - size / 2;
      const step = Math.max(5, Math.round(size / 44));
      pts = [];
      for (let y = 0; y <= size; y += step)
        for (let x = 0; x <= 78 * k; x += step) {
          if (!inMark(x / k, y / k)) continue;
          const a = Math.random() * Math.PI * 2, d = (0.4 + Math.random()) * Math.max(w, h) * 0.6;
          pts.push({ hx: ox + x, hy: oy + y, x: w / 2 + Math.cos(a) * d, y: h / 2 + Math.sin(a) * d, s: step * (0.4 + Math.random() * 0.12), ph: Math.random() * 6.28, hot: Math.random() < 0.12 });
        }
    };

    const draw = (now: number) => {
      const tt = (now - t0) / 1000;
      const gather = still ? 1 : Math.min(1, tt / 2.4);
      const g = 1 - Math.pow(1 - gather, 3);
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        let tx = p.hx + (still ? 0 : Math.sin(tt * 0.9 + p.ph) * 1.6);
        let ty = p.hy + (still ? 0 : Math.cos(tt * 0.7 + p.ph * 1.3) * 1.6);
        const dx = tx - mx, dy = ty - my, dist = dx * dx + dy * dy;
        if (dist < 14400) {
          const force = (1 - Math.sqrt(dist) / 120) * 26;
          const inv = 1 / (Math.sqrt(dist) || 1);
          tx += dx * inv * force;
          ty += dy * inv * force;
        }
        p.x += (tx - p.x) * (still ? 1 : 0.035 + g * 0.09);
        p.y += (ty - p.y) * (still ? 1 : 0.035 + g * 0.09);
        // the monogram arrives in bone and settles in signal orange; a few sparks stay light
        ctx.fillStyle = p.hot ? "rgba(248,246,241,0.9)" : mix(g);
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
      if (!still && visible) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      t0 = performance.now();
      raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        const was = visible;
        visible = e.isIntersecting;
        if (visible && !was) {
          build();
          start();
        } else if (!visible) cancelAnimationFrame(raf);
      },
      { threshold: 0.25 },
    );
    io.observe(sec);
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const onLeave = () => {
      mx = my = -9999;
    };
    const onResize = () => {
      if (!visible) return;
      build();
      if (still) requestAnimationFrame(draw);
    };
    sec.addEventListener("pointermove", onMove, { passive: true });
    sec.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      sec.removeEventListener("pointermove", onMove);
      sec.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section ref={section} className="fn" data-tone="dark" aria-label={f.line}>
      <div className="fn__back" aria-hidden="true">
        {loop.src ? (
          <LazyVideo src={loop.src} srcMobile={loop.srcMobile} poster={loop.poster} />
        ) : (
          <div className="fn__macro" style={{ backgroundImage: `url(${asset("EVK_06_FIBER_STRUCTURE").src})` }} />
        )}
        <div className="fn__veil" />
      </div>
      <canvas ref={canvas} className="fn__mark" aria-hidden="true" />
      <div className="fn__copy">
        <h2 className="display">{f.line}</h2>
        <p className="fn__sub">{f.sub}</p>
        <div className="fn__actions">
          <Link className="btn btn--solid" href={`/${locale}#contact`}>
            {f.cta}
          </Link>
          <FilmButton label={t.v2.hero.film} close={t.v2.hero.filmClose} src="/media/v2/teaser.mp4" srcMobile="/media/v2/teaser-vertical.mp4" poster="/media/v2/teaser-poster.webp" />
        </div>
      </div>
      <nav className="fn__links data" aria-label={f.catalog}>
        <Link href={`/${locale}/products`}>{f.catalog}</Link>
        <Link href={`/${locale}/products/evork-01`}>{f.product}</Link>
        <Link href={`/${locale}/v01`}>{f.archive}</Link>
      </nav>
      <SlotTag slot="finaleLoop" label={t.v2.slot.loop} pending={t.v2.slot.pending} className="fn__slot" />
    </section>
  );
}
