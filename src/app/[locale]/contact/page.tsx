import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { getDictionary, isLocale } from "@/lib/i18n";
import { breadcrumbJsonLd, contactJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { contact } = getDictionary(locale);
  return pageMetadata(locale, "contact", contact.title, contact.description);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <div className="relative mx-auto max-w-2xl px-6 py-20">
      <JsonLd
        data={[
          contactJsonLd(locale, t.contact.title, t.contact.description),
          breadcrumbJsonLd(locale, [{ name: t.contact.title, path: "contact" }]),
        ]}
      />
      <h1 className="text-4xl font-light">{t.contact.title}</h1>
      <p className="mb-14 mt-4 text-neutral-500">{t.contact.intro}</p>
      <ContactForm locale={locale} t={t} />
    </div>
  );
}
