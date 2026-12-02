"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type Props = {
  src: string;
  /** lighter or differently framed file for narrow screens */
  srcMobile?: string;
  poster?: string;
  className?: string;
  style?: CSSProperties;
  /** start loading this far before the video enters the viewport */
  margin?: string;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  /** false keeps the video unloaded and paused even on screen (stacked scenes: only the current one plays) */
  enabled?: boolean;
};

/**
 * Silent looping video that costs nothing until it is needed: the file is only
 * requested when the element comes near the viewport, it pauses when it
 * leaves, and it never loads at all with reduced motion or data saver on.
 * The poster (or whatever sits behind it) holds the frame in the meantime.
 */
export function LazyVideo({ src, srcMobile, poster, className, style, margin = "60%", videoRef, enabled = true }: Props) {
  const own = useRef<HTMLVideoElement | null>(null);
  const ref = videoRef ?? own;
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saver) return;
    if (!enabled) {
      v.pause();
      return;
    }
    const pick = srcMobile && window.matchMedia("(max-width: 820px)").matches ? srcMobile : src;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = pick;
          v.play().catch(() => {}); // autoplay refused (low power mode): the poster stays
        } else if (!v.paused) v.pause();
      },
      { rootMargin: margin },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src, srcMobile, margin, ref, enabled]);
  return <video ref={ref} poster={poster} className={className} style={style} muted loop playsInline preload="none" />;
}
