import { de } from "./dictionaries/de";
import { en } from "./dictionaries/en";
import { es } from "./dictionaries/es";
import { fr } from "./dictionaries/fr";
import { it } from "./dictionaries/it";
import { ja } from "./dictionaries/ja";
import { nl } from "./dictionaries/nl";
import type { Dictionary } from "./dictionaries/types";

export type { Dictionary };

export const locales = ["es", "en", "nl", "it", "de", "fr", "ja"] as const;
export type Locale = (typeof locales)[number];
/** Language used when nothing else matches (also the x-default fallback for visitors without a preference). */
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Each language written in itself, for the language switcher. */
export const LOCALE_NAMES: Record<Locale, string> = {
  es: "Español",
  en: "English",
  nl: "Nederlands",
  it: "Italiano",
  de: "Deutsch",
  fr: "Français",
  ja: "日本語",
};

/** Open Graph locale per language (language_TERRITORY). */
export const OG_LOCALES: Record<Locale, string> = {
  es: "es_AR",
  en: "en_US",
  nl: "nl_NL",
  it: "it_IT",
  de: "de_DE",
  fr: "fr_FR",
  ja: "ja_JP",
};

/** BCP 47 tag used to format prices and dates. */
export const INTL_LOCALES: Record<Locale, string> = {
  es: "es-AR",
  en: "en-US",
  nl: "nl-NL",
  it: "it-IT",
  de: "de-DE",
  fr: "fr-FR",
  ja: "ja-JP",
};

/** Fallback by country (ISO 3166-1 alpha-2) when the browser language is not one of ours. */
const COUNTRY_LOCALE: Record<string, Locale> = {
  NL: "nl", BE: "nl", SR: "nl",
  IT: "it", SM: "it", VA: "it",
  DE: "de", AT: "de", LI: "de", CH: "de",
  FR: "fr", LU: "fr", MC: "fr",
  JP: "ja",
  AR: "es", ES: "es", MX: "es", CL: "es", CO: "es", PE: "es", UY: "es", PY: "es", BO: "es", EC: "es", VE: "es",
};

/**
 * Picks a language from the browser's preferences (Accept-Language, in order), then from the
 * visitor's country, then the default. Pure, so the proxy and tests can share it.
 */
export function detectLocale(acceptLanguage?: string | null, country?: string | null): Locale {
  const prefs = (acceptLanguage ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .filter((p) => p.lang && !Number.isNaN(p.q))
    .sort((a, b) => b.q - a.q);
  for (const { lang } of prefs) if (isLocale(lang)) return lang;
  return COUNTRY_LOCALE[(country ?? "").toUpperCase()] ?? defaultLocale;
}

export const NAV_ITEMS = [
  { slug: "collections", key: "collections" },
  { slug: "gallery", key: "gallery" },
  { slug: "shop", key: "shop" },
  { slug: "publications", key: "publications" },
  { slug: "news", key: "news" },
  { slug: "about", key: "about" },
  { slug: "contact", key: "contact" },
] as const;

const dictionaries: Record<Locale, Dictionary> = { es, en, nl, it, de, fr, ja };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
