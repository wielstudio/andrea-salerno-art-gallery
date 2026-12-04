import type { Metadata } from "next";
import { SITE } from "./site";
import { OG_LOCALES, locales, type Locale } from "./i18n";

// GitHub Pages serves directories with a trailing slash (trailingSlash: true); canonical URLs must match it.
const slash = process.env.NEXT_PUBLIC_STATIC_SITE === "true" ? "/" : "";

/** Absolute URL of a page in a given language (path without leading slash). */
export const localizedUrl = (locale: Locale, path: string) => `${SITE.url}/${locale}${path ? `/${path}` : ""}${slash}`;

/**
 * Per-page metadata for a multilingual site: self-referencing canonical, hreflang for every language
 * plus x-default (the language-detecting root), and Open Graph with alternate locales.
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, localizedUrl(l, path)]));
  languages["x-default"] = `${SITE.url}/`;
  const url = localizedUrl(locale, path);

  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      siteName: SITE.title,
      title,
      description,
      url,
      locale: OG_LOCALES[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => OG_LOCALES[l]),
      images: [{ url: `${SITE.url}/hero-paper.jpg`, width: 1365, height: 768, alt: SITE.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE.url}/hero-paper.jpg`] },
  };
}
