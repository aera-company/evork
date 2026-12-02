import { Chapter, ChapterMark } from "@/components/ui/Chapter";
import { Headline } from "@/components/ui/Headline";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/ui/Reveal";
import type { Dictionary, Locale } from "@/content/i18n";

export function IndustryStory({ locale, t }: { locale: Locale; t: Dictionary }) {
  const d = t.industries;
  const plates = [
    { id: "EVK_13_OFFSHORE_SCALE", n: "13", c: d.plates.p13 },
    { id: "EVK_15_EXTREME_CONDITIONS", n: "15", c: d.plates.p15 },
    { id: "EVK_14_INDUSTRIAL_ARCHITECTURE", n: "14", c: d.plates.p14 },
    { id: "EVK_16_BEYOND_OFFSHORE", n: "16", c: d.plates.p16 },
  ];
  return (
    <Chapter id="industries" theme="mineral" className="industries" label={d.chapter}>
      <div className="wrap">
        <ChapterMark n="07" label={d.chapter} />
        <div className="industries__head">
          <Headline lines={d.headline} />
          <Reveal as="p" mode="rise" className="lead">
            {d.lead}
          </Reveal>
        </div>
        <div className="industries__grid">
          <div>
            <p className="data industries__label">{d.focusLabel}</p>
            <Reveal as="ul" className="focus">
              {d.focus.map((f, i) => (
                <li key={f} className="display" data-reveal="child" style={{ "--i": i } as React.CSSProperties}>
                  <span className="data">0{i + 1}</span>
                  {f}
                </li>
              ))}
            </Reveal>
            <p className="data industries__label">{d.futureLabel}</p>
            <ul className="future">
              {d.future.map((f) => (
                <li key={f} className="chip chip--plain">
                  {f}
                </li>
              ))}
            </ul>
            <p className="industries__note">{d.futureNote}</p>
          </div>
          <div className="industries__plates">
            {plates.map((p, i) => (
              <Reveal mode="rise" i={i % 2} key={p.id}>
                <Plate id={p.id} locale={locale} t={t.common} index={p.n} caption={p.c} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Chapter>
  );
}
