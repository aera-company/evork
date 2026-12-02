import type { CSSProperties } from "react";
import type { Dictionary } from "@/content/i18n";
import { LazyVideo } from "./LazyVideo";

/**
 * Performance technology: the four development territories of the fabric, one
 * full screen each. Panels are sticky, so each one slides over the last.
 *
 * Claims discipline: these are development goals, said as such, with one note
 * at the end. The "3x wash cycles" figure has no test report yet, so the public
 * build shows the durability message without the multiplier. Set
 * NEXT_PUBLIC_EVORK_INTERNAL=1 for the internal view, where it appears marked
 * as reported and pending validation.
 */
const INTERNAL = process.env.NEXT_PUBLIC_EVORK_INTERNAL === "1";

const MEDIA = [
  { video: "/media/v2/manifesto-fabric.mp4", poster: "/media/v2/editorial/E07_MOTION.webp", pos: "50% 50%" },
  { video: "/media/v2/perf-weave.mp4", poster: "/media/evk/EVK_05_FABRIC_ARCHITECTURE.webp", pos: "50% 50%" },
  { video: "/media/v2/world-plant.mp4", videoMobile: "/media/v2/world-plant-m.mp4", poster: "/media/v2/world-plant.webp", pos: "30% 50%" },
  { video: "/media/v2/perf-stitch.mp4", poster: "/media/v2/editorial/E04_SLEEVE.webp", pos: "50% 50%" },
];

export function Performance({ t }: { t: Dictionary }) {
  const p = t.v2.perf;
  return (
    <section className="pf" data-tone="dark" aria-label={p.title}>
      <header className="pf__intro">
        <p className="data">{p.label}</p>
        <h2 className="display">{p.title}</h2>
      </header>
      {p.items.map((it, i) => {
        const m = MEDIA[i];
        const last = i === p.items.length - 1;
        return (
          <article key={it.n} className="pf__panel" style={{ "--i": i } as CSSProperties}>
            <div className="pf__media" aria-hidden="true">
              <LazyVideo src={m.video} srcMobile={m.videoMobile} poster={m.poster} style={{ objectPosition: m.pos }} />
              <div className="pf__shade" />
            </div>
            <p className="pf__n display" aria-hidden="true">
              {it.n}
            </p>
            <div className="pf__copy">
              <p className="data pf__k">
                <span>{it.n}</span> {it.k}
              </p>
              {last && INTERNAL ? (
                <h3 className="display pf__h pf__h--x">
                  <b>{p.multiplier}</b>
                  <span>{p.multiplierLine}</span>
                </h3>
              ) : (
                <h3 className="display pf__h">{it.h}</h3>
              )}
              <p className="pf__d">{it.d}</p>
              {last && INTERNAL && <p className="data pf__flag">{p.multiplierNote}</p>}
              {last && <p className="data pf__note">{p.note}</p>}
            </div>
          </article>
        );
      })}
    </section>
  );
}
