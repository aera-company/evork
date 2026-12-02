import { ColorSelector } from "@/components/product/ColorSelector";
import { Chapter, ChapterMark } from "@/components/ui/Chapter";
import { Headline } from "@/components/ui/Headline";
import { Reveal } from "@/components/ui/Reveal";
import { evork01 } from "@/content/catalog";
import type { Dictionary, Locale } from "@/content/i18n";

export function ColorSystem({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <Chapter theme="deep" className="colorsys" label={t.colors.chapter}>
      <div className="wrap">
        <div className="colorsys__head">
          <div>
            <ChapterMark n="06" label={t.colors.chapter} />
            <Headline lines={t.colors.headline} />
          </div>
          <Reveal as="p" mode="rise" className="lead">
            {t.colors.lead}
          </Reveal>
        </div>
      </div>
      <Reveal mode="rise">
        <ColorSelector colors={evork01.colors!} t={t} locale={locale} />
      </Reveal>
    </Chapter>
  );
}
