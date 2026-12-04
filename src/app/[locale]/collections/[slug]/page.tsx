import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import SignatureWatermark from "@/components/SignatureWatermark";
import { COLLECTION_SLUGS, collectionCover, seriesOf } from "@/lib/collections";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { breadcrumbJsonLd, collectionDetailJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { mainSlug, thumbOf } from "@/lib/shop";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => COLLECTION_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const index = COLLECTION_SLUGS.indexOf(slug as (typeof COLLECTION_SLUGS)[number]);
  if (!isLocale(locale) || index < 0) return {};
  const item = getDictionary(locale).collections.items[index];
  const cover = collectionCover(index);
  return pageMetadata(locale, `collections/${slug}`, item.title, item.text, {
    image: cover.image,
    imageAlt: `${item.title} — ${SITE.artist}`,
  });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  const index = COLLECTION_SLUGS.indexOf(slug as (typeof COLLECTION_SLUGS)[number]);
  if (!isLocale(locale) || index < 0) notFound();
  const t = getDictionary(locale);
  const c = t.collections;
  const item = c.items[index];
  const series = seriesOf(index);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-12 pt-28">
      <JsonLd
        data={[
          collectionDetailJsonLd(
            locale,
            slug,
            item.title,
            item.text,
            series.map((s) => s.work),
          ),
          breadcrumbJsonLd(locale, [
            { name: c.title, path: "collections" },
            { name: item.title, path: `collections/${slug}` },
          ]),
        ]}
      />
      <Link href={`/${locale}/collections`} className="text-xs uppercase tracking-[0.18em] text-neutral-500 hover:text-black">
        ← {c.back}
      </Link>
      <h1 className="mt-8 text-4xl font-light">{item.title}</h1>
      <p className="mt-2 text-neutral-500">{item.year}</p>
      <p className="mt-4 max-w-xl text-neutral-600">{item.text}</p>

      <h2 className="mb-8 mt-16 text-xs uppercase tracking-[0.18em] text-neutral-500">{c.series}</h2>
      <ul className="grid gap-10 md:grid-cols-3">
        {series.map((s) => (
          <li key={s.n}>
            <Link href={`/${locale}/shop/${mainSlug(s.work)}`} className="group block">
              <div className="zoom-img relative aspect-[4/5] overflow-hidden bg-neutral-100">
                <Image
                  src={thumbOf(s.work.image)}
                  alt={`${item.title} — ${c.series} ${s.n}`}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className={s.work.digital ? "object-contain p-2" : "object-cover"}
                />
                <SignatureWatermark size="md" />
              </div>
              <h3 className="mt-4 text-sm uppercase tracking-[0.18em] transition-opacity group-hover:opacity-60">
                {c.series} {s.n}
              </h3>
              <p className="text-sm text-neutral-500">
                {s.pieces} {c.pieces} · {s.work.title}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-neutral-500 group-hover:text-black">
                {s.work.digital ? c.viewPrint : c.viewOriginal}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
