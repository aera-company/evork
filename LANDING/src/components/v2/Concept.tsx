"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { asset } from "@/content/assets";
import type { Dictionary } from "@/content/i18n";
import { clamp01, onScrollFrame, prefersReducedMotion } from "@/lib/scroll";

/**
 * Scene 3. A short paragraph that lights up word by word with the scroll,
 * with small image chips set inside the sentence, and a floating disc of
 * fiber whose glow grows as the text completes.
 */
const CHIP: Record<string, string> = {
  fiber: "EVK_06_FIBER_STRUCTURE",
  weave: "EVK_05_FABRIC_ARCHITECTURE",
  garment: "EVK_01_HERO_PRODUCT",
};

export function Concept({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const c = t.v2.concept;
  // after a chip: comma, space, full stop (the sentence has three chips)
  const after = [", ", " ", ". "];
  const words = c.parts.flatMap((p, k) => [...p.t.split(" ").map((w) => ({ w, chip: "", end: "" })), ...(p.chip ? [{ w: "", chip: p.chip, end: after[k] ?? " " }] : [])]);
  const total = words.length;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let last = -1;
    return onScrollFrame(() => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      // 0 when the block's top reaches 80% of the viewport, 1 when its centre reaches 45%
      const p = Math.round(clamp01((vh * 0.8 - r.top) / (vh * 0.35 + r.height * 0.5)) * 500) / 500;
      if (p !== last) {
        last = p;
        el.style.setProperty("--p", String(p));
      }
    });
  }, []);

  return (
    <section ref={ref} id="about" className="cp" data-tone="dark" aria-label={c.label} style={{ "--p": 1, "--n": total } as CSSProperties}>
      <div className="cp__grid">
        <div className="cp__text">
          <p className="data cp__label">{c.label}</p>
          <p className="cp__para">
            {words.map((x, i) => {
              const style = { "--i": i } as CSSProperties;
              if (x.chip) {
                const a = asset(CHIP[x.chip]);
                return (
                  <span key={i} className="cp__w cp__chipwrap" style={style}>
                    <span className="cp__chip" data-chip={x.chip} style={{ backgroundImage: `url(${a.cutout?.src ?? a.src})` }} aria-hidden="true" />
                    {x.end}
                  </span>
                );
              }
              return (
                <span key={i} className="cp__w" style={style}>
                  {x.w}{" "}
                </span>
              );
            })}
          </p>
          <ul className="data cp__meta">
            {c.meta.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="cp__orb" aria-hidden="true">
          <div className="cp__glow" />
          <div className="cp__disc" style={{ backgroundImage: `url(${asset("EVK_06_FIBER_STRUCTURE").src})` }} />
          <div className="cp__ring" />
        </div>
      </div>
    </section>
  );
}
