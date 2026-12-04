import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Marquee from "@/components/Marquee";
import ContactForm from "@/components/ContactForm";
import { collectionCover, collectionPath } from "@/lib/collections";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { asset } from "@/lib/site";
import PatreonBanner from "@/components/PatreonBanner";
import ProductPreview from "@/components/ProductPreview";
import { featuredItems, formatPrice, fromPrice, getWork, thumbOf } from "@/lib/shop";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    ...pageMetadata(locale, "", t.home.title, t.home.description),
    title: { absolute: `andreasalerno — ${t.home.title}` },
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <section className="relative h-svh min-h-[560px] w-full overflow-hidden bg-[#e4dfd2]">
        <Image
          src={asset("/hero-paper.webp")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#e4dfd2]/90 via-[#e4dfd2]/40 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-16 text-black">
          <p className="animate-rise text-xs uppercase tracking-[0.3em]">{t.home.heroKicker}</p>
          <h1 className="animate-rise mt-4 max-w-3xl [animation-delay:120ms] text-4xl font-light leading-tight md:text-6xl">
            {t.home.heroTitle}
          </h1>
          <Link
            href={`/${locale}/collections`}
            className="animate-rise mt-8 w-fit border border-black [animation-delay:240ms] px-6 py-3 text-xs uppercase tracking-[0.18em] transition-colors hover:bg-black hover:text-white"
          >
            {t.home.heroCta}
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-24">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-light tracking-wide">{t.home.featured}</h2>
          <Link
            href={`/${locale}/collections`}
            className="text-xs uppercase tracking-[0.18em] text-neutral-500 hover:text-black"
          >
            {t.home.all}
          </Link>
        </div>
        <div className="mt-10 space-y-6">
          {[false, true].map((reverse) => {
            const order = reverse ? [...t.collections.items.keys()].reverse() : [...t.collections.items.keys()];
            return (
              <Marquee key={String(reverse)} reverse={reverse} duration={reverse ? 55 : 45}>
                {order.map((i) => {
                  const item = t.collections.items[i];
                  return (
                    <li key={item.title} className="w-56 shrink-0 sm:w-64">
                      <Link href={collectionPath(locale, i)} className="group block">
                        <div className="zoom-img relative aspect-[4/5] overflow-hidden bg-neutral-100">
                          <Image
                            src={thumbOf(collectionCover(i).image)}
                            alt={`${item.title} — ${collectionCover(i).title}`}
                            fill
                            sizes="256px"
                            className="object-cover"
                          />
                        </div>
                        <h3 className="mt-3 text-sm uppercase tracking-[0.18em] transition-opacity group-hover:opacity-60">
                          {item.title}
                        </h3>
                        <p className="text-sm text-neutral-500">{item.year}</p>
                      </Link>
                    </li>
                  );
                })}
              </Marquee>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="featured-products" className="mx-auto max-w-7xl px-6 pt-24">
        <div className="flex items-end justify-between">
          <h2 id="featured-products" className="text-2xl font-light tracking-wide">
            {t.home.products}
          </h2>
          <Link
            href={`/${locale}/shop`}
            className="text-xs uppercase tracking-[0.18em] text-neutral-500 hover:text-black"
          >
            {t.home.all}
          </Link>
        </div>
        <div className="mt-10">
          <Marquee duration={60}>
            {featuredItems().map((item) => {
              const work = getWork(item.workId);
              return (
                <li key={item.slug} className="w-52 shrink-0 sm:w-60">
                  <Link href={`/${locale}/shop/${item.slug}`} className="group block">
                    <div className="flex aspect-square items-center justify-center overflow-hidden bg-neutral-100 transition-colors duration-500 group-hover:bg-neutral-200">
                      <div className="flex w-full items-center justify-center transition-transform duration-700 group-hover:scale-105">
                        <ProductPreview productId={item.productId} image={work?.image ?? null} compact />
                      </div>
                    </div>
                    <h3 className="mt-3 text-sm transition-opacity group-hover:opacity-60">
                      {t.shop.products[item.productId].name}
                    </h3>
                    {work && <p className="text-xs text-neutral-500">{work.title}</p>}
                    <p className="mt-1 text-sm">
                      {t.shop.from} {formatPrice(locale, fromPrice(item.productId))}
                    </p>
                  </Link>
                </li>
              );
            })}
          </Marquee>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pt-16">
        <PatreonBanner t={t} />
      </div>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="relative mx-auto max-w-2xl px-6 pt-24"
      >
        <h2 id="contact-title" className="text-2xl font-light tracking-wide">
          {t.contact.title}
        </h2>
        <p className="mb-12 mt-3 text-neutral-500">{t.contact.intro}</p>
        <ContactForm locale={locale} t={t} />
      </section>
    </>
  );
}
