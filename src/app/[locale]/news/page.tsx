import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { getDictionary, isLocale } from "@/lib/i18n";
import { breadcrumbJsonLd, newsJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { news } = getDictionary(locale);
  return pageMetadata(locale, "news", news.title, news.description);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = getDictionary(locale).news;
  const fmt = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" });

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <JsonLd
        data={[
          newsJsonLd(locale, c.title, c.description, c.items),
          breadcrumbJsonLd(locale, [{ name: c.title, path: "news" }]),
        ]}
      />
      <h1 className="text-4xl font-light">{c.title}</h1>
      <p className="mt-4 text-neutral-500">{c.intro}</p>
      <ul className="mt-14 divide-y divide-neutral-200 border-y border-neutral-200">
        {c.items.map((item) => (
          <li key={item.title} className="py-8">
            <time dateTime={item.date} className="text-xs uppercase tracking-[0.18em] text-neutral-500">
              {fmt.format(new Date(item.date))}
            </time>
            <h2 className="mt-2 text-xl font-light">{item.title}</h2>
            <p className="mt-2 text-sm text-neutral-600">{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
