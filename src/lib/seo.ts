import type { Metadata } from "next";
import { BASE_PATH, SITE } from "./site";
import { OG_LOCALES, defaultLocale, locales, type Locale } from "./i18n";

// GitHub Pages serves directories with a trailing slash (trailingSlash: true); canonical URLs must match it.
const slash = process.env.NEXT_PUBLIC_STATIC_SITE === "true" ? "/" : "";

/** Absolute URL of a page in a given language (path without leading slash). */
export const localizedUrl = (locale: Locale, path: string) => `${SITE.url}/${locale}${path ? `/${path}` : ""}${slash}`;

/**
 * Turns a public asset path (either plain like `/hero-paper.jpg` or already prefixed via `asset()`)
 * into a full absolute URL without double-prefixing `BASE_PATH`.
 */
export function absoluteAssetUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  if (BASE_PATH && path.startsWith(`${BASE_PATH}/`)) return `${SITE.origin}${path}`;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export type PageMetaOptions = {
  /** Custom Open Graph / Twitter image (relative public path or `asset()` path). */
  image?: string;
  imageAlt?: string;
  ogType?: "website" | "profile";
};

/**
 * Per-page metadata for a multilingual site: self-referencing canonical, hreflang for every language
 * plus x-default pointing to the default-locale version of the same page, and Open Graph / Twitter cards.
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  options?: PageMetaOptions,
): Metadata {
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, localizedUrl(l, path)]));
  languages["x-default"] = localizedUrl(defaultLocale, path);
  const url = localizedUrl(locale, path);

  const ogImage = options?.image
    ? { url: absoluteAssetUrl(options.image), alt: options.imageAlt ?? title }
    : { url: `${SITE.url}/hero-paper.jpg`, width: 1365, height: 768, alt: options?.imageAlt ?? SITE.title };

  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: options?.ogType ?? "website",
      siteName: SITE.title,
      title,
      description,
      url,
      locale: OG_LOCALES[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => OG_LOCALES[l]),
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}
