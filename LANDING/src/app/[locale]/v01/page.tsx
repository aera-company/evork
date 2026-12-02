import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Closing } from "@/components/sections/Closing";
import { Collection } from "@/components/sections/Collection";
import { ColorSystem } from "@/components/sections/ColorSystem";
import { Contact } from "@/components/sections/Contact";
import { HeroSequence } from "@/components/sections/HeroSequence";
import { HumanStory } from "@/components/sections/HumanStory";
import { IndustryStory } from "@/components/sections/IndustryStory";
import { Lab } from "@/components/sections/Lab";
import { MaterialSequence } from "@/components/sections/MaterialSequence";
import { PerformanceStory } from "@/components/sections/PerformanceStory";
import { ProductReveal } from "@/components/sections/ProductReveal";
import { getDictionary, isLocale } from "@/content/i18n";

export const metadata: Metadata = { title: "EVORK V01 (arquivo)", robots: { index: false, follow: false } };

/**
 * V01 (editorial), kept for reference. The live home is V02 (see ../page.tsx).
 * Narrative order. The hero's scroll ends inside the material (match cut), so
 * Material science comes second and the human chapter follows the four
 * performance objectives. See LANDING/docs/DECISIONS_V01.md.
 */
export default async function HomeV01({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <main id="main">
      <HeroSequence locale={locale} t={t} />
      <MaterialSequence locale={locale} t={t} />
      <PerformanceStory t={t} />
      <HumanStory locale={locale} t={t} />
      <ProductReveal locale={locale} t={t} />
      <ColorSystem locale={locale} t={t} />
      <IndustryStory locale={locale} t={t} />
      <Collection locale={locale} t={t} />
      <Lab t={t} />
      <Closing locale={locale} t={t} />
      <Contact t={t} />
    </main>
  );
}
