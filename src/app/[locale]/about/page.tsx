import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary, isLocale } from "@/lib/i18n";
import { aboutJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import PatreonIcon from "@/components/PatreonIcon";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { about } = getDictionary(locale);
  return pageMetadata(locale, "about", about.title, about.description, { ogType: "profile" });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = getDictionary(locale).about;
  const a = c.accounts;
  const accounts = [
    { name: a.email, note: a.write, label: SITE.email, href: `mailto:${SITE.email}` },
    { name: a.patreon, icon: <PatreonIcon />, note: a.support, label: SITE.patreon.replace("https://www.", ""), href: SITE.patreon },
    { name: a.x, note: a.social, label: SITE.x.replace("https://", ""), href: SITE.x },
    { name: a.opensea, note: a.nft, label: SITE.opensea.replace("https://", ""), href: SITE.opensea },
    { name: a.rarible, note: a.nft, label: SITE.rarible.replace("https://", ""), href: SITE.rarible },
  ];

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <JsonLd
        data={[
          aboutJsonLd(locale, c.title, c.description),
          breadcrumbJsonLd(locale, [{ name: c.title, path: "about" }]),
        ]}
      />
      <h1 className="text-4xl font-light">{c.title}</h1>
      <p className="mt-8 leading-relaxed text-neutral-600">{c.body}</p>

      <section aria-labelledby="accounts" className="mt-16">
        <h2 id="accounts" className="text-2xl font-light">
          {a.title}
        </h2>
        <p className="mt-2 text-sm text-neutral-500">{a.intro}</p>
        <ul className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
          {accounts.map((acc) => {
            const external = acc.href.startsWith("http");
            return (
              <li key={acc.name}>
                <a
                  href={acc.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer me" } : {})}
                  className="group flex items-center justify-between gap-6 py-5"
                >
                  <span>
                    <span className="flex items-center gap-2 text-sm uppercase tracking-[0.18em]">
                      {acc.icon}
                      {acc.name}
                    </span>
                    <span className="block text-xs text-neutral-500">{acc.note}</span>
                  </span>
                  <span className="break-all text-right text-sm text-neutral-600 group-hover:text-black">
                    {acc.label} <span aria-hidden="true">{external ? "↗" : "→"}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
