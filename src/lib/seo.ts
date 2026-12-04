import type { Metadata } from "next";
import { SITE } from "./site";
import { locales, type Locale } from "./i18n";

/** Metadata por página: canonical, hreflang (es/en/x-default) y Open Graph. */
export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const suffix = path ? `/${path}` : "";
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, `${SITE.url}/${l}${suffix}`]),
  );
  languages["x-default"] = `${SITE.url}/es${suffix}`;

  return {
    title,
    description,
    alternates: { canonical: `${SITE.url}/${locale}${suffix}`, languages },
    openGraph: {
      type: "website",
      siteName: SITE.title,
      title,
      description,
      url: `${SITE.url}/${locale}${suffix}`,
      locale: locale === "es" ? "es_AR" : "en_US",
      images: [{ url: `${SITE.url}/hero-paper.jpg`, width: 1365, height: 768, alt: SITE.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE.url}/hero-paper.jpg`] },
  };
}
