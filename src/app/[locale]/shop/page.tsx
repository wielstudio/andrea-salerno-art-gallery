import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ShopListing from "@/components/ShopListing";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { shop } = getDictionary(locale);
  return pageMetadata(locale, "shop", shop.title, shop.description);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <h1 className="text-4xl font-light">{t.shop.title}</h1>
      <p className="mb-12 mt-4 max-w-xl text-neutral-500">{t.shop.intro}</p>
      <ShopListing locale={locale} t={t} />
    </div>
  );
}
