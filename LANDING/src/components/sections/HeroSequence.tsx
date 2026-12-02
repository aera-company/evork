"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ProductExperience } from "@/components/product/ProductExperience";
import { asset } from "@/content/assets";
import { evork01, type ViewId } from "@/content/catalog";
import type { Dictionary, Locale } from "@/content/i18n";
import { HERO } from "@/lib/motion";
import { easeInOut, easeOut, lerp, onScrollFrame, prefersReducedMotion, range } from "@/lib/scroll";

type Props = { locale: Locale; t: Dictionary };

/**
 * Chapter 01 + the opening of chapter 03, in one pinned scene.
 * Rest, turn to perspective, push into the cloth, match cut to the weave,
 * the full-bleed macro contracts into a plate at native resolution, then the
 * weave gives way to the fiber. Garment, weave, fiber: the change of scale
 * is the brand's signature move.
 */
export function HeroSequence({ locale, t }: Props) {
  const section = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const product = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const ui = useRef<HTMLDivElement>(null);
  const scene2 = useRef<HTMLDivElement>(null);
  const mineral = useRef<HTMLDivElement>(null);
  const macro = useRef<HTMLDivElement>(null);
  const weave = useRef<HTMLDivElement>(null);
  const fiber = useRef<HTMLDivElement>(null);
  const mat = useRef<HTMLDivElement>(null);

  const [picked, setPicked] = useState<ViewId>("front");
  const [turned, setTurned] = useState(false);
  const view: ViewId = turned ? "perspective" : picked;

  useEffect(() => {
    // Reduced motion: no pin and no scrub. The static layout is pure CSS (hero.css).
    if (prefersReducedMotion()) return;
    const sec = section.current!, st = sticky.current!, pr = product.current!, ti = title.current!, u = ui.current!;
    const s2 = scene2.current!, mi = mineral.current!, ma = macro.current!, we = weave.current!, fi = fiber.current!, mt = mat.current!;
    const w1 = ti.children[0] as HTMLElement, w2 = ti.children[1] as HTMLElement;
    let last = -1, wasTurned = false, stage = "garment", copy = false;
    const lnMax = Math.log(HERO.maxScale);

    return onScrollFrame(() => {
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight, vw = window.innerWidth;
      const total = r.height - vh;
      const p = Math.min(1, Math.max(0, -r.top / total));
      if (Math.abs(p - last) < 0.0004) return;
      last = p;

      // 1. type and interface leave, the garment turns
      const tOut = easeInOut(range(p, HERO.typeOut[0], HERO.typeOut[1]));
      w1.style.transform = `translate3d(${-tOut * 16}vw,0,0)`;
      w2.style.transform = `translate3d(${-tOut * 28}vw,0,0)`;
      ti.style.opacity = String(1 - tOut);
      const uOut = range(p, HERO.uiOut[0], HERO.uiOut[1]);
      u.style.opacity = String(1 - uOut);
      u.style.visibility = uOut >= 1 ? "hidden" : "visible";
      const nowTurned = p >= HERO.turn;
      if (nowTurned !== wasTurned) {
        wasTurned = nowTurned;
        setTurned(nowTurned);
      }

      // 2. push in: exponential scale keeps the perceived speed constant
      const push = easeInOut(range(p, HERO.pushIn[0], HERO.pushIn[1]));
      const s = Math.exp(push * lnMax);
      pr.style.transform = `translate3d(0,${push * -2}svh,0) scale(${s.toFixed(4)})`;
      const cut = range(p, HERO.matchCut[0], HERO.matchCut[1]);
      pr.style.opacity = String(1 - cut);
      pr.style.visibility = cut >= 1 ? "hidden" : "visible";
      st.dataset.zoom = s > 1.25 ? "true" : "false";

      // 3. match cut: the weave arrives full bleed, then contracts to a plate
      s2.style.visibility = p < HERO.matchCut[0] - 0.02 ? "hidden" : "visible";
      const w = ma.offsetWidth, h = ma.offsetHeight;
      const cover = Math.max(vw / w, vh / h) * 1.03;
      const dx = vw / 2 - (ma.offsetLeft + w / 2);
      const dy = vh / 2 - (ma.offsetTop + h / 2);
      const settle = easeOut(range(p, HERO.settle[0], HERO.settle[1]));
      const con = easeInOut(range(p, HERO.contract[0], HERO.contract[1]));
      const ms = lerp(cover * lerp(1.45, 1, settle), 1, con);
      ma.style.opacity = String(easeOut(cut));
      ma.style.transform = `translate3d(${lerp(dx, 0, con)}px,${lerp(dy, 0, con)}px,0) scale(${ms.toFixed(4)})`;
      mi.style.opacity = String(con);
      const tone = con > 0.5 ? "light" : "dark";
      if (st.dataset.tone !== tone) st.dataset.tone = tone;

      // 4. second change of scale: weave to fiber
      const tf = easeInOut(range(p, HERO.toFiber[0], HERO.toFiber[1]));
      we.style.opacity = String(1 - tf);
      we.style.transform = `scale(${lerp(1, 1.7, tf)})`;
      fi.style.opacity = String(tf);
      fi.style.transform = `scale(${lerp(1.3, 1, tf)})`;

      const nextStage = p >= HERO.stage.fiber ? "fiber" : p >= HERO.stage.weave ? "weave" : "garment";
      if (nextStage !== stage) {
        stage = nextStage;
        st.dataset.stage = stage;
      }
      const nextCopy = p >= HERO.copyIn;
      if (nextCopy !== copy) {
        copy = nextCopy;
        mt.dataset.in = String(copy);
      }
    });
  }, []);

  const views: ViewId[] = ["front", "perspective", "rear"];
  const a05 = asset("EVK_05_FABRIC_ARCHITECTURE");
  const a06 = asset("EVK_06_FIBER_STRUCTURE");

  return (
    <section ref={section} className="hero" aria-label="EVORK. Work evolved.">
      <span id="technology" className="hero__anchor" aria-hidden="true" />
      <div ref={sticky} className="hero__sticky" data-stage="garment" data-zoom="false" data-tone="dark">
        {/* ---------- scene 1: the garment ---------- */}
        <div className="hero__scene hero__scene--1">
          <div className="hero__bg" aria-hidden="true" />
          <div className="hero__floor" aria-hidden="true" />
          <h1 ref={title} className="hero__title display">
            <span className="hero__w1">{t.hero.line1}</span>
            <span className="hero__w2">{t.hero.line2}</span>
          </h1>
          <div ref={product} className="hero__product">
            <ProductExperience views={evork01.views!} view={view} alt={t.hero.alt} priority model={evork01.model} />
          </div>
          <div ref={ui} className="hero__ui">
            <div className="hero__intro">
              <p className="data hero__tag">
                <b>{t.hero.product}</b> {t.hero.productNote}
              </p>
              <p className="lead hero__sub">{t.hero.sub}</p>
              <a className="btn btn--solid" href="#technology">
                {t.hero.cta}
              </a>
            </div>
            <div className="hero__controls">
              <div className="views" role="group" aria-label={t.hero.viewsLabel}>
                {views.map((v, i) => (
                  <button key={v} type="button" className="data" aria-pressed={view === v} onClick={() => setPicked(v)}>
                    <span aria-hidden="true">0{i + 1}</span>
                    {t.hero.views[v]}
                  </button>
                ))}
              </div>
              <p className="data hero__mode">{t.hero.mode}</p>
              <p className="data hero__hint" aria-hidden="true">
                <span className="hero__hint-pointer">{t.hero.hintPointer}</span>
                <span className="hero__hint-touch">{t.hero.hintTouch}</span>
              </p>
            </div>
          </div>
        </div>

        {/* ---------- scene 2: the material ---------- */}
        <div ref={scene2} className="hero__scene hero__scene--2 t-mineral">
          <div ref={mineral} className="hero__mineral" aria-hidden="true" />
          <div ref={macro} className="macro">
            <div ref={weave} className="macro__img">
              <Image src={a05.src} width={a05.width} height={a05.height} alt={a05.alt[locale]} sizes="(max-width: 768px) 100vw, 60vw" quality={90} />
            </div>
            <div ref={fiber} className="macro__img macro__img--fiber">
              <Image src={a06.src} width={a06.width} height={a06.height} alt={a06.alt[locale]} sizes="(max-width: 768px) 100vw, 60vw" quality={90} />
            </div>
          </div>
          <div ref={mat} className="mat" data-in="false">
            <p className="data mat__chapter" data-reveal="child">
              <span>02</span> {t.material.chapter}
            </p>
            <h2 className="display mat__headline">
              {t.material.headline.map((l, i) => (
                <span className="hl__line" key={i}>
                  <span style={{ "--i": i } as React.CSSProperties}>{l}</span>
                </span>
              ))}
            </h2>
            <p className="mat__body" data-reveal="child" style={{ "--i": 3 } as React.CSSProperties}>
              {t.material.body}
            </p>
            <div className="rail data" data-reveal="child" style={{ "--i": 4 } as React.CSSProperties}>
              <span className="rail__label">{t.material.railLabel}</span>
              <ol>
                <li data-k="garment">{t.material.rail.garment}</li>
                <li data-k="weave">{t.material.rail.weave}</li>
                <li data-k="fiber">{t.material.rail.fiber}</li>
              </ol>
            </div>
            <p className="data mat__caption" data-reveal="child" style={{ "--i": 5 } as React.CSSProperties}>
              <span data-k="weave">{t.material.captions.weave}</span>
              <span data-k="fiber">{t.material.captions.fiber}</span>
              <em>{t.material.disclaimer}</em>
            </p>
          </div>
        </div>
        <p className="data hero__scroll" aria-hidden="true">
          {t.hero.scroll}
        </p>
      </div>
    </section>
  );
}
