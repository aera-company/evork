import Link from "next/link";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductSpecs } from "@/components/product/ProductSpecs";
import { Chapter, ChapterMark } from "@/components/ui/Chapter";
import { Headline } from "@/components/ui/Headline";
import { Reveal } from "@/components/ui/Reveal";
import { evork01 } from "@/content/catalog";
import type { Dictionary, Locale } from "@/content/i18n";

export function ProductReveal({ locale, t }: { locale: Locale; t: Dictionary }) {
  const p = t.product;
  return (
    <Chapter id="product" theme="mineral" className="reveal" label={p.chapter}>
      <div className="wrap">
        <ChapterMark n="05" label={p.chapter} />
        <Headline lines={p.headline} />
        <div className="reveal__grid">
          <Reveal mode="rise" className="reveal__gallery">
            <ProductGallery product={evork01} t={t} numeral="01" />
          </Reveal>
          <Reveal mode="rise" i={1} className="reveal__info">
            <p className="lead">{p.lead}</p>
            <p className="reveal__status">
              <span className="chip">{p.status}</span>
            </p>
            <h3 className="data">{p.specsTitle}</h3>
            <ProductSpecs t={t} />
            <div className="reveal__actions">
              <Link className="btn btn--solid" href={`/${locale}#contact`}>
                {p.ctaInfo}
              </Link>
              <Link className="btn" href={`/${locale}/products/evork-01`}>
                {p.ctaPage}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}
