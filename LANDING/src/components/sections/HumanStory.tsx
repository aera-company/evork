import { Chapter, ChapterMark } from "@/components/ui/Chapter";
import { Headline } from "@/components/ui/Headline";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollVar } from "@/components/ui/ScrollVar";
import type { Dictionary, Locale } from "@/content/i18n";

/**
 * The human imagery only exists as low-resolution previews, so the chapter is
 * led by type and the images are set as a contact sheet at native size.
 */
export function HumanStory({ locale, t }: { locale: Locale; t: Dictionary }) {
  const h = t.human;
  const plates = [
    { id: "EVK_09_THE_HUMAN", n: "09", c: h.plates.p09 },
    { id: "EVK_11_MOVEMENT", n: "11", c: h.plates.p11 },
    { id: "EVK_10_HUMAN_DIVERSITY", n: "10", c: h.plates.p10 },
    { id: "EVK_12_THE_TEAM", n: "12", c: h.plates.p12 },
  ];
  return (
    <Chapter theme="deep" className="human" label={h.chapter}>
      <div className="wrap">
        <ChapterMark n="04" label={h.chapter} />
        <Headline lines={h.headline} className="human__headline" />
        <div className="human__grid">
          <div className="human__text">
            <Reveal as="p" mode="rise" className="lead">
              {h.lead}
            </Reveal>
            <Reveal as="p" mode="rise" className="body" i={1}>
              {h.body}
            </Reveal>
            <Reveal as="dl" className="notes">
              {h.notes.map((n, i) => (
                <div key={n.t} data-reveal="child" style={{ "--i": i } as React.CSSProperties}>
                  <dt className="data">{n.t}</dt>
                  <dd>{n.d}</dd>
                </div>
              ))}
            </Reveal>
          </div>
          <ScrollVar className="sheet">
            {plates.map((p, i) => (
              <div className="sheet__cell" key={p.id} style={{ "--k": i % 2 ? 1 : -1 } as React.CSSProperties}>
                <Plate id={p.id} locale={locale} t={t.common} index={p.n} caption={p.c} />
              </div>
            ))}
            <p className="data sheet__note">{h.disclaimer}</p>
          </ScrollVar>
        </div>
      </div>
    </Chapter>
  );
}
