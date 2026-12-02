"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

type Props = { children: React.ReactNode };

export function SmoothScrollProvider({ children }: Props) {
  useEffect(() => {
    // Respeita prefers-reduced-motion: sem suavização de scroll.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
      syncTouch: false, // Safari-safe: evita stutter no iOS
      touchMultiplier: 1.1,
      anchors: true, // âncoras (#technology, #contact) caem no lugar com Lenis ativo
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
