import type { MetadataRoute } from "next";
import { NAV_ITEMS, defaultLocale, locales } from "@/lib/i18n";
import { COLLECTION_SLUGS, collectionCover, seriesOf } from "@/lib/collections";
import { CATALOG, WORKS, getWork } from "@/lib/shop";
import { absoluteAssetUrl, localizedUrl } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

type Entry = { path: string; images?: string[]; priority: number; changeFrequency: "weekly" | "monthly" };

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const entries: Entry[] = [
    { path: "", images: [`${SITE.url}/hero-paper.jpg`], priority: 1, changeFrequency: "weekly" },
    ...NAV_ITEMS.map((i): Entry => ({
      path: i.slug,
      images: i.slug === "gallery" ? WORKS.map((w) => absoluteAssetUrl(w.galleryImage ?? w.image)) : undefined,
      priority: i.slug === "shop" || i.slug === "gallery" || i.slug === "collections" ? 0.9 : 0.7,
      changeFrequency: i.slug === "news" || i.slug === "shop" ? "weekly" : "monthly",
    })),
    ...COLLECTION_SLUGS.map((c, idx): Entry => {
      const imgs = Array.from(
        new Set([collectionCover(idx).image, ...seriesOf(idx).map((s) => s.work.image)].map(absoluteAssetUrl)),
      );
      return { path: `collections/${c}`, images: imgs, priority: 0.8, changeFrequency: "monthly" };
    }),
    ...CATALOG.map((i): Entry => {
      const work = getWork(i.workId);
      return {
        path: `shop/${i.slug}`,
        images: work ? [absoluteAssetUrl(work.image)] : undefined,
        priority: i.productId === "original" || i.productId === "print" ? 0.7 : 0.6,
        changeFrequency: "monthly",
      };
    }),
  ];

  return entries.flatMap(({ path, images, priority, changeFrequency }) => {
    const languages = {
      ...Object.fromEntries(locales.map((x) => [x, localizedUrl(x, path)])),
      "x-default": localizedUrl(defaultLocale, path),
    };
    return locales.map((l) => ({
      url: localizedUrl(l, path),
      lastModified,
      changeFrequency,
      priority,
      ...(images?.length ? { images } : {}),
      alternates: { languages },
    }));
  });
}
