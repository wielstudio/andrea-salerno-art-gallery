"use client";

import { useRef, type ReactNode } from "react";

/**
 * Magnifier hover: the content enlarges around the cursor and a small lens icon shows
 * in the corner. Pointer-only; touch and keyboard users just see the normal image.
 */
export default function HoverZoom({ children, scale = 2, className = "" }: { children: ReactNode; scale?: number; className?: string }) {
  const inner = useRef<HTMLDivElement>(null);

  function move(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const el = inner.current;
    if (!el) return;
    el.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  }

  return (
    <div
      onMouseMove={move}
      className={`group/zoom relative cursor-zoom-in overflow-hidden ${className}`}
      style={{ ["--zoom" as string]: scale }}
    >
      <div
        ref={inner}
        className="flex h-full w-full items-center justify-center transition-transform duration-300 ease-out group-hover/zoom:scale-[var(--zoom)]"
      >
        {children}
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute bottom-3 right-3 h-7 w-7 rounded-full bg-white/90 p-1.5 text-black opacity-0 shadow transition-opacity duration-300 group-hover/zoom:opacity-100"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 5 5M10.5 8v5M8 10.5h5" />
      </svg>
    </div>
  );
}
