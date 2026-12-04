import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductDetail from "@/components/ProductDetail";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { CATALOG, fromPrice, getItem, getWork, skuOf } from "@/lib/shop";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => CATALOG.map((i) => ({ locale, slug: i.slug })));
}

function titleOf(locale: Locale, slug: string) {
  const item = getItem(slug);
  if (!item) return null;
  const t = getDictionary(locale);
  const work = getWork(item.workId);
  const name = t.shop.products[item.productId].name;
  return {
    item,
    work,
    title: work ? `${name} — ${work.title}` : name,
    description: t.shop.products[item.productId].desc,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const info = titleOf(locale, slug);
  if (!info) return {};
  return pageMetadata(locale, `shop/${slug}`, info.title, info.description, {
    image: info.work?.image,
    imageAlt: `${info.title} — ${SITE.artist}`,
  });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const info = titleOf(locale, slug);
  if (!info) notFound();
  const t = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: info.title,
    description: info.description,
    image: info.work ? `${SITE.origin}${info.work.image}` : `${SITE.url}/hero-paper.jpg`,
    sku: skuOf(info.item.productId, info.item.workId),
    brand: { "@type": "Brand", name: SITE.name },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: fromPrice(info.item.productId),
      availability: "https://schema.org/InStock",
      url: `${SITE.url}/${locale}/shop/${slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetail locale={locale} t={t} item={info.item} />
    </>
  );
}
