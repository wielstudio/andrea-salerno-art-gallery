import { thumbOf } from "@/lib/shop";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import SignatureWatermark from "@/components/SignatureWatermark";
import { COLLECTION_SLUGS, collectionCover, collectionPath } from "@/lib/collections";
import { getDictionary, isLocale } from "@/lib/i18n";
import { breadcrumbJsonLd, collectionsListJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { collections } = getDictionary(locale);
  return pageMetadata(locale, "collections", collections.title, collections.description);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = getDictionary(locale).collections;

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <JsonLd
        data={[
          collectionsListJsonLd(
            locale,
            c.title,
            c.description,
            c.items.map((item, i) => ({
              title: item.title,
              path: `collections/${COLLECTION_SLUGS[i]}`,
              image: collectionCover(i).image,
            })),
          ),
          breadcrumbJsonLd(locale, [{ name: c.title, path: "collections" }]),
        ]}
      />
      <h1 className="text-4xl font-light">{c.title}</h1>
      <p className="mt-4 max-w-xl text-neutral-500">{c.intro}</p>
      <ul className="mt-14 grid gap-10 md:grid-cols-3">
        {c.items.map((item, i) => (
          <li key={item.title}>
            <Link href={collectionPath(locale, i)} className="group block">
              <div className="zoom-img relative aspect-[4/5] overflow-hidden bg-neutral-100">
                <Image
                  src={thumbOf(collectionCover(i).image)}
                  alt={`${item.title} — ${collectionCover(i).title}`}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className={collectionCover(i).digital ? "object-contain p-2" : "object-cover"}
                />
                <SignatureWatermark size="md" />
              </div>
              <h2 className="mt-4 text-sm uppercase tracking-[0.18em] transition-opacity group-hover:opacity-60">{item.title}</h2>
              <p className="text-sm text-neutral-500">{item.year}</p>
              <p className="mt-2 text-sm text-neutral-600">{item.text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
