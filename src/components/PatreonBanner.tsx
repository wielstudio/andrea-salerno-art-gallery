import type { Dictionary } from "@/lib/i18n";
import PatreonIcon from "./PatreonIcon";
import { SITE } from "@/lib/site";

/** Slim Patreon bar (about the height of an input), shared by the home page and the shop. */
export default function PatreonBanner({ t, className = "" }: { t: Dictionary; className?: string }) {
  return (
    <section
      aria-label="Patreon"
      className={`flex items-center justify-between gap-4 bg-black px-5 py-2 text-white ${className}`}
    >
      <p className="flex min-w-0 items-center gap-3 text-sm font-light">
        <PatreonIcon className="h-5 w-5" />
        <span className="truncate">{t.shop.banner.title}</span>
      </p>
      <a
        href={SITE.patreon}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-2 border border-white px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] hover:bg-white hover:text-black"
      >
        <PatreonIcon className="h-3.5 w-3.5" />
        {t.shop.banner.cta}
      </a>
    </section>
  );
}
