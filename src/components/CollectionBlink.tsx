"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import FramedArt from "./FramedArt";

export type BlinkItem = { href: string; title: string; year: string; image: string; alt: string; ratio?: string };

/** "w / h" ratio strings: true when taller than wide. */
const isPortrait = (ratio?: string) => {
  const [w, h] = (ratio ?? "4 / 5").split("/").map(Number);
  return w < h;
};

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
            {/* The whole artwork (no cropping) in a frame, on a soft backdrop. */}
            <div className="zoom-img flex aspect-[4/5] items-center justify-center overflow-hidden bg-neutral-100 p-6">
              <div className={isPortrait(item.ratio) ? "w-3/5" : "w-4/5"}>
                <FramedArt
                  image={item.image}
                  alt={item.alt}
                  frame="oak"
                  ratio={item.ratio ?? "4 / 5"}
                  frameWidth={7}
                  matWidth={10}
                  sizes="(min-width: 768px) 20vw, 40vw"
                />
              </div>
            </div>
            <h3 className="mt-3 text-sm uppercase tracking-[0.18em] transition-opacity group-hover:opacity-60">{item.title}</h3>
            <p className="text-sm text-neutral-500">{item.year}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
