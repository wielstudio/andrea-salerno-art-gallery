"use client";

import { useCart } from "./CartProvider";

export default function CartButton({ label }: { label: string }) {
  const { count, setOpen } = useCart();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`${label}${count ? ` (${count})` : ""}`}
      className="relative p-1 text-black"
    >
      {/* tote bag */}
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[10px] leading-none text-white">
          {count}
        </span>
      )}
    </button>
  );
}
