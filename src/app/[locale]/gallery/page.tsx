import { notFound } from "next/navigation";
import type { Metadata } from "next";
import GalleryViewer, { type GalleryItem } from "@/components/GalleryViewer";
import JsonLd from "@/components/JsonLd";
import { getDictionary, isLocale } from "@/lib/i18n";
import { breadcrumbJsonLd, galleryJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { WORKS, mainSlug, thumbOf, workCode } from "@/lib/shop";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { gallery } = getDictionary(locale);
  return pageMetadata(locale, "gallery", gallery.title, gallery.description);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const g = t.gallery;
  const f = t.shop.filters;

  const items: GalleryItem[] = WORKS.map((w) => ({
    id: w.id,
    title: w.title,
    year: w.year,
    code: workCode(w),
    thumb: thumbOf(w.galleryImage ?? w.image),
    full: w.galleryImage ?? w.image,
    href: `/${locale}/shop/${mainSlug(w)}`,
    digital: w.digital,
  }));

  return (
    <div className="mx-auto max-w-[1760px] px-6 py-20 lg:px-10">
      <JsonLd
        data={[
          galleryJsonLd(locale, g.title, g.description, WORKS),
          breadcrumbJsonLd(locale, [{ name: g.title, path: "gallery" }]),
        ]}
      />
      <h1 className="text-4xl font-light">{g.title}</h1>
      <p className="mt-4 max-w-2xl text-neutral-500">{g.intro}</p>
      <GalleryViewer
        items={items}
        labels={{
          all: f.allTypes,
          analog: f.analog,
          digital: f.digital,
          prev: g.prev,
          next: g.next,
          close: t.nav.close,
          fullscreen: g.fullscreen,
          view: g.view,
          of: g.of,
        }}
      />
    </div>
  );
}
