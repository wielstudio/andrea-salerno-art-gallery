import type { MetadataRoute } from "next";
import { NAV_ITEMS, locales } from "@/lib/i18n";
import { COLLECTION_SLUGS } from "@/lib/collections";
import { CATALOG } from "@/lib/shop";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

// GitHub Pages serves directories with a trailing slash (trailingSlash: true), matching the canonical URLs.
const slash = process.env.NEXT_PUBLIC_STATIC_SITE === "true" ? "/" : "";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...NAV_ITEMS.map((i) => i.slug),
    ...COLLECTION_SLUGS.map((c) => `collections/${c}`),
    ...CATALOG.map((i) => `shop/${i.slug}`),
  ];
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: `${SITE.url}/${l}${p ? `/${p}` : ""}${slash}`,
      changeFrequency: p === "news" ? ("weekly" as const) : ("monthly" as const),
      priority: p === "" ? 1 : p.startsWith("shop/") ? 0.5 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((x) => [x, `${SITE.url}/${x}${p ? `/${p}` : ""}${slash}`]),
        ),
      },
    })),
  );
}
