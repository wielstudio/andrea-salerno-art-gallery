"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS, type Dictionary, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { useScrolled } from "@/lib/useScrolled";
import CartButton from "./CartButton";

export default function Nav({ locale, t }: { locale: Locale; t: Dictionary }) {
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const other: Locale = locale === "es" ? "en" : "es";
  const rest = pathname.split("/").slice(2).join("/");
  const switchHref = `/${other}${rest ? `/${rest}` : ""}`;

  return (
    <header className={`sticky top-0 z-50 -mb-16 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-white/30 bg-white/65 backdrop-blur-xl backdrop-saturate-150"
          : "border-neutral-200 bg-white"
      }`}>
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6"
      >
        <Link
          href={`/${locale}`}
          className="text-lg font-light tracking-[0.2em] text-black"
          onClick={() => setOpen(false)}
        >
          {SITE.brand}
        </Link>

        <div className="flex items-center gap-6">
        <ul className="hidden items-center gap-6 lg:gap-8 md:flex">
          {NAV_ITEMS.map(({ slug, key }) => {
            const href = `/${locale}/${slug}`;
            const active = pathname === href;
            return (
              <li key={slug}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`text-xs uppercase tracking-[0.18em] transition-colors hover:text-black ${
                    active ? "text-black" : "text-neutral-700"
                  }`}
                >
                  {t.nav[key]}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href={switchHref}
              hrefLang={other}
              lang={other}
              aria-label={t.lang.switchTo}
              className="border border-black px-2.5 py-1 text-xs font-medium uppercase tracking-widest text-black transition-colors hover:bg-black hover:text-white"
            >
              {other}
            </Link>
          </li>
        </ul>

        <CartButton label={t.shop.cart} />

        <button
          type="button"
          className="text-xs uppercase tracking-[0.18em] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? t.nav.close : t.nav.menu}
        </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="animate-fade-down flex flex-col gap-5 border-t border-neutral-200 bg-white px-6 py-6 md:hidden"
        >
          {NAV_ITEMS.map(({ slug, key }) => (
            <li key={slug}>
              <Link
                href={`/${locale}/${slug}`}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.18em] text-black"
              >
                {t.nav[key]}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={switchHref}
              hrefLang={other}
              lang={other}
              onClick={() => setOpen(false)}
              className="text-sm uppercase tracking-[0.18em] text-black"
            >
              {t.lang.switchTo} ({other.toUpperCase()})
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}
