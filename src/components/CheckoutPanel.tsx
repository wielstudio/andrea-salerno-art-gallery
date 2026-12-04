"use client";

import { useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { WORKS, formatArs, formatPrice, priceOf, skuOf, type CartLine } from "@/lib/shop";
import { SITE } from "@/lib/site";

type Method = "mercadopago" | "paypal" | "transfer" | "crypto";
const METHODS: Method[] = ["mercadopago", "paypal", "transfer", "crypto"];

export default function CheckoutPanel({
  locale,
  t,
  lines,
  total,
  onBack,
}: {
  locale: Locale;
  t: Dictionary;
  lines: CartLine[];
  total: number;
  onBack: () => void;
}) {
  const [method, setMethod] = useState<Method>("mercadopago");
  const p = t.shop.pay;

  const summary = lines
    .map((l) => {
      const work = WORKS.find((w) => w.id === l.workId);
      const prod = t.shop.products[l.productId];
      return `- [${skuOf(l.productId, l.workId, l.variant)}] ${work ? `${work.title} · ` : ""}${prod.name} (${prod.variants[l.variant]}${l.shape ? `, ${t.shop.shape[l.shape]}` : ""}${l.color ? `, ${t.shop.color[l.color]}` : ""}) x${l.qty} = ${formatPrice(locale, priceOf(l.productId, l.variant) * l.qty)}`;
    })
    .join("\n");
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(`${p.orderSubject} (${p.methods[method]})`)}&body=${encodeURIComponent(
    `${summary}\n\n${t.shop.total}: ${formatPrice(locale, total)} / ${formatArs(locale, total)}\n${p.methods[method]}`,
  )}`;

  const cta = "block w-full bg-black py-3 text-center text-xs uppercase tracking-[0.18em] text-white hover:opacity-80";

  return (
    <div className="border-t border-neutral-200 px-6 py-5">
      <button type="button" onClick={onBack} className="text-xs uppercase tracking-[0.18em] text-neutral-500 hover:text-black">
        ← {p.back}
      </button>
      <h3 className="mt-3 text-sm uppercase tracking-[0.18em]">{p.title}</h3>

      <div role="radiogroup" aria-label={p.title} className="mt-4 grid grid-cols-2 gap-2">
        {METHODS.map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={method === m}
            onClick={() => setMethod(m)}
            className={`border px-3 py-2 text-left text-sm ${
              method === m ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"
            }`}
          >
            {p.methods[m]}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-3 text-sm text-neutral-600" aria-live="polite">
        {method === "mercadopago" && (
          <>
            <p>{p.mercadopago}</p>
            <p className="text-base text-black">{formatArs(locale, total)}</p>
            <a href={SITE.payments.mercadopago} target="_blank" rel="noopener noreferrer" className={cta}>
              {p.payWith} {p.methods.mercadopago}
            </a>
          </>
        )}
        {method === "paypal" && (
          <>
            <p>{p.paypal}</p>
            <p className="text-base text-black">{formatPrice(locale, total)}</p>
            <a href={SITE.payments.paypal} target="_blank" rel="noopener noreferrer" className={cta}>
              {p.payWith} PayPal
            </a>
          </>
        )}
        {method === "transfer" && (
          <>
            <p>{p.transfer}</p>
            <p className="break-all bg-neutral-100 px-3 py-2 font-mono text-xs text-black">
              {p.alias}: {SITE.payments.transferAlias}
            </p>
            <p className="text-base text-black">
              {formatArs(locale, total)} · {formatPrice(locale, total)}
            </p>
            <a href={mailto} className={cta}>
              {p.sendProof}
            </a>
          </>
        )}
        {method === "crypto" && (
          <>
            <p>{p.crypto}</p>
            <p className="break-all bg-neutral-100 px-3 py-2 font-mono text-xs text-black">{SITE.payments.cryptoAddress}</p>
            <p className="text-base text-black">{formatPrice(locale, total)}</p>
            <a href={mailto} className={cta}>
              {p.sendProof}
            </a>
          </>
        )}
      </div>
      <p className="mt-3 text-xs text-neutral-500">{p.demo}</p>
    </div>
  );
}
