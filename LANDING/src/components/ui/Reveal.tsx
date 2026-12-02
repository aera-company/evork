"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  as?: "div" | "section" | "p" | "ul" | "li" | "figure" | "header" | "h1" | "h2" | "h3" | "span" | "article" | "dl";
  className?: string;
  children: ReactNode;
  /** adds data-reveal on the element itself (rise or wipe); omit to only flag children */
  mode?: "rise" | "wipe";
  i?: number;
  id?: string;
  style?: CSSProperties;
};

/** Flags the element with data-in once it enters the viewport. CSS does the rest. */
export function Reveal({ as = "div", className, children, mode, i, id, style }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.in = "true";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Tag = as as "div";
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      id={id}
      className={className}
      data-in="false"
      data-reveal={mode}
      style={{ ...(i !== undefined ? ({ "--i": i } as CSSProperties) : null), ...style }}
    >
      {children}
    </Tag>
  );
}
