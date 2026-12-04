"use client";

import { useParams } from "next/navigation";
import NotFoundView from "@/components/NotFoundView";
import { defaultLocale, getDictionary, isLocale } from "@/lib/i18n";

/** Shown inside the site layout (nav + footer) when a page of a valid language does not exist. */
export default function NotFound() {
  const { locale } = useParams<{ locale: string }>();
  const lang = isLocale(locale) ? locale : defaultLocale;
  const n = getDictionary(lang).notFound;
  return <NotFoundView title={n.title} text={n.text} cta={n.cta} href={`/${lang}`} />;
}
