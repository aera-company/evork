import { Chapter, ChapterMark } from "@/components/ui/Chapter";
import { Headline } from "@/components/ui/Headline";
import { Reveal } from "@/components/ui/Reveal";
import type { Dictionary } from "@/content/i18n";

/** Documentation ledger. Reused on the product page. No fictional certificates. */
export function DocLedger({ t }: { t: Dictionary }) {
  return (
    <ul className="ledger">
      {t.lab.docs.map((d, i) => (
        <li key={d}>
          <span className="data">D{String(i + 1).padStart(2, "0")}</span>
          <span className="ledger__name">{d}</span>
          <span className="chip chip--plain">{t.common.pending}</span>
        </li>
      ))}
    </ul>
  );
}

export function Lab({ t }: { t: Dictionary }) {
  const l = t.lab;
  return (
    <Chapter id="lab" theme="mineral" className="lab" label={l.chapter}>
      <div className="wrap">
        <ChapterMark n="09" label={l.chapter} />
        <div className="lab__head">
          <Headline lines={l.headline} />
          <Reveal as="p" mode="rise" className="lead">
            {l.lead}
          </Reveal>
        </div>
        <div className="lab__grid">
          <Reveal mode="rise">
            <h3 className="data lab__title">{l.docsTitle}</h3>
            <DocLedger t={t} />
            <p className="lab__note">{l.note}</p>
          </Reveal>
          <Reveal mode="rise" i={1}>
            <h3 className="data lab__title">{l.measureTitle}</h3>
            <ol className="measures">
              {l.measures.map((m, i) => (
                <li key={m}>
                  <span className="data">{String.fromCharCode(65 + i)}.</span>
                  {m}
                </li>
              ))}
            </ol>
            <p className="lab__note">{l.measureNote}</p>
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}
