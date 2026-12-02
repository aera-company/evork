import { ScrollVar } from "@/components/ui/ScrollVar";
import type { Dictionary } from "@/content/i18n";

/** One full-screen campaign photograph and one line. Orange on orange: the only loud colour block on the page. */
export function HumanMoment({ t }: { t: Dictionary }) {
  const h = t.v2.human;
  return (
    <section className="hm" data-tone="light" aria-label={h.lines.join(" ")}>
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
