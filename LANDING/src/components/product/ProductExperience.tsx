"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { asset } from "@/content/assets";
import type { Product, ProductView, ViewId } from "@/content/catalog";
import { prefersReducedMotion } from "@/lib/scroll";

/**
 * ProductExperience: the one place a product is staged.
 *
 * V01 renderer = "layered": the three concept renders (front, perspective,
 * rear) as alpha cutouts, relit by a pointer-driven key light masked to the
 * garment, with a restrained tilt and a floor reflection. It is a 2.5D
 * composition. It does not rotate 360 degrees and does not pretend to.
 *
 * Future renderer = "model": when `model` (GLB/GLTF) exists, mount a WebGL
 * canvas inside `.px__rig` with the same props (view, interactive) and keep
 * this layered output as the static fallback. No page code needs to change.
 */
type Props = {
  views: ProductView[];
  view: ViewId;
  alt: Record<ViewId, string>;
  /** pointer light + tilt. Off = static studio lighting. */
  interactive?: boolean;
  reflection?: boolean;
  priority?: boolean;
  className?: string;
  model?: Product["model"];
  /** overlays placed in image space, e.g. hotspots */
  children?: ReactNode;
};

export function ProductExperience({ views, view, alt, interactive = true, reflection = true, priority = false, className = "", model, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const active = views.find((v) => v.id === view) ?? views[0];
  const activeCut = asset(active.asset).cutout!.src;

  useEffect(() => {
    const el = root.current;
    if (!el || !interactive || prefersReducedMotion()) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, visible = true, running = false;

    const tick = () => {
      cx += (tx - cx) * 0.075;
      cy += (ty - cy) * 0.075;
      el.style.setProperty("--tx", cx.toFixed(4));
      el.style.setProperty("--ty", cy.toFixed(4));
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.0015) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const kick = () => {
      if (!running && visible) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const move = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      kick();
    };
    const rest = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", (e) => e.pointerType !== "mouse" && rest(), { passive: true });
    document.documentElement.addEventListener("pointerleave", rest);
    window.addEventListener("blur", rest);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", rest);
      window.removeEventListener("blur", rest);
    };
  }, [interactive]);

  return (
    <div ref={root} className={`px ${className}`} data-renderer={model ? "model-pending" : "layered"} data-view={view}>
      <div className="px__rig">
        {views.map((v) => {
          const a = asset(v.asset);
          const cut = a.cutout!.src;
          const on = v.id === view;
          return (
            <div className="px__view" key={v.id} data-active={on} aria-hidden={!on}>
              {reflection && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="px__reflect" src={cut} alt="" width={a.width} height={a.height} loading="lazy" decoding="async" style={{ transformOrigin: `50% ${v.hem * 100}%` }} />
              )}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="px__img"
                src={cut}
                alt={on ? alt[v.id] : ""}
                width={a.width}
                height={a.height}
                decoding="async"
                loading={priority && v.id === views[0].id ? "eager" : "lazy"}
                fetchPriority={priority && v.id === views[0].id ? "high" : "auto"}
                draggable={false}
              />
            </div>
          );
        })}
        {interactive && (
          <div className="px__light" aria-hidden="true" style={{ "--cut": `url(${activeCut})` } as CSSProperties} />
        )}
        {children}
      </div>
    </div>
  );
}
