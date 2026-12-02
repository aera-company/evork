"use client";

import { useEffect, useRef, useState } from "react";

type Props = { label: string; close: string; src: string; srcMobile?: string; poster?: string; meta?: string; variant?: "card" | "line" };

/**
 * "Watch the film": opens the campaign teaser with sound in a dialog. The file
 * is only requested on click; phones get the vertical cut.
 */
export function FilmButton({ label, close, src, srcMobile, poster, meta, variant = "line" }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [file, setFile] = useState<string | null>(null);

  const open = () => {
    const vertical = srcMobile && window.matchMedia("(max-width: 820px) and (orientation: portrait)").matches;
    setFile(vertical ? srcMobile : src);
    dialog.current?.showModal();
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
        // the entry to the film has to be found at a glance: a frame of it, a play mark, its length
        <button type="button" className="film-card" onClick={open}>
          <span className="film-card__thumb" style={poster ? { backgroundImage: `url(${poster})` } : undefined} aria-hidden="true">
            <i />
          </span>
          <span className="film-card__text">
            <b>{label}</b>
            {meta && <span className="data">{meta}</span>}
          </span>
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
        {file && <video ref={video} src={file} poster={poster} controls playsInline preload="auto" />}
      </dialog>
    </>
  );
}
