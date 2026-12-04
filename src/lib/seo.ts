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
    locales.map((l) => [l, `/${l}${suffix}`]),
  );
  languages["x-default"] = `/es${suffix}`;

  return {
    title,
    description,
    alternates: { canonical: `/${locale}${suffix}`, languages },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title,
      description,
      url: `/${locale}${suffix}`,
      locale: locale === "es" ? "es_AR" : "en_US",
      images: [{ url: "/hero-collage.jpg", width: 1200, height: 675, alt: SITE.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/hero-collage.jpg"] },
  };
}
