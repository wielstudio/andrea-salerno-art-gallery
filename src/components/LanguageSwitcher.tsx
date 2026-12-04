"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOCALE_NAMES, locales, type Locale } from "@/lib/i18n";

/** Remembers the visitor's choice so the language-detecting root page does not override it. */
function remember(locale: Locale) {
  document.cookie = `as-locale=${locale}; path=/; max-age=31536000; samesite=lax`;
  try {
    localStorage.setItem("as-locale", locale);
  } catch {
    /* storage may be unavailable */
  }
}

/**
 * Language switcher. `menu` is a dropdown for the desktop nav; `inline` is a plain list for the
 * mobile menu and the footer. Every language is a real link (crawlable, with hrefLang).
 */
export default function LanguageSwitcher({
  locale,
  label,
  variant = "menu",
  onNavigate,
}: {
  locale: Locale;
  label: string;
  variant?: "menu" | "inline";
  onNavigate?: () => void;
}) {
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const rest = pathname.split("/").slice(2).join("/");
  const hrefFor = (l: Locale) => `/${l}${rest ? `/${rest}` : ""}`;
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const link = (l: Locale, className: string) => (
    <Link
      href={hrefFor(l)}
      translate="no"
      hrefLang={l}
      lang={l}
      aria-current={l === locale ? "true" : undefined}
      onClick={() => {
        remember(l);
        setOpen(false);
        onNavigate?.();
      }}
      className={className}
    >
      {LOCALE_NAMES[l]}
    </Link>
  );

  if (variant === "inline") {
    return (
      <ul aria-label={label} className="flex flex-wrap gap-x-4 gap-y-2">
        {locales.map((l) => (
          <li key={l}>{link(l, `text-sm ${l === locale ? "text-black underline underline-offset-4" : "text-neutral-600 hover:text-black"}`)}</li>
        ))}
      </ul>
    );
  }

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        translate="no"
        className="border border-black px-2.5 py-1 text-xs font-medium uppercase tracking-widest text-black transition-colors hover:bg-black hover:text-white"
      >
        {locale}
        <span aria-hidden="true" className="ml-1.5 inline-block text-[9px]">▾</span>
      </button>
      {open && (
        <ul className="animate-fade-down absolute right-0 top-full z-10 mt-2 min-w-36 border border-neutral-200 bg-white py-1 shadow-lg">
          {locales.map((l) => (
            <li key={l}>
              {link(l, `block px-4 py-2 text-sm hover:bg-neutral-100 ${l === locale ? "font-medium text-black" : "text-neutral-700"}`)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
