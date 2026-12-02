import Image from "next/image";
import Link from "next/link";
import { Chapter, ChapterMark } from "@/components/ui/Chapter";
import { Headline } from "@/components/ui/Headline";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/ui/Reveal";
import { asset } from "@/content/assets";
import { products } from "@/content/catalog";
import type { Dictionary, Locale } from "@/content/i18n";

export function Collection({ locale, t }: { locale: Locale; t: Dictionary }) {
  const s = t.system;
  return (
    <Chapter id="about" theme="carbon" className="system" label={s.chapter}>
      <div className="wrap">
        <ChapterMark n="08" label={s.chapter} />
        <div className="system__head">
          <Headline lines={s.headline} />
          <Reveal as="p" mode="rise" className="lead">
            {s.lead}
          </Reveal>
        </div>
        <div className="system__grid">
          <Reveal as="ul" className="lines">
            {products.map((p, i) => {
              const c = t.catalog.products[p.slug];
              const a = p.cover ? asset(p.cover) : null;
              const row = (
                <>
                  <span className="lines__thumb" data-empty={!a}>
                    {a ? (
                      <Image src={a.src} width={a.width} height={a.height} alt="" sizes="96px" />
                    ) : (
                      <span className="data">{t.common.noVisual}</span>
                    )}
                  </span>
                  <span className="lines__name display">{c.name}</span>
                  <span className="lines__kind">{c.kind}</span>
                  <span className="chip">{p.status === "development" ? s.launch : t.common.conceptLine}</span>
                </>
              );
              return (
                <li key={p.slug} data-reveal="child" style={{ "--i": i } as React.CSSProperties}>
                  {p.hasPage ? (
                    <Link href={`/${locale}/products/${p.slug}`} className="lines__row lines__row--link">
                      {row}
                    </Link>
                  ) : (
                    <div className="lines__row">{row}</div>
                  )}
                </li>
              );
            })}
          </Reveal>
          <aside className="system__aside">
            <Reveal mode="rise">
              <Plate id="EVK_20_WORKWEAR_SYSTEM" locale={locale} t={t.common} index="20" caption={s.chapter} />
            </Reveal>
            <p className="data system__label">{s.architectureLabel}</p>
            <ul className="arch">
              {s.architecture.map((a) => (
                <li key={a.t}>
                  <b>{a.t}</b>
                  <span>{a.d}</span>
                </li>
              ))}
            </ul>
            <Link className="btn btn--solid" href={`/${locale}/products`}>
              {s.cta}
            </Link>
          </aside>
        </div>
      </div>
    </Chapter>
  );
}
