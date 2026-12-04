"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import PatreonBanner from "./PatreonBanner";
import ProductPreview from "./ProductPreview";
// Loaded only when the Stickers category is opened.
const StickerSheetBuilder = dynamic(() => import("./StickerSheetBuilder"));

const PAGE_SIZE = 24;

type Kind = "all" | "analog" | "digital";
type Sort = "default" | "asc" | "desc";

/** Order by the lowest price of each product; ties keep catalog order (stable sort). */
function sortItems(list: typeof CATALOG, sort: Sort) {
  if (sort === "default") return list;
  const dir = sort === "asc" ? 1 : -1;
  return [...list].sort((x, y) => dir * (fromPrice(x.productId) - fromPrice(y.productId)));
}
import type { Dictionary, Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import {
  CATALOG,
  MAX_PRICE,
  PRODUCTS,
  formatBoth,
  formatPrice,
  fromPrice,
  getProduct,
  getWork,
  type ProductId,
} from "@/lib/shop";

type Category = "all" | ProductId;

export default function ShopListing({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [category, setCategory] = useState<Category>("all");
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(MAX_PRICE);
  const [kind, setKind] = useState<Kind>("all");
  const [sort, setSort] = useState<Sort>("default");

  const counts = useMemo(() => {
    const c = new Map<ProductId, number>();
    CATALOG.forEach((i) => c.set(i.productId, (c.get(i.productId) ?? 0) + 1));
    return c;
  }, []);

  const items = useMemo(
    () =>
      sortItems(CATALOG.filter((i) => {
        if (category !== "all" && i.productId !== category) return false;
        const w = getWork(i.workId);
        if (kind === "digital" && !w?.digital) return false;
        // analog = physical originals and everything made from them
        if (kind === "analog" && (!w || w.digital)) return false;
        // keep the product if any of its variants falls inside the selected price range
        return getProduct(i.productId).prices.some((p) => p >= min && p <= max);
      }), sort),
    [category, min, max, kind, sort],
  );

  const filterKey = `${category}|${min}|${max}|${kind}|${sort}`;
  const [window_, setWindow] = useState({ key: filterKey, limit: PAGE_SIZE });
  const limit = window_.key === filterKey ? window_.limit : PAGE_SIZE;
  const visible = items.slice(0, limit);
  const hasMore = items.length > limit;
  const sentinel = useRef<HTMLLIElement | null>(null);

  // Infinite scroll: reveal the next batch when the sentinel nears the viewport.
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setWindow({ key: filterKey, limit: limit + PAGE_SIZE }),
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, limit, filterKey]);

  const dirty = category !== "all" || min !== 0 || max !== MAX_PRICE || kind !== "all" || sort !== "default";
  const reset = () => {
    setCategory("all");
    setMin(0);
    setMax(MAX_PRICE);
    setKind("all");
    setSort("default");
  };

  const f = t.shop.filters;
  const pill = (active: boolean) =>
    `flex w-full items-center justify-between px-3 py-2 text-left text-sm ${
      active ? "bg-black text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-black"
    }`;

  return (
    <div>
      <PatreonBanner t={t} className="mb-8" />

      <ul className="mb-10 flex flex-wrap gap-x-8 gap-y-2 text-xs uppercase tracking-[0.18em] text-neutral-600">
        <li>{t.footer.shipping.argentina}</li>
        <li>{t.footer.shipping.international}</li>
        <li>{t.footer.location}</li>
      </ul>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside aria-label={f.products} className="space-y-10 lg:sticky lg:top-24 lg:self-start">
          <div>
            <h2 className="mb-3 text-xs uppercase tracking-[0.18em] text-neutral-500">{f.products}</h2>
            <ul className="space-y-1">
              <li>
                <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={pill(category === "all")}>
                  {f.all}
                  <span className="text-xs opacity-60">{CATALOG.length}</span>
                </button>
              </li>
              {PRODUCTS.filter((p) => p.id !== "stickersheet").map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    aria-pressed={category === p.id}
                    onClick={() => setCategory(p.id)}
                    className={pill(category === p.id)}
                  >
                    {t.shop.categories[p.id]}
                    <span className="text-xs opacity-60">{counts.get(p.id) ?? 0}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-xs uppercase tracking-[0.18em] text-neutral-500">{f.type}</h2>
            <ul className="flex flex-wrap gap-2">
              {(["all", "analog", "digital"] as const).map((d) => (
                <li key={d}>
                  <button
                    type="button"
                    aria-pressed={kind === d}
                    onClick={() => setKind(d)}
                    className={`border px-4 py-2 text-sm ${
                      kind === d ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"
                    }`}
                  >
                    {d === "all" ? f.allTypes : d === "analog" ? f.analog : f.digital}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-xs uppercase tracking-[0.18em] text-neutral-500">{f.price}</h2>
            <p className="mb-4 text-sm">
              {formatPrice(locale, min)} – {formatPrice(locale, max)}
            </p>
            <label className="block text-xs text-neutral-500">
              {f.min}
              <input
                type="range"
                min={0}
                max={MAX_PRICE}
                step={5}
                value={min}
                onChange={(e) => setMin(Math.min(Number(e.target.value), max))}
                className="mt-1 w-full accent-black"
              />
            </label>
            <label className="mt-3 block text-xs text-neutral-500">
              {f.max}
              <input
                type="range"
                min={0}
                max={MAX_PRICE}
                step={5}
                value={max}
                onChange={(e) => setMax(Math.max(Number(e.target.value), min))}
                className="mt-1 w-full accent-black"
              />
            </label>
          </div>

          {dirty && (
            <button type="button" onClick={reset} className="text-xs uppercase tracking-[0.18em] text-neutral-500 underline underline-offset-4 hover:text-black">
              {f.clear}
            </button>
          )}
        </aside>

        <section aria-label={t.shop.title}>
          {category === "sticker" && <StickerSheetBuilder locale={locale} t={t} />}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p role="status" aria-live="polite" className="text-sm text-neutral-500">
              {visible.length} / {items.length} {f.results}
            </p>
            <label className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-neutral-500">
              {f.sort}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="border border-neutral-300 bg-white px-3 py-2 text-sm normal-case tracking-normal text-black hover:border-black focus:border-black focus:outline-none"
              >
                <option value="default">{f.sortDefault}</option>
                <option value="asc">{f.sortAsc}</option>
                <option value="desc">{f.sortDesc}</option>
              </select>
            </label>
          </div>
          {items.length === 0 ? (
            <p className="py-16 text-neutral-500">{f.none}</p>
          ) : (
            <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
              {visible.map((item) => {
                const work = getWork(item.workId);
                const product = t.shop.products[item.productId];
                return (
                  <li key={item.slug} className="animate-fade-in">
                    <Link href={`/${locale}/shop/${item.slug}`} className="group block">
                      <div className="flex aspect-square items-center justify-center overflow-hidden bg-neutral-100 transition-colors duration-500 group-hover:bg-neutral-200">
                        <div className="flex h-full w-full items-center justify-center transition-transform duration-700 group-hover:scale-105">
                          <ProductPreview
                            productId={item.productId}
                            image={work?.image ?? null}
                            alt={work ? `${product.name} — ${work.title} (${SITE.artist})` : `${product.name} — ${SITE.artist}`}
                            compact
                          />
                        </div>
                      </div>
                      <h3 className="mt-3 text-sm transition-opacity group-hover:opacity-60">{product.name}</h3>
                      {work && <p className="text-xs text-neutral-500">{work.title}</p>}
                      <p className="mt-1 text-sm">
                        {t.shop.from} {formatBoth(locale, fromPrice(item.productId))}
                        {item.productId === "subscription" && ` ${t.shop.perMonth}`}
                      </p>
                    </Link>
                  </li>
                );
              })}
              {hasMore && (
                <li ref={sentinel} className="col-span-full flex justify-center py-6">
                  <button
                    type="button"
                    onClick={() => setWindow({ key: filterKey, limit: limit + PAGE_SIZE })}
                    className="border border-black px-6 py-3 text-xs uppercase tracking-[0.18em] hover:bg-black hover:text-white"
                  >
                    {f.more} ({items.length - limit})
                  </button>
                </li>
              )}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
