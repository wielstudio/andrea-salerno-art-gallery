"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import SignatureWatermark from "./SignatureWatermark";

export type GalleryItem = {
  id: string;
  title: string;
  year: number;
  code: string;
  thumb: string;
  full: string;
  href: string;
  digital: boolean;
};

type Labels = {
  all: string;
  analog: string;
  digital: string;
  prev: string;
  next: string;
  close: string;
  fullscreen: string;
  view: string;
  of: string;
};

type Kind = "all" | "analog" | "digital";

/** Grid of every artwork plus a full-screen viewer (arrows, swipe-free keyboard nav, browser fullscreen). */
export default function GalleryViewer({ items, labels }: { items: GalleryItem[]; labels: Labels }) {
  const [kind, setKind] = useState<Kind>("all");
  const [current, setCurrent] = useState<number | null>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const list = items.filter((i) => kind === "all" || (kind === "digital") === i.digital);
  const open = current !== null && current < list.length;

  const step = useCallback((d: number) => setCurrent((c) => (c === null ? c : (c + d + list.length) % list.length)), [list.length]);
  const close = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    setCurrent(null);
    opener.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  const item = open ? list[current!] : null;
  const btn = "border border-white/40 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white hover:bg-white hover:text-black";

  return (
    <>
      <ul className="mt-10 flex flex-wrap gap-2">
        {(["all", "analog", "digital"] as const).map((k) => (
          <li key={k}>
            <button
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={`border px-4 py-2 text-sm ${kind === k ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"}`}
            >
              {labels[k]}
            </button>
          </li>
        ))}
      </ul>

      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((w, n) => (
          <li key={w.id}>
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setCurrent(n);
              }}
              className="group relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden bg-neutral-100"
              aria-label={`${w.title} — ${w.year}`}
            >
              <Image
                src={w.thumb}
                alt={w.title}
                fill
                sizes="(min-width:1024px) 440px, (min-width:640px) 50vw, 100vw"
                className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
              />
              <SignatureWatermark size="md" className="bottom-4 left-4" />
            </button>
            <p className="mt-2 text-xs text-neutral-700">
              {w.title} <span className="ml-1 font-mono text-[11px] text-neutral-400">{w.code}</span>
            </p>
          </li>
        ))}
      </ul>

      {item &&
        createPortal(
        <div
          ref={overlay}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="animate-fade-in fixed inset-0 z-[80] flex flex-col bg-black"
        >
          <div className="flex items-center justify-between gap-4 px-6 py-4 text-white">
            <p className="text-sm">
              <span className="font-light">{item.title}</span>
              <span className="text-neutral-400"> · {item.year} · </span>
              <span className="font-mono text-xs text-neutral-400">{item.code}</span>
              <span className="ml-4 text-xs text-neutral-500">
                {current! + 1} {labels.of} {list.length}
              </span>
            </p>
            <div className="flex gap-2">
              <Link href={item.href} className={btn}>
                {labels.view}
              </Link>
              <button type="button" className={btn} onClick={() => void (document.fullscreenElement ? document.exitFullscreen() : overlay.current?.requestFullscreen())}>
                {labels.fullscreen}
              </button>
              <button ref={closeBtn} type="button" className={btn} onClick={close}>
                {labels.close}
              </button>
            </div>
          </div>

          <div className="relative min-h-0 flex-1">
            <Image key={item.id} src={item.full} alt={item.title} fill sizes="100vw" priority className="animate-fade-in object-contain px-4 pb-4" />
            <SignatureWatermark size="lg" />
            <button type="button" aria-label={labels.prev} onClick={() => step(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 px-4 py-6 text-3xl text-white/70 hover:text-white">
              ‹
            </button>
            <button type="button" aria-label={labels.next} onClick={() => step(1)} className="absolute right-3 top-1/2 -translate-y-1/2 px-4 py-6 text-3xl text-white/70 hover:text-white">
              ›
            </button>
          </div>
        </div>
          ,
          document.body,
        )}
    </>
  );
}
