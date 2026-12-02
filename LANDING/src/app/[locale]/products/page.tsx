import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogGrid } from "@/components/product/CatalogGrid";
import { Headline } from "@/components/ui/Headline";
import { getDictionary, isLocale } from "@/content/i18n";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: `${t.catalog.title} | EVORK`, description: t.catalog.lead, alternates: { canonical: `/${locale}/products`, languages: { "pt-BR": "/pt/products", en: "/en/products" } } };
}

export default async function Products({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <main id="main" className="t-mineral" data-tone="light">
      <div className="wrap">
        <header className="page-head">
          <p className="data chapter__mark">
            <span>EVORK</span> {t.catalog.title}
          </p>
          <Headline as="h1" lines={t.catalog.headline} />
          <p className="lead">{t.catalog.lead}</p>
        </header>
        <CatalogGrid locale={locale} t={t} />
      </div>
    </main>
  );
}
