import { Wordmark } from "@/components/brand/Wordmark";
import { Chapter } from "@/components/ui/Chapter";
import { Headline } from "@/components/ui/Headline";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollVar } from "@/components/ui/ScrollVar";
import type { Dictionary, Locale } from "@/content/i18n";

export function Closing({ locale, t }: { locale: Locale; t: Dictionary }) {
  const c = t.closing;
  return (
    <Chapter theme="deep" className="closing" label={c.headline.join(" ")}>
      <ScrollVar className="closing__band band" />
      <div className="wrap closing__grid">
        <Headline lines={c.headline} className="closing__headline" />
        <div className="closing__side">
          <Reveal mode="rise">
            <Plate id="EVK_12_THE_TEAM" locale={locale} t={t.common} index="12" caption={t.human.plates.p12} />
          </Reveal>
          <Reveal as="p" mode="rise" className="lead" i={1}>
            {c.body}
          </Reveal>
        </div>
      </div>
      <ScrollVar className="closing__mark">
        <div className="wrap">
          <Wordmark aria-hidden="true" title="" />
          <p className="data">
            <span>{c.sign}</span>
            <span>{t.footer.platform}</span>
          </p>
        </div>
      </ScrollVar>
    </Chapter>
  );
}
