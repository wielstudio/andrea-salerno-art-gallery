import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { getDictionary, isLocale } from "@/lib/i18n";
import { breadcrumbJsonLd, publicationsJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { publications } = getDictionary(locale);
  return pageMetadata(locale, "publications", publications.title, publications.description);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = getDictionary(locale).publications;

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <JsonLd
        data={[
          publicationsJsonLd(locale, c.title, c.description, c.items),
          breadcrumbJsonLd(locale, [{ name: c.title, path: "publications" }]),
        ]}
      />
      <h1 className="text-4xl font-light">{c.title}</h1>
      <p className="mt-4 max-w-xl text-neutral-500">{c.intro}</p>
      <ul className="mt-14 grid gap-10 md:grid-cols-2">
        {c.items.map((item) => (
          <li key={item.title} className="flex gap-6">
            <div className="aspect-[3/4] w-32 shrink-0 bg-neutral-100" />
            <div>
              <h2 className="text-sm uppercase tracking-[0.18em]">{item.title}</h2>
              <p className="text-sm text-neutral-500">{item.year}</p>
              <p className="mt-2 text-sm text-neutral-600">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
