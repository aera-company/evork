"use client";

import { useEffect, useRef, useState } from "react";

type Props = { label: string; close: string; src: string; srcMobile?: string; poster?: string; posterMobile?: string; meta?: string; preview?: string; variant?: "card" | "cta" | "line" };

/**
 * "Watch the film": opens the campaign teaser with sound in a dialog. The file
 * is only requested on click; phones get the vertical cut.
 */
export function FilmButton({ label, close, src, srcMobile, poster, posterMobile, meta, preview, variant = "line" }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [file, setFile] = useState<string | null>(null);

  const open = () => {
    const vertical = srcMobile && window.matchMedia("(max-width: 820px) and (orientation: portrait)").matches;
    setFile(vertical && srcMobile ? srcMobile : src);
    dialog.current?.showModal();
    // second opening: the file is already there, so the effect below does not run
    video.current?.play().catch(() => {});
  };
  const shut = () => {
    video.current?.pause();
    dialog.current?.close();
  };
  useEffect(() => {
    if (file) video.current?.play().catch(() => {});
  }, [file]);

  return (
    <>
      {variant === "card" ? (
        // the film as an object you want to open: a few silent seconds of it playing, the play mark, the length
        <button type="button" className="film-card" onClick={open}>
          <span className="film-card__thumb" style={poster ? { backgroundImage: `url(${poster})` } : undefined} aria-hidden="true">
            {preview && <video src={preview} muted loop playsInline autoPlay preload="metadata" />}
            <i />
          </span>
          <span className="film-card__text">
            <b>{label}</b>
            {meta && <span className="data">{meta}</span>}
          </span>
        </button>
      ) : variant === "cta" ? (
        // discreet, but findable at a glance: one orange play mark, the label, the length
        <button type="button" className="film-cta" onClick={open}>
          <i aria-hidden="true" />
          <span className="data">{label}</span>
          {meta && <span className="data film-cta__meta">{meta}</span>}
        </button>
      ) : (
        <button type="button" className="film-btn data" onClick={open}>
          <i aria-hidden="true" />
          {label}
        </button>
      )}
      <dialog ref={dialog} className="film" onClose={() => video.current?.pause()} onClick={(e) => e.target === dialog.current && shut()}>
        <button type="button" className="film__close data" onClick={shut}>
          {close}
        </button>
        {file && <video ref={video} src={file} poster={file === srcMobile ? posterMobile ?? poster : poster} onEnded={shut} controls playsInline preload="auto" />}
      </dialog>
    </>
  );
}
