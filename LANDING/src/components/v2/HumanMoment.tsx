import { ScrollVar } from "@/components/ui/ScrollVar";
import type { Dictionary } from "@/content/i18n";

/** One full-screen campaign photograph and one line. Orange on orange: the only loud colour block on the page. */
export function HumanMoment({ t }: { t: Dictionary }) {
  const h = t.v2.human;
  return (
    <section className="hm" data-tone="orange" aria-label={h.lines.join(" ")}>
      <ScrollVar className="hm__stage">
      <div className="hm__img" style={{ backgroundImage: "url(/media/v2/editorial/E01_LOW_ANGLE.webp)" }} role="img" aria-label={t.v2.manifesto.alt} />
      </ScrollVar>
      <div className="hm__copy">
        <p className="data">{h.label}</p>
        <h2 className="display">
          {h.lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </h2>
        <p className="hm__body">{h.body}</p>
      </div>
    </section>
  );
}

/**
 * The film's key visual: the figure against the orange disc. Used once, full screen, as the
 * turn from product to the commercial chapters. Native 2.7K still, not a frame of the film.
 */
export function SilhouetteMoment({ t }: { t: Dictionary }) {
  const k = t.v2.human.kv2;
  return (
    <section className="sm" data-tone="dark" aria-label={k.lines.join(" ")}>
      <ScrollVar className="sm__stage">
        <div className="sm__img" style={{ backgroundImage: "url(/media/v2/editorial/E06_SILHOUETTE.webp)" }} role="img" aria-label={t.v2.manifesto.alt} />
        <div className="sm__shade" aria-hidden="true" />
      </ScrollVar>
      <div className="sm__copy">
        <h2 className="display">
          {k.lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </h2>
        <p className="data">{k.label}</p>
      </div>
    </section>
  );
}
