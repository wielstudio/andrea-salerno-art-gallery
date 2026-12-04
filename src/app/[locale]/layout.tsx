import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CartProvider from "@/components/CartProvider";
import CartDrawerLazy from "@/components/CartDrawerLazy";
import BackToTop from "@/components/BackToTop";
import CookieNotice from "@/components/CookieNotice";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.title}` },
  robots: { index: true, follow: true },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ArtGallery",
    name: SITE.name,
    url: `${SITE.url}/${locale}`,
    image: `${SITE.url}/hero-paper.jpg`,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.location.city,
      addressCountry: SITE.location.countryCode,
    },
    sameAs: [SITE.patreon, SITE.x, SITE.opensea, SITE.rarible],
    inLanguage: locale,
  };

  return (
    <html lang={locale} className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-black focus:px-4 focus:py-2 focus:text-white"
        >
          {t.nav.skip}
        </a>
        <CartProvider>
          <Nav locale={locale} t={t} />
          <CartDrawerLazy locale={locale} t={t} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer locale={locale} t={t} />
          <BackToTop label={t.nav.top} />
          <CookieNotice text={t.cookies.text} ok={t.cookies.ok} />
        </CartProvider>
      </body>
    </html>
  );
}
