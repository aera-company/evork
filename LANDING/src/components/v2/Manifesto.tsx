"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { asset } from "@/content/assets";
import type { Dictionary, Locale } from "@/content/i18n";
import { easeIn, onScrollFrame, pinProgress, prefersReducedMotion, range } from "@/lib/scroll";
import { slots } from "@/content/slots";
import { LazyVideo } from "./LazyVideo";
import { SlotTag } from "./SlotTag";

/**
 * Scene 2. One sentence. A collage floats around it at different depths and
 * then flies past the camera, leaving the sentence alone on black.
 * Preview crops are used as small tiles only, capped at their native width.
 */
type Tile = { id: string; x: number; y: number; w: number; d: number; r: string; m?: boolean };
// x, y: centre of the tile in % of the stage. w: width in vw. d: depth (parallax and exit speed).
const TILES: Tile[] = [
  { id: "EVK_09_THE_HUMAN", x: 13, y: 22, w: 15, d: 0.7, r: "4 / 3", m: true },
  { id: "EVK_13_OFFSHORE_SCALE", x: 36, y: 12, w: 12, d: 1.3, r: "5 / 4" },
  { id: "EVK_05_FABRIC_ARCHITECTURE", x: 85, y: 19, w: 16, d: 1.0, r: "4 / 3", m: true },
  { id: "EVK_ALT_06_FRONT_WITH_BOOTS", x: 8, y: 66, w: 11, d: 1.5, r: "3 / 4" },
  { id: "EVK_06_FIBER_STRUCTURE", x: 93, y: 73, w: 9, d: 0.6, r: "1 / 1", m: true },
  { id: "EVK_11_MOVEMENT", x: 28, y: 86, w: 13, d: 0.9, r: "3 / 2", m: true },
  { id: "EVK_08_CONSTRUCTION_DETAIL", x: 64, y: 90, w: 10, d: 1.4, r: "1 / 1" },
  { id: "EVK_12_THE_TEAM", x: 79, y: 88, w: 14, d: 0.8, r: "4 / 3" },
  { id: "EVK_03_PRODUCT_REAR", x: 63, y: 9, w: 8, d: 1.7, r: "3 / 4" },
];
const CENTRE = ["EVK_01_HERO_PRODUCT", "EVK_05_FABRIC_ARCHITECTURE", "EVK_02_PRODUCT_PERSPECTIVE"];

export function Manifesto({ locale, t }: { locale: Locale; t: Dictionary }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const centre = useRef<HTMLDivElement>(null);
  const m = t.v2.manifesto;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const sec = section.current!, st = stage.current!, ce = centre.current!;
    const tiles = Array.from(st.querySelectorAll<HTMLElement>(".mf__tile"));
    let last = -1;
    return onScrollFrame(() => {
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight, vw = window.innerWidth;
      if (r.bottom < 0 || r.top > vh) return;
      // drift starts while the section is still entering, exit happens while pinned
      const enter = Math.min(1, Math.max(0, (vh - r.top) / vh));
      const p = pinProgress(sec);
      const key = enter + p;
      if (Math.abs(key - last) < 0.0005) return;
      last = key;
      const fly = easeIn(range(p, 0.3, 0.86));
      tiles.forEach((el, i) => {
        const c = TILES[i];
        const dx = ((c.x - 50) / 50) * fly * c.d * vw * 0.55;
        const dy = ((c.y - 50) / 50) * fly * c.d * vh * 0.6 + (1 - enter) * c.d * vh * 0.22 - p * c.d * vh * 0.06;
        el.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) scale(${(1 + fly * c.d * 1.1).toFixed(3)})`;
        el.style.opacity = String(1 - range(p, 0.5, 0.84));
      });
      const cf = range(p, 0.28, 0.6);
      ce.style.opacity = String(1 - cf);
      ce.style.transform = `translate(-50%,-50%) scale(${(1 + cf * 0.35).toFixed(3)})`;
      st.style.setProperty("--mf", p.toFixed(3));
    });
  }, []);

  return (
    <section ref={section} className="mf" data-tone="dark" aria-label={m.lines.join(" ")}>
      <div ref={stage} className="mf__sticky">
        <div ref={centre} className="mf__centre" aria-hidden="true">
          {slots.manifestoClip.clips?.length
            ? slots.manifestoClip.clips.map((src, i) => (
                <LazyVideo key={src} src={src} poster={asset(CENTRE[i % CENTRE.length]).src} style={{ animationDelay: `${i * 2.4}s` }} />
              ))
            : CENTRE.map((id, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={id} src={asset(id).src} alt="" loading="lazy" style={{ animationDelay: `${i * 2.4}s` }} />
              ))}
        </div>
        {TILES.map((c) => {
          const a = asset(c.id);
          return (
            <div
              key={c.id}
              className="mf__tile"
              data-mobile={c.m ? "true" : "false"}
              style={{ left: `${c.x}%`, top: `${c.y}%`, aspectRatio: c.r, "--w": c.w, "--max": `${a.width}px` } as CSSProperties}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.src} alt={a.alt[locale]} loading="lazy" decoding="async" />
            </div>
          );
        })}
        <h2 className="mf__line display">
          {m.lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </h2>
        <p className="data mf__note">{m.note}</p>
        <SlotTag slot="manifestoClip" label={t.v2.slot.clip} pending={t.v2.slot.pending} className="mf__slot" />
      </div>
    </section>
  );
}
