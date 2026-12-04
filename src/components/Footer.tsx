import LanguageSwitcher from "./LanguageSwitcher";
import PatreonIcon from "./PatreonIcon";
import Link from "next/link";
import { NAV_ITEMS, type Dictionary, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export default function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="mt-24 border-t border-neutral-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="text-lg font-light tracking-[0.2em] text-black">{SITE.brand}</p>
          <p className="mt-3 text-sm text-neutral-500">{t.home.title}</p>
          <p className="mt-4 text-sm text-neutral-700">{t.footer.location}</p>
          <ul className="mt-2 space-y-1 text-xs text-neutral-500">
            <li>{t.footer.shipping.argentina}</li>
            <li>{t.footer.shipping.international}</li>
          </ul>
        </div>

        <nav aria-label={t.footer.sitemap}>
          <ul className="space-y-2 text-sm text-neutral-600">
            {NAV_ITEMS.map(({ slug, key }) => (
              <li key={slug}>
                <Link href={`/${locale}/${slug}`} className="hover:text-black">
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <a
            href={SITE.patreon}
            target="_blank"
            rel="noopener noreferrer me"
            className="inline-flex items-center gap-2 bg-black px-5 py-3 text-xs uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-80"
          >
            <PatreonIcon />
            {t.footer.support}
          </a>
          <a
            href={SITE.x}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={t.footer.follow}
            className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-black"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            {t.footer.follow}
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 border-t border-neutral-200 px-6 py-6 text-xs text-neutral-500">
        <span className="uppercase tracking-[0.18em]">{t.footer.payments}</span>
        <ul className="flex flex-wrap gap-2">
          {(["transfer", "crypto", "paypal", "mercadopago"] as const).map((m) => (
            <li key={m} className="border border-neutral-300 px-3 py-1 text-neutral-700">
              {t.footer.methods[m]}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-neutral-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.artist}. {t.footer.rights}
          </p>
          <LanguageSwitcher locale={locale} label={t.lang.label} variant="inline" />
          <p>
            {t.footer.madeBy}{" "}
            <a
              href={SITE.studio.url}
              target="_blank"
              rel="noopener"
              className="text-neutral-700 underline underline-offset-4 hover:text-black"
            >
              {SITE.studio.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
