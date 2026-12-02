"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { asset } from "@/content/assets";
import { evork01, type ColorId, type ViewId } from "@/content/catalog";
import type { Dictionary, Locale } from "@/content/i18n";
import { easeInOut, easeOut, lerp, onScrollFrame, pinProgress, prefersReducedMotion, range } from "@/lib/scroll";
import { SlotTag } from "./SlotTag";

/**
 * Scene 5. The product as an event, then the material behind it.
 * On black, the garment exists only as a mesh. Scrolling weaves it: the
 * weaving take is scrubbed frame by frame until the cloth is whole, then
 * colour floods the stage. It shows its three views, the
 * colours change cloth and stage together, and then the camera goes through
 * the cloth: weave, then fiber. Garment, weave, fiber stays the signature.
 *
 * Three still views, not a turntable: slot V2_PRODUCT_TURN replaces them.
 */
export const PRODUCT = {
  birth: [0.02, 0.2], // the scroll weaves the garment: frame sequence scrubbed over this range
  flood: [0.17, 0.28],
  priceIn: 0.2,
  rear: 0.28,
  front: 0.36,
  featuresIn: 0.41,
  uiOut: [0.54, 0.6],
  pushIn: [0.57, 0.75],
  maxScale: 14,
  matchCut: [0.67, 0.75],
  copyIn: 0.77,
  toFiber: [0.87, 0.95],
} as const;

/** The weaving take as stills (public/media/v2/weave), drawn to a canvas by scroll position. */
const FRAMES = 85;
const frameSrc = (i: number) => `/media/v2/weave/f_${String(i + 1).padStart(3, "0")}.webp`;

const FLOOD: Record<ColorId, string> = { orange: "#ff6b18", carbon: "#5d646c", navy: "#2b49ad", graphite: "#959ba1" };
const MACRO: Record<ColorId, string> = {
  orange: "none",
  carbon: "grayscale(1) brightness(0.55) contrast(1.15)",
  navy: "hue-rotate(205deg) saturate(0.85) brightness(0.72)",
  graphite: "grayscale(1) brightness(0.95)",
};
const ORDER: ViewId[] = ["perspective", "rear", "front"];

