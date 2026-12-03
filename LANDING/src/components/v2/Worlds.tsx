"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { asset } from "@/content/assets";
import type { Dictionary, Locale } from "@/content/i18n";
import { slots, type SlotKey } from "@/content/slots";
import { easeOut, lerp, onScrollFrame, pinProgress, prefersReducedMotion, range } from "@/lib/scroll";
import { LazyVideo } from "./LazyVideo";
import { SlotTag } from "./SlotTag";

/**
 * Scene 4. Three work environments. The camera dives into each one: the
 * backdrop arrives oversized and settles, the garment stands in its light,
 * two cards and one line of text come up. Backdrops are authored CSS
 * atmospheres until the environment plates exist (slots V2_WORLD_*).
 */
type WorldId = "offshore" | "plant" | "extreme";
const WORLD: Record<WorldId, { slot: SlotKey; skin: string; line: string; ref: string }> = {
  offshore: { slot: "worldOffshore", skin: "", line: "EVK_19_TECHNICAL_OUTERWEAR", ref: "EVK_13_OFFSHORE_SCALE" },
  plant: { slot: "worldPlant", skin: "_navy", line: "EVK_17_TECHNICAL_SHIRTS", ref: "EVK_14_INDUSTRIAL_ARCHITECTURE" },
  extreme: { slot: "worldExtreme", skin: "_graphite", line: "EVK_18_PERFORMANCE_PANTS", ref: "EVK_15_EXTREME_CONDITIONS" },
};
const INTRO = 0.14; // share of the scroll spent on the title before the first dive

export function Worlds({ locale, t }: { locale: Locale; t: Dictionary }) {
  const section = useRef<HTMLElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const w = t.v2.worlds;
  const n = w.items.length;
  const base = asset("EVK_02_PRODUCT_PERSPECTIVE").cutout!.src.replace(".webp", "");

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const sec = section.current!, it = intro.current!;
    const layers = Array.from(sec.querySelectorAll<HTMLElement>(".wd__world"));
    const backs = layers.map((l) => l.querySelector<HTMLElement>(".wd__back")!);
    const suits = layers.map((l) => l.querySelector<HTMLElement>(".wd__suit")!);
    let last = -1, cur = -2;
    const span = (1 - INTRO) / n;
    return onScrollFrame(() => {
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const p = pinProgress(sec);
      if (Math.abs(p - last) < 0.0004) return;
      last = p;
      it.style.opacity = String(1 - range(p, INTRO * 0.45, INTRO));
      it.style.transform = `translate3d(0,${(-range(p, 0, INTRO) * 6).toFixed(2)}svh,0)`;
      layers.forEach((layer, i) => {
        const start = INTRO + i * span;
        const arrive = easeOut(range(p, start - span * 0.16, start + span * 0.22));
        layer.style.opacity = String(range(p, start - span * 0.16, start + span * 0.04));
        layer.style.visibility = arrive <= 0 ? "hidden" : "visible";
        // the dive: oversized on arrival, settling to rest, then a slow drift
        const drift = range(p, start, start + span);
        backs[i].style.transform = `scale(${(lerp(1.55, 1.04, arrive) + drift * 0.05).toFixed(4)})`;
        suits[i].style.transform = `translate3d(0,${(lerp(14, 0, arrive) - drift * 2).toFixed(2)}svh,0) scale(${lerp(1.25, 1, arrive).toFixed(4)})`;
        suits[i].style.opacity = String(range(p, start - span * 0.04, start + span * 0.14));
      });
      const idx = p < INTRO - span * 0.02 ? -1 : Math.min(n - 1, Math.floor((p - INTRO + span * 0.06) / span));
      if (idx !== cur) {
        cur = idx;
        setActive(idx);
      }
    });
  }, [n]);

  const go = (i: number) => {
    const sec = section.current;
    if (!sec) return;
    const total = sec.offsetHeight - window.innerHeight;
    const span = (1 - INTRO) / n;
    const top = sec.getBoundingClientRect().top + window.scrollY + total * (INTRO + i * span + span * 0.3);
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <section ref={section} id="industries" className="wd" data-tone="dark" aria-label={w.title} style={{ "--n": n } as CSSProperties}>
      <div className="wd__sticky">
        <div ref={intro} className="wd__intro">
          <p className="data">{w.label}</p>
          <h2 className="display">{w.title}</h2>
          <p className="wd__sub">{w.sub}</p>
        </div>

        {w.items.map((item, i) => {
          const cfg = WORLD[item.id as WorldId];
          const line = asset(cfg.line);
          const world = slots[cfg.slot];
          // with a real plate the worker wears orange, so the card matches it
          const skin = world.src || world.video ? "" : cfg.skin;
          return (
            <article key={item.id} className="wd__world" data-world={item.id} data-active={active === i} aria-hidden={active !== i && active !== -1}>
              <div className="wd__back" style={world.src ? { backgroundImage: `url(${world.src})` } : undefined}>
                {world.video && <LazyVideo src={world.video} srcMobile={world.videoMobile} poster={world.src} enabled={i === active || i === active + 1} />}
                {!world.src && !world.video && <div className="wd__haze" />}
              </div>
              <div className="wd__suit" hidden={Boolean(world.src || world.video)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${base}${skin}.webp`} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="wd__shade" aria-hidden="true" />
              <div className="wd__info">
                <p className="data wd__name">
                  <span>0{i + 1}</span> {item.name}
                </p>
                <p className="wd__line">{item.line}</p>
              </div>
              <div className="wd__cards">
                <Link className="wd__card" href={`/${locale}/products/evork-01`} tabIndex={active === i ? 0 : -1}>
                  <span className="wd__thumb wd__thumb--suit">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${asset("EVK_01_HERO_PRODUCT").cutout!.src.replace(".webp", "")}${skin}.webp`} alt="" loading="lazy" />
                  </span>
                  <span className="wd__cardtext">
                    <span className="data wd__tag">{w.cardMain.note}</span>
                    <b>{w.cardMain.name}</b>
                    <span className="data wd__cta">{w.cardMain.cta}</span>
                  </span>
                </Link>
                <Link className="wd__card" href={`/${locale}/products`} tabIndex={active === i ? 0 : -1}>
                  <span className="wd__thumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={line.src} alt={line.alt[locale]} width={line.width} height={line.height} loading="lazy" />
                  </span>
                  <span className="wd__cardtext">
                    <span className="data wd__tag">{w.cardLine.note}</span>
                    <b>{w.lines[item.id as WorldId]}</b>
                    <span className="data wd__cta">{w.cardLine.cta}</span>
                  </span>
                </Link>
              </div>
              <SlotTag slot={cfg.slot} label={`${t.v2.slot.world} ${item.name}`} pending={t.v2.slot.pending} className="wd__slot" />
            </article>
          );
        })}

        <div className="wd__dots data" role="group" aria-label={w.label} data-on={active >= 0}>
          {w.items.map((item, i) => (
            <button key={item.id} type="button" aria-pressed={active === i} onClick={() => go(i)}>
              <i aria-hidden="true" />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
