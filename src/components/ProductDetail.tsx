"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import HoverZoom from "./HoverZoom";
import ProductPreview from "./ProductPreview";
import SignatureWatermark from "./SignatureWatermark";
import type { Dictionary, Locale } from "@/lib/i18n";
import {
  CATALOG,
  WORKS,
  formatBoth,
  formatPrice,
  getProduct,
  getWork,
  skuOf,
  workCode,
  thumbOf,
  type CatalogItem,
  type StickerShape,
  type TshirtColor,
  TSHIRT_COLORS,
} from "@/lib/shop";
import { SITE } from "@/lib/site";

export default function ProductDetail({ locale, t, item }: { locale: Locale; t: Dictionary; item: CatalogItem }) {
  const { add } = useCart();
  const [variant, setVariant] = useState(0);
  const [flash, setFlash] = useState(false);
  const [shape, setShape] = useState<StickerShape>("square");
  const [color, setColor] = useState<TshirtColor>("black");

  const work = getWork(item.workId);
  const product = getProduct(item.productId);
  const texts = t.shop.products[item.productId];
  const price = product.prices[variant] ?? product.prices[0];
  const isSubscription = item.productId === "subscription";
  const isTshirt = item.productId === "tshirt";
  const isSticker = item.productId === "sticker";
  const isCommission = item.productId === "commission";
  const isPhysical = !["download", "wallpaper", "giftcard", "subscription"].includes(item.productId);

  function onAdd() {
    add({ workId: item.workId, productId: item.productId, variant, ...(isSticker && { shape }), ...(isTshirt && { color }) });
    setFlash(true);
    setTimeout(() => setFlash(false), 1800);
  }

  const sameProduct = (workId: string) => CATALOG.find((i) => i.productId === item.productId && i.workId === workId);
  const sameWork = CATALOG.filter((i) => work && i.workId === work.id && i.productId !== item.productId);

  return (
    <div className="mx-auto max-w-[1500px] px-6 pb-12 pt-28">
      <Link href={`/${locale}/shop`} className="text-xs uppercase tracking-[0.18em] text-neutral-500 hover:text-black">
        ← {t.shop.back}
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <HoverZoom className="min-h-[480px] bg-neutral-100 p-8 lg:sticky lg:top-24 lg:h-[min(760px,calc(100vh-7rem))]">
          <ProductPreview
            productId={item.productId}
            image={work?.image ?? null}
            alt={work ? `${texts.name} — ${work.title} (${SITE.artist})` : `${texts.name} — ${SITE.artist}`}
            shape={shape}
            color={color}
          />
        </HoverZoom>

        <div>
          <h1 className="text-3xl font-light">{texts.name}</h1>
          {work && (
            <p className="mt-1 text-neutral-500">
              {work.title} · {work.year} · <span className="font-mono text-sm">{workCode(work)}</span>
            </p>
          )}
          <p className="mt-3 text-xs uppercase tracking-[0.18em] text-neutral-500">
            {t.shop.sku}: <span className="font-mono">{skuOf(item.productId, item.workId, variant)}</span>
          </p>
          <p className="mt-6 text-sm text-neutral-600">{texts.desc}</p>

          <h2 className="mt-10 text-xs uppercase tracking-[0.18em] text-neutral-500">{t.shop.variant}</h2>
          <div className="mt-4 flex flex-wrap gap-3" role="radiogroup" aria-label={texts.name}>
            {texts.variants.map((label, i) => (
              <button
                key={label}
                type="button"
                role="radio"
                aria-checked={i === variant}
                onClick={() => setVariant(i)}
                className={`border px-4 py-2 text-sm ${
                  i === variant ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"
                }`}
              >
                {label} · {formatPrice(locale, product.prices[i])}
                {isSubscription && ` ${t.shop.perMonth}`}
              </button>
            ))}
          </div>

          {isTshirt && (
            <>
              <h2 className="mt-8 text-xs uppercase tracking-[0.18em] text-neutral-500">{t.shop.color.label}</h2>
              <div className="mt-4 flex gap-3" role="radiogroup" aria-label={t.shop.color.label}>
                {TSHIRT_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    role="radio"
                    aria-checked={color === c}
                    onClick={() => setColor(c)}
                    className={`flex items-center gap-3 border px-4 py-2 text-sm ${
                      color === c ? "border-black ring-1 ring-black" : "border-neutral-300 hover:border-black"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-block h-4 w-4 rounded-full border border-neutral-400 ${
                        { black: "bg-neutral-900", white: "bg-white", gray: "bg-neutral-400" }[c]
                      }`}
                    />
                    {t.shop.color[c]}
                  </button>
                ))}
              </div>
            </>
          )}

          {isSticker && (
            <>
              <h2 className="mt-8 text-xs uppercase tracking-[0.18em] text-neutral-500">{t.shop.shape.label}</h2>
              <div className="mt-4 flex gap-3" role="radiogroup" aria-label={t.shop.shape.label}>
                {(["square", "rect"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={shape === s}
                    onClick={() => setShape(s)}
                    className={`flex items-center gap-3 border px-4 py-2 text-sm ${
                      shape === s ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"
                    }`}
                  >
                    <span aria-hidden="true" className={`inline-block border-2 border-current ${s === "square" ? "h-4 w-4" : "h-4 w-6"}`} />
                    {t.shop.shape[s]}
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <p className="text-2xl font-light">
              {isCommission && `${t.shop.from} `}{formatBoth(locale, price)}
              {isSubscription && <span className="text-sm text-neutral-500"> {t.shop.perMonth}</span>}
            </p>
            {isSubscription ? (
              <a
                href={SITE.patreon}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black px-8 py-3 text-xs uppercase tracking-[0.18em] text-white hover:opacity-80"
              >
                {t.shop.banner.cta}
              </a>
            ) : isCommission ? (
              <Link
                href={`/${locale}/contact`}
                className="bg-black px-8 py-3 text-xs uppercase tracking-[0.18em] text-white hover:opacity-80"
              >
                {t.shop.quote}
              </Link>
            ) : (
              <button
                type="button"
                onClick={onAdd}
                className="bg-black px-8 py-3 text-xs uppercase tracking-[0.18em] text-white hover:opacity-80"
              >
                {t.shop.add}
              </button>
            )}
            <p role="status" aria-live="polite" className="text-sm text-neutral-500">
              {flash && t.shop.added}
            </p>
          </div>
          <p className="mt-6 text-xs text-neutral-500">{isCommission ? t.shop.quoteNote : t.shop.demo}</p>
          {isPhysical && (
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-neutral-600">
              {t.footer.shipping.argentina} · {t.footer.shipping.international}
            </p>
          )}

          {work && (
            <>
              <h2 className="mt-12 text-xs uppercase tracking-[0.18em] text-neutral-500">{t.shop.otherWorks}</h2>
              <ul className="mt-4 grid grid-cols-6 gap-2">
                {WORKS.map((w) => {
                  const target = sameProduct(w.id);
                  if (!target) return null;
                  return (
                    <li key={w.id}>
                      <Link
                        href={`/${locale}/shop/${target.slug}`}
                        aria-label={w.title}
                        aria-current={w.id === work.id ? "true" : undefined}
                        className={`zoom-img relative block aspect-[4/5] overflow-hidden ${
                          w.id === work.id ? "outline outline-2 outline-offset-2 outline-black" : "opacity-70 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={thumbOf(w.image)}
                          alt=""
                          fill
                          sizes="80px"
                          className={w.digital ? "bg-neutral-100 object-contain p-1" : "object-cover"}
                        />
                        <SignatureWatermark size="xs" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {sameWork.length > 0 && (
                <>
              <h2 className="mt-10 text-xs uppercase tracking-[0.18em] text-neutral-500">{t.shop.otherFormats}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {sameWork.map((i) => (
                  <li key={i.slug}>
                    <Link
                      href={`/${locale}/shop/${i.slug}`}
                      className="block border border-neutral-300 px-3 py-2 text-sm hover:border-black"
                    >
                      {t.shop.categories[i.productId]}
                    </Link>
                  </li>
                ))}
              </ul>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
