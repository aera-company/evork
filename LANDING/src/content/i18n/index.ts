import { en, type Dictionary } from "./en";
import { pt } from "./pt";

export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";
export const htmlLang: Record<Locale, string> = { pt: "pt-BR", en: "en" };

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
export type { Dictionary };
