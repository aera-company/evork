import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/Contact";
import { Concept } from "@/components/v2/Concept";
import { Finale } from "@/components/v2/Finale";
import { HeroFilm } from "@/components/v2/HeroFilm";
import { HumanMoment, SilhouetteMoment } from "@/components/v2/HumanMoment";
import { Manifesto } from "@/components/v2/Manifesto";
import { Performance } from "@/components/v2/Performance";
import { ProductScene } from "@/components/v2/ProductScene";
import { Tco } from "@/components/v2/Tco";
import { Worlds } from "@/components/v2/Worlds";
import { getDictionary, isLocale } from "@/content/i18n";

/**
 * V02 director's cut. Dark and led by media, with one loud colour block (human)
 * and one light, mineral chapter (cost of use). One interaction idea per scene:
 * watch, read, light up, four panels, a photograph, dive, weave, calculate, gather.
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
      <Performance locale={locale} t={t} />
      <HumanMoment t={t} />
      <Worlds locale={locale} t={t} />
      <ProductScene locale={locale} t={t} />
      <SilhouetteMoment t={t} />
      <Tco locale={locale} t={t} />
      <Contact t={t} theme="mineral" />
      <Finale locale={locale} t={t} />
    </main>
  );
}
