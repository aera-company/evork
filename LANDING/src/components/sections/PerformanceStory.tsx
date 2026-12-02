import { Chapter, ChapterMark } from "@/components/ui/Chapter";
import { Headline } from "@/components/ui/Headline";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollVar } from "@/components/ui/ScrollVar";
import type { Dictionary } from "@/content/i18n";

const themes = ["carbon", "mineral", "graphite", "orange"] as const;

/**
 * Four dimensions, four visual chapters. The variable font does the talking:
 * weight builds (durability), weight is shed (lightweight), the word opens up
 * and breathes (odor control), the word stands still while the field moves
 * (flame resistance). No test imagery, no numbers: these are objectives.
 */
export function PerformanceStory({ t }: { t: Dictionary }) {
  const p = t.performance;
  return (
    <>
      <Chapter theme="carbon" className="perf-intro" label={p.chapter}>
        <div className="wrap perf-intro__grid">
          <div>
            <ChapterMark n="03" label={p.chapter} />
            <Headline lines={p.headline} />
          </div>
          <Reveal as="p" mode="rise" className="lead perf-intro__lead">
            {p.intro}
          </Reveal>
        </div>
      </Chapter>
      {p.items.map((it, i) => {
        const len = Math.max(...it.lines.map((l) => l.length));
        return (
          <ScrollVar
            as="article"
            key={it.k}
            className={`perf perf--${it.k.toLowerCase()} t-${themes[i]}`}
            style={{ "--len": len } as React.CSSProperties}
          >
            <div className="perf__field" aria-hidden="true" />
            <div className="wrap perf__inner" data-tone={i === 1 || i === 3 ? "light" : "dark"}>
              <div className="perf__top data">
                <span>
                  {it.k}. {t.common.objective}
                </span>
                <span className="chip">{t.common.inValidation}</span>
              </div>
              <h3 className="perf__word display" aria-label={it.word}>
                {it.lines.map((l) => (
                  <span key={l} aria-hidden="true">
                    {l}
                  </span>
                ))}
              </h3>
              <div className="perf__copy">
                <p className="lead">{it.claim}</p>
                <div>
                  <p>{it.body}</p>
                  <p className="data perf__note">{it.note}</p>
                </div>
              </div>
            </div>
          </ScrollVar>
        );
      })}
    </>
  );
}
