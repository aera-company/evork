"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { clamp01, onScrollFrame, prefersReducedMotion } from "@/lib/scroll";

type Props = {
  className?: string;
  children?: ReactNode;
  as?: "div" | "section" | "article" | "li";
  style?: CSSProperties;
  id?: string;
};

/**
 * Writes --v (0 when the element enters from below, 1 when it leaves at the
 * top) on the element. CSS decides what to do with it: variable font axes,
 * parallax, the sheen of a reflective band. Fixed at 0.5 with reduced motion.
 */
export function ScrollVar({ className, children, as = "div", style, id }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let last = -1;
    return onScrollFrame(() => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) return;
      const v = Math.round(clamp01((vh - r.top) / (vh + r.height)) * 1000) / 1000;
      if (v !== last) {
        last = v;
        el.style.setProperty("--v", String(v));
      }
    });
  }, []);
  const Tag = as as "div";
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} id={id} className={className} style={{ "--v": 0.5, ...style } as CSSProperties}>
      {children}
    </Tag>
  );
}
