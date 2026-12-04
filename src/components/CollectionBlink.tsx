"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import SignatureWatermark from "./SignatureWatermark";

export type BlinkItem = { href: string; title: string; year: string; image: string; alt: string; ratio?: string; digital?: boolean };

const VISIBLE = 4;
const INTERVAL_MS = 4000;

/**
 * Shows a few cards at a time and swaps them (fade) every 4 seconds instead of scrolling.
 * Pauses on hover/focus; with prefers-reduced-motion it never changes automatically.
 */
export default function CollectionBlink({
  items,
  offset = 0,
  label,
}: {
  items: BlinkItem[];
  offset?: number;
  label: string;
}) {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setPage((p) => p + 1), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused]);

  const shown = Array.from({ length: Math.min(VISIBLE, items.length) }, (_, n) => items[(page * VISIBLE + offset + n) % items.length]);

  return (
    <ul
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="grid grid-cols-2 gap-6 md:grid-cols-4"
    >
      {shown.map((item) => (
        // Keyed by page so each swap replays the fade-in.
        <li key={`${page}-${item.href}`} className="animate-fade-in">
          <Link href={item.href} className="group block">
            <div className="zoom-img relative aspect-[4/5] w-full overflow-hidden bg-neutral-100">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className={item.digital ? "object-contain p-2" : "object-cover"}
              />
              <SignatureWatermark size="sm" />
            </div>
            <h3 className="mt-3 text-sm uppercase tracking-[0.18em] transition-opacity group-hover:opacity-60">{item.title}</h3>
            <p className="text-sm text-neutral-500">{item.year}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
