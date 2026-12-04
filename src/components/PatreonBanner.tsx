import type { Dictionary } from "@/lib/i18n";
import { SITE } from "@/lib/site";

/** Compact Patreon subscription bar, shared by the home page and the shop. */
export default function PatreonBanner({ t, className = "" }: { t: Dictionary; className?: string }) {
  return (
    <section
      aria-labelledby="patreon-banner"
      className={`flex flex-col items-start justify-between gap-3 bg-black px-8 py-4 text-white md:flex-row md:items-center ${className}`}
    >
      <div className="max-w-xl">
        <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-400">{t.shop.banner.kicker}</p>
        <h2 id="patreon-banner" className="mt-0.5 text-lg font-light">
          {t.shop.banner.title}
        </h2>
        <p className="mt-0.5 text-xs text-neutral-300">{t.shop.banner.text}</p>
      </div>
      <a
        href={SITE.patreon}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 border border-white px-5 py-2 text-xs uppercase tracking-[0.18em] hover:bg-white hover:text-black"
      >
        {t.shop.banner.cta}
      </a>
    </section>
  );
}
