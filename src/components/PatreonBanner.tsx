import type { Dictionary } from "@/lib/i18n";
import { SITE } from "@/lib/site";

/** Slim Patreon bar (about the height of an input), shared by the home page and the shop. */
export default function PatreonBanner({ t, className = "" }: { t: Dictionary; className?: string }) {
  return (
    <section
      aria-label="Patreon"
      className={`flex items-center justify-between gap-4 bg-black px-5 py-2 text-white ${className}`}
    >
      <p className="truncate text-sm font-light">{t.shop.banner.title}</p>
      <a
        href={SITE.patreon}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 border border-white px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] hover:bg-white hover:text-black"
      >
        {t.shop.banner.cta}
      </a>
    </section>
  );
}
