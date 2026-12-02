"use client";

import { useRef, useState } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { asset } from "@/content/assets";
import type { Dictionary } from "@/content/i18n";
import { slots, type Slot } from "@/content/slots";
import { FilmButton } from "./FilmButton";
import { LazyVideo } from "./LazyVideo";
import { SlotTag } from "./SlotTag";

/**
 * Scene 1. The brand film fills the frame and the lockup sits on top of it.
 * Until the film exists (slot V2_HERO_FILM) its poster still holds the frame
 * with a slow push; with no poster either, a CSS animatic of four hard cuts
 * built from the native renders stands in: garment, weave, detail, fiber.
 */
export function HeroFilm({ t }: { t: Dictionary }) {
  const h = t.v2.hero;
  const film: Slot = slots.heroFilm;
  const video = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);
  const front = asset("EVK_01_HERO_PRODUCT").cutout!.src;
  const angle = asset("EVK_02_PRODUCT_PERSPECTIVE").cutout!.src;
  const weave = asset("EVK_05_FABRIC_ARCHITECTURE").src;
  const fiber = asset("EVK_06_FIBER_STRUCTURE").src;

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    v.muted = sound;
    setSound(!sound);
  };

  return (
    <section className="v2hero" data-tone="dark" aria-label="EVORK. Work evolved.">
      <div className="v2hero__media" aria-hidden="true">
        {film.src ? (
          <>
            {/* the poster stays underneath: first paint, and the whole hero under reduced motion */}
            {film.poster && (
              <div
                className="v2hero__poster v2hero__poster--under"
                style={{ "--poster": `url(${film.poster})`, "--poster-m": `url(${film.posterMobile ?? film.poster})` } as React.CSSProperties}
              />
            )}
            <LazyVideo videoRef={video} src={film.src} srcMobile={film.srcMobile} margin="0px" />
          </>
        ) : film.poster ? (
          <div className="v2hero__poster" style={{ backgroundImage: `url(${film.poster})` }} />
        ) : (
          <div className="animatic">
            <div className="shot shot--a">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={front} alt="" fetchPriority="high" />
            </div>
            <div className="shot shot--b" style={{ backgroundImage: `url(${weave})` }} />
            <div className="shot shot--c">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={angle} alt="" loading="lazy" />
            </div>
            <div className="shot shot--d" style={{ backgroundImage: `url(${fiber})` }} />
          </div>
        )}
        <div className="v2hero__veil" />
      </div>

      <div className="v2hero__lock">
        <p className="data v2hero__kicker">
          <span>{h.kicker}</span>
          <i aria-hidden="true" />
          <span>{h.year}</span>
        </p>
        <h1 className="v2hero__title">
          <Wordmark />
          <span className="v2hero__slash" aria-hidden="true" />
          <span className="v2hero__line">{h.line}</span>
        </h1>
        <p className="v2hero__sub">
          {h.sub}
          <span>{h.sub2}</span>
        </p>
        <FilmButton variant="card" label={h.film} meta={h.filmMeta} close={h.filmClose} src="/media/v2/teaser.mp4" srcMobile="/media/v2/teaser-vertical.mp4" poster="/media/v2/teaser-poster.webp" />
      </div>

      <div className="v2hero__foot data">
        <span className="v2hero__note">{h.foot}</span>
        {film.src && film.audio ? (
          <button type="button" className="v2hero__sound" aria-pressed={sound} onClick={toggle}>
            <i aria-hidden="true" />
            {sound ? h.soundOn : h.soundOff}
          </button>
        ) : (
          <a className="v2hero__scroll" href="#about">
            {h.scroll}
          </a>
        )}
      </div>
      <SlotTag slot="heroFilm" label={t.v2.slot.film} pending={t.v2.slot.pending} className="v2hero__slot" />
    </section>
  );
}
