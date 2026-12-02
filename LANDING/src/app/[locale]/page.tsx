import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/Contact";
import { Concept } from "@/components/v2/Concept";
import { Finale } from "@/components/v2/Finale";
import { HeroFilm } from "@/components/v2/HeroFilm";
import { Manifesto } from "@/components/v2/Manifesto";
import { ProductScene } from "@/components/v2/ProductScene";
import { Worlds } from "@/components/v2/Worlds";
import { getDictionary, isLocale } from "@/content/i18n";

/**
 * V02: six scenes, dark, led by media. One interaction idea per scene:
 * watch, read, light up, dive, materialise, gather.
 * The editorial V01 is kept at /[locale]/v01. See docs/V02_STRUCTURE.md.
 */
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <main id="main" className="v2">
      <HeroFilm t={t} />
      <Manifesto locale={locale} t={t} />
      <Concept t={t} />
      <Worlds locale={locale} t={t} />
      <ProductScene locale={locale} t={t} />
      <Finale locale={locale} t={t} />
      <Contact t={t} theme="deep" />
    </main>
  );
}
