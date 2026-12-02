import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import "../../styles/hero.css";
import "../../styles/sections.css";
import "../../styles/v2.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getDictionary, htmlLang, isLocale, locales } from "@/content/i18n";

// One variable family does display and text: the width axis is the brand's
// "evolution" device (see BRAND/BRAND_SYSTEM_V01.md). Mono for data.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

type Params = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export const dynamicParams = false;

export const viewport: Viewport = { themeColor: "#0b0d0f", colorScheme: "dark" };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    // Trocar pelo domínio de produção quando existir (canonical e Open Graph absolutos).
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3090"),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: `/${locale}`, languages: { "pt-BR": "/pt", en: "/en" } },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "EVORK. Work evolved." }],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: ["/og.jpg"] },
    icons: { icon: "/favicon.svg" },
  };
}

export default async function LocaleLayout({ children, params }: Params & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <html lang={htmlLang[locale]} className={`${archivo.variable} ${plexMono.variable} antialiased`}>
      <body className="grain">
        <noscript>
          <style>{`.hl__line>span,[data-reveal]{transform:none!important;opacity:1!important;clip-path:none!important}`}</style>
        </noscript>
        <SmoothScrollProvider>
          <Header locale={locale} t={t.nav} />
          {children}
          <Footer locale={locale} t={t} />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
