import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ColorSelector } from "@/components/product/ColorSelector";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductSpecs } from "@/components/product/ProductSpecs";
import { DocLedger } from "@/components/sections/Lab";
import { getProduct, products } from "@/content/catalog";
import { getDictionary, isLocale, locales } from "@/content/i18n";

type Params = { params: Promise<{ locale: string; slug: string }> };

// Only products with real content get a page. Concept lines do not.
export function generateStaticParams() {
  return locales.flatMap((locale) => products.filter((p) => p.hasPage).map((p) => ({ locale, slug: p.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  if (!isLocale(locale) || !p) return {};
  const t = getDictionary(locale);
  const txt = t.catalog.products[p.slug];
  return {
    title: `${txt.name}, ${txt.kind} | EVORK`,
    description: t.product.lead,
    alternates: { canonical: `/${locale}/products/${slug}`, languages: { "pt-BR": `/pt/products/${slug}`, en: `/en/products/${slug}` } },
  };
}

export default async function ProductPage({ params }: Params) {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  if (!isLocale(locale) || !p || !p.hasPage) notFound();
  const t = getDictionary(locale);
  const txt = t.catalog.products[p.slug];
  return (
    <main id="main" className="t-mineral" data-tone="light">
      <div className="wrap pp">
        <div className="pp__gallery">
          <ProductGallery product={p} t={t} />
        </div>
        <div className="pp__info">
          <header>
            <Link className="data pp__back" href={`/${locale}/products`}>
              ← {t.catalog.back}
            </Link>
            <h1 className="display pp__title">{txt.name}</h1>
            <p className="lead">{t.product.lead}</p>
            <p style={{ marginTop: 20 }}>
              <span className="chip">{t.product.status}</span>
            </p>
          </header>
          <section aria-labelledby="pp-specs">
            <h2 id="pp-specs" className="data">
              {t.product.specsTitle}
            </h2>
            <ProductSpecs t={t} />
          </section>
          <section aria-labelledby="pp-docs">
            <h2 id="pp-docs" className="data">
              {t.productPage.docsTitle}
            </h2>
            <DocLedger t={t} />
            <p className="lab__note">{t.lab.note}</p>
          </section>
          <section className="pp__cta">
            <p className="lead">{t.productPage.ctaLead}</p>
            <Link className="btn btn--solid" href={`/${locale}#contact`}>
              {t.productPage.cta}
            </Link>
          </section>
        </div>
      </div>
      {p.colors && (
        <section className="t-deep chapter" data-tone="dark" aria-labelledby="pp-colors">
          <div className="wrap">
            <h2 id="pp-colors" className="data chapter__mark">
              <span>{txt.name}</span> {t.productPage.colorsTitle}
            </h2>
            <p className="lead">{t.colors.lead}</p>
          </div>
          <ColorSelector colors={p.colors} t={t} locale={locale} />
        </section>
      )}
    </main>
  );
}
