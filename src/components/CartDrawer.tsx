"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import CheckoutPanel from "./CheckoutPanel";
import { useCart } from "./CartProvider";
import type { Dictionary, Locale } from "@/lib/i18n";
import { WORKS, formatBoth, priceOf, skuOf, thumbOf } from "@/lib/shop";

export default function CartDrawer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const { lines, open, setOpen, remove } = useCart();
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  if (!open) return null;

  const total = lines.reduce((sum, l) => sum + priceOf(l.productId, l.variant) * l.qty, 0);

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={t.shop.cart}>
      <button
        type="button"
        aria-label={t.nav.close}
        className="animate-fade-in absolute inset-0 bg-black/40"
        onClick={() => setOpen(false)}
      />
      <aside className="animate-slide-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
          <h2 className="text-sm uppercase tracking-[0.18em]">{t.shop.cart}</h2>
          <button type="button" onClick={() => setOpen(false)} className="text-xs uppercase tracking-[0.18em]">
            {t.nav.close}
          </button>
        </div>

        <ul className="flex-1 divide-y divide-neutral-200 overflow-y-auto px-6">
          {lines.length === 0 && <li className="py-10 text-sm text-neutral-500">{t.shop.empty}</li>}
          {lines.map((l) => {
            const work = WORKS.find((w) => w.id === l.workId);
            const product = t.shop.products[l.productId];
            return (
              <li key={l.key} className="flex gap-4 py-5">
                {work ? (
                  <Image src={thumbOf(work.image)} alt="" width={64} height={80} className="h-20 w-16 object-cover" />
                ) : (
                  <div className="flex h-20 w-16 items-center justify-center bg-black text-[9px] uppercase tracking-widest text-white">
                    {l.works ? "Sheet" : "Gift"}
                  </div>
                )}
                <div className="flex-1 text-sm">
                  <p className="font-medium">{work ? work.title : product.name}</p>
                  <p className="text-neutral-600">
                    {work ? `${product.name} · ` : ""}{product.variants[l.variant]}{l.shape ? ` · ${t.shop.shape[l.shape]}` : ""}{l.color ? ` · ${t.shop.color[l.color]}` : ""}
                  </p>
                  {l.works && (
                    <ul className="mt-2 flex flex-wrap gap-1">
                      {l.works.map((id, i) => {
                        const w = WORKS.find((x) => x.id === id);
                        return w ? (
                          <li key={i}>
                            <Image src={thumbOf(w.image)} alt="" width={24} height={24} className="h-6 w-6 rounded object-cover" />
                          </li>
                        ) : null;
                      })}
                    </ul>
                  )}
                  <p className="mt-1 font-mono text-xs text-neutral-400">{skuOf(l.productId, l.workId, l.variant)}</p>
                  <p className="mt-1 text-neutral-500">
                    {l.qty} × {formatBoth(locale, priceOf(l.productId, l.variant))}
                  </p>
                  <button
                    type="button"
                    onClick={() => remove(l.key)}
                    className="mt-2 text-xs uppercase tracking-[0.18em] text-neutral-500 hover:text-black"
                  >
                    {t.shop.remove}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        {paying ? (
          <CheckoutPanel locale={locale} t={t} lines={lines} total={total} onBack={() => setPaying(false)} />
        ) : (
          <div className="border-t border-neutral-200 px-6 py-5">
            <p className="flex justify-between text-sm">
              <span className="uppercase tracking-[0.18em]">{t.shop.total}</span>
              <span>{formatBoth(locale, total)}</span>
            </p>
            <button
              type="button"
              disabled={lines.length === 0}
              onClick={() => setPaying(true)}
              className="mt-4 w-full bg-black py-3 text-xs uppercase tracking-[0.18em] text-white disabled:opacity-40"
            >
              {t.shop.checkout}
            </button>
            <p className="mt-3 text-xs text-neutral-500">{t.shop.demo}</p>
          </div>
        )}
      </aside>
    </div>
  );
}