export function ProductScene({ locale, t }: { locale: Locale; t: Dictionary }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLDivElement>(null);
  const seq = useRef<HTMLCanvasElement>(null);
  const frames = useRef<(HTMLImageElement | undefined)[]>([]);
  const flood = useRef<HTMLDivElement>(null);
  const ui = useRef<HTMLDivElement>(null);
  const macro = useRef<HTMLDivElement>(null);
  const weave = useRef<HTMLDivElement>(null);
  const fiber = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<ViewId>("perspective");
  const [color, setColor] = useState<ColorId>("orange");
  const [prev, setPrev] = useState<ColorId>("orange");
  const p5 = t.v2.product;
  const views = evork01.views!;
  const src = (id: string, c: ColorId) => asset(id).cutout!.src.replace(".webp", c === "orange" ? ".webp" : `_${c}.webp`);
  const a05 = asset("EVK_05_FABRIC_ARCHITECTURE");
  const a06 = asset("EVK_06_FIBER_STRUCTURE");

  useEffect(() => {
    // warm the colour variants once the scene is close, so a colour change never flashes
    const sec = section.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (!prefersReducedMotion())
          for (let i = 0; i < FRAMES; i++) {
            const im = new Image();
            im.decoding = "async";
            im.onload = () => {
              frames.current[i] = im;
              if (i === 0) seq.current?.getContext("2d")?.drawImage(im, 0, 0);
            };
            im.src = frameSrc(i);
          }
        (["carbon", "navy", "graphite"] as ColorId[]).forEach((c) =>
          views.forEach((v) => {
            const im = new Image();
            im.src = asset(v.asset).cutout!.src.replace(".webp", `_${c}.webp`);
          }),
        );
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(sec);
    return () => io.disconnect();
  }, [views]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const sec = section.current!, st = stage.current!, rg = rig.current!, cv = seq.current!, fl = flood.current!, u = ui.current!;
    const ctx = cv.getContext("2d");
    const ma = macro.current!, we = weave.current!, fi = fiber.current!;
    let last = -1, drawn = -1, curView: ViewId = "perspective";
    const flags: Record<string, boolean> = {};
    const flag = (k: string, on: boolean) => {
      if (flags[k] !== on) {
        flags[k] = on;
        st.dataset[k] = String(on);
      }
    };
    const lnMax = Math.log(PRODUCT.maxScale);
    return onScrollFrame(() => {
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const p = pinProgress(sec);
      if (Math.abs(p - last) < 0.0004) return;
      last = p;

      // 1. birth: scrolling weaves the mesh into cloth. The finished garment (same view,
      //    same place) dissolves in over the last frames and takes over from the canvas.
      const b = range(p, PRODUCT.birth[0], PRODUCT.birth[1]);
      let fr = Math.min(FRAMES - 1, Math.round(b * (FRAMES - 1)));
      while (fr > 0 && !frames.current[fr]) fr--; // nearest frame already loaded
      const im = frames.current[fr];
      if (im && fr !== drawn && ctx) {
        drawn = fr;
        ctx.drawImage(im, 0, 0);
      }
      const hand = easeInOut(range(b, 0.86, 1));
      rg.style.setProperty("--seq", String(1 - hand));
      rg.style.setProperty("--skin", String(hand));

      // 2. views: front, rear, perspective
      const v: ViewId = p >= PRODUCT.front ? "front" : p >= PRODUCT.rear ? "rear" : "perspective";
      if (v !== curView) {
        curView = v;
        setView(v);
      }
      flag("price", p >= PRODUCT.priceIn);
      flag("features", p >= PRODUCT.featuresIn);

      // 3. through the cloth
      const out = range(p, PRODUCT.uiOut[0], PRODUCT.uiOut[1]);
      u.style.opacity = String(1 - out);
      u.style.visibility = out >= 1 ? "hidden" : "visible";
      const push = easeInOut(range(p, PRODUCT.pushIn[0], PRODUCT.pushIn[1]));
      rg.style.transform = `scale(${Math.exp(push * lnMax).toFixed(4)})`;
      const cut = range(p, PRODUCT.matchCut[0], PRODUCT.matchCut[1]);
      rg.style.opacity = String(1 - cut);
      rg.style.visibility = cut >= 1 ? "hidden" : "visible";
      fl.style.opacity = String(easeOut(range(p, PRODUCT.flood[0], PRODUCT.flood[1])) * (1 - cut));
      ma.style.visibility = cut <= 0 ? "hidden" : "visible";
      ma.style.opacity = String(easeOut(cut));
      ma.style.transform = `scale(${lerp(1.5, 1, easeOut(range(p, PRODUCT.matchCut[0], PRODUCT.matchCut[1] + 0.1))).toFixed(4)})`;
      flag("matter", p >= PRODUCT.copyIn);

      // 4. second change of scale: weave to fiber
      const tf = easeInOut(range(p, PRODUCT.toFiber[0], PRODUCT.toFiber[1]));
      we.style.opacity = String(1 - tf);
      we.style.transform = `scale(${lerp(1, 1.6, tf).toFixed(4)})`;
      fi.style.opacity = String(tf);
      fi.style.transform = `scale(${lerp(1.3, 1, tf).toFixed(4)})`;
      st.dataset.scale = p >= PRODUCT.toFiber[0] + 0.04 ? "fiber" : cut > 0.5 ? "weave" : "garment";
    });
  }, []);

  const pick = (c: ColorId) => {
    if (c === color) return;
    setPrev(color);
    setColor(c);
  };

  return (
    <section ref={section} id="technology" className="ps" data-tone="dark" aria-label={`${p5.name}. ${p5.desc}`}>
      <div
        ref={stage}
        className="ps__sticky"
        data-price="false"
        data-features="false"
        data-matter="false"
        data-scale="garment"
        style={{ "--flood": FLOOD[color], "--macro": MACRO[color] } as CSSProperties}
      >
        <div ref={flood} className="ps__flood" aria-hidden="true" />

        <div ref={rig} className="ps__rig">
          <canvas ref={seq} className="ps__seq" width={1280} height={720} aria-hidden="true" />
          <div className="ps__skin ps__skin--under" aria-hidden="true">
            {views.map((v) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={v.id} src={src(v.asset, prev)} alt="" data-active={v.id === view} loading="lazy" decoding="async" />
            ))}
          </div>
          <div key={color} className="ps__skin ps__skin--top">
            {views.map((v) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={v.id}
                src={src(v.asset, color)}
                alt={v.id === view ? t.hero.alt[v.id] : ""}
                data-active={v.id === view}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            ))}
          </div>
        </div>

        <div ref={ui} className="ps__ui">
          <div className="ps__head">
            <p className="data">{p5.label}</p>
            <h2 className="display">{p5.name}</h2>
            <p className="ps__desc">{p5.desc}</p>
          </div>
          <div className="ps__price">
            <p className="display">{p5.price}</p>
            <p className="data">{p5.priceNote}</p>
          </div>
          <div className="ps__features">
            <ol>
              {p5.features.map((f, i) => (
                <li key={f.t} style={{ "--i": i } as CSSProperties}>
                  <span className="data">0{i + 1}</span>
                  <b>{f.t}</b>
                  <span>{f.d}</span>
                </li>
              ))}
            </ol>
            <p className="data ps__fnote">{p5.featuresNote}</p>
          </div>
          <div className="ps__views data" aria-hidden="true">
            {ORDER.map((v) => (
              <span key={v} data-on={v === view}>
                {p5.views[v]}
              </span>
            ))}
          </div>
          <div className="ps__buy">
            <div className="ps__colors" role="group" aria-label={p5.color}>
              <span className="data">
                {p5.color}: {t.colors.names[color]}
              </span>
              <span className="ps__chips">
                {evork01.colors!.options.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={o.id === color}
                    aria-label={t.colors.names[o.id]}
                    onClick={() => pick(o.id)}
                    style={{ "--sw": o.swatch } as CSSProperties}
                  />
                ))}
              </span>
            </div>
            <Link className="btn btn--solid ps__cta" href={`/${locale}#contact`}>
              {p5.cta}
            </Link>
            <p className="data ps__cnote">{p5.colorNote}</p>
          </div>
          <SlotTag slot="productTurn" label={t.v2.slot.turn} pending={t.v2.slot.pending} className="ps__slot" />
        </div>

        <div ref={macro} className="ps__macro">
          <div ref={weave} className="ps__macroimg" style={{ backgroundImage: `url(${a05.src})` }} role="img" aria-label={a05.alt[locale]} />
          <div ref={fiber} className="ps__macroimg ps__macroimg--fiber" style={{ backgroundImage: `url(${a06.src})` }} role="img" aria-label={a06.alt[locale]} />
          <div className="ps__macroveil" aria-hidden="true" />
        </div>
        <div className="ps__matter">
          <h3 className="display">
            {p5.matter.headline.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h3>
          <p className="ps__mbody">{p5.matter.body}</p>
          <ol className="data ps__rail">
            <li data-k="garment">{t.material.rail.garment}</li>
            <li data-k="weave">{t.material.rail.weave}</li>
            <li data-k="fiber">{t.material.rail.fiber}</li>
          </ol>
          <p className="data ps__mnote">{p5.matter.note}</p>
        </div>
      </div>
    </section>
  );
}
