"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Dictionary, Locale } from "@/lib/i18n";
import { DIGITAL_WORKS, PRODUCTS, SHEETS, WORKS, formatBoth, formatPrice, thumbOf } from "@/lib/shop";

const COLS = ["grid-cols-3", "grid-cols-4", "grid-cols-6"] as const;

export default function StickerSheetBuilder({ locale, t }: { locale: Locale; t: Dictionary }) {
  const { add } = useCart();
  const [size, setSize] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [flash, setFlash] = useState(false);

  const sheet = SHEETS[size];
  const prices = PRODUCTS.find((p) => p.id === "stickersheet")!.prices;
  const full = picked.length >= sheet.slots;
  const s = t.shop.sheet;
  const labels = t.shop.products.stickersheet.variants;

  const imageOf = (id: string) => thumbOf(WORKS.find((w) => w.id === id)?.image ?? "");
  const pick = (id: string) => setPicked((p) => (p.length < sheet.slots ? [...p, id] : p));
  const removeAt = (i: number) => setPicked((p) => p.filter((_, k) => k !== i));
  const changeSize = (i: number) => {
    setSize(i);
    setPicked((p) => p.slice(0, SHEETS[i].slots));
  };

  function onAdd() {
    add({ workId: null, productId: "stickersheet", variant: size, works: picked });
    setPicked([]);
    setFlash(true);
    setTimeout(() => setFlash(false), 1800);
  }

  return (
    <section aria-labelledby="sheet-title" className="mb-12 border border-neutral-300 p-6 md:p-8">
      <h2 id="sheet-title" className="text-2xl font-light">
        {s.title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-neutral-500">{s.text}</p>

      <div className="mt-6 flex flex-wrap gap-3" role="radiogroup" aria-label={s.size}>
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            role="radio"
            aria-checked={i === size}
            onClick={() => changeSize(i)}
            className={`border px-4 py-2 text-sm ${
              i === size ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"
            }`}
          >
            {label} · {formatPrice(locale, prices[i])}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h3 className="text-xs uppercase tracking-[0.18em] text-neutral-500">{s.pick}</h3>
          <ul className="mt-4 grid grid-cols-4 gap-3">
            {DIGITAL_WORKS.map((w) => (
              <li key={w.id}>
                <button
                  type="button"
                  onClick={() => pick(w.id)}
                  disabled={full}
                  aria-label={`${s.addSticker}: ${w.title}`}
                  className="zoom-img relative block aspect-square w-full overflow-hidden rounded-xl border border-neutral-200 hover:border-black disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Image src={thumbOf(w.image)} alt="" fill sizes="96px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-neutral-500">{s.hint}</p>
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-xs uppercase tracking-[0.18em] text-neutral-500">{s.yours}</h3>
            <p className="text-sm" aria-live="polite">
              {picked.length} / {sheet.slots} {s.count}
            </p>
          </div>
          <ul className={`mt-4 grid gap-2 bg-neutral-100 p-3 ${COLS[size]}`}>
            {Array.from({ length: sheet.slots }, (_, i) => {
              const id = picked[i];
              return (
                <li key={i} className="aspect-square">
                  {id ? (
                    <button
                      type="button"
                      onClick={() => removeAt(i)}
                      aria-label={`${s.remove} ${i + 1}`}
                      className="relative block h-full w-full overflow-hidden rounded-xl border-[3px] border-white shadow ring-1 ring-neutral-300 hover:opacity-70"
                    >
                      <Image src={imageOf(id)} alt="" fill sizes="96px" className="object-cover" />
                    </button>
                  ) : (
                    <span className="block h-full w-full rounded-xl border border-dashed border-neutral-400" />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onAdd}
              disabled={picked.length === 0}
              className="bg-black px-8 py-3 text-xs uppercase tracking-[0.18em] text-white hover:opacity-80 disabled:opacity-40"
            >
              {s.add} · {formatBoth(locale, prices[size])}
            </button>
            <button
              type="button"
              onClick={() => setPicked([])}
              disabled={picked.length === 0}
              className="text-xs uppercase tracking-[0.18em] text-neutral-500 underline underline-offset-4 hover:text-black disabled:opacity-40"
            >
              {s.clear}
            </button>
            <p role="status" aria-live="polite" className="text-sm text-neutral-500">
              {flash ? t.shop.added : full ? s.full : ""}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
