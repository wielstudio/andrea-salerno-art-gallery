"use client";

import { useState, useSyncExternalStore } from "react";

const KEY = "as-cookie-notice-v1";

const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
};
const read = () => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

/**
 * Small bottom notice shown on the first visit. The site only stores what it needs to work
 * (cart and language), so there is nothing to opt out of: one button acknowledges it.
 */
export default function CookieNotice({ text, ok }: { text: string; ok: string }) {
  const accepted = useSyncExternalStore(subscribe, read, () => true);
  const [dismissed, setDismissed] = useState(false);
  if (accepted || dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Cookies"
      className="animate-fade-in fixed bottom-4 left-4 z-[65] flex max-w-[calc(100vw-2rem)] items-center gap-4 border border-neutral-200 bg-white px-4 py-3 text-xs text-neutral-700 shadow-lg sm:max-w-sm"
    >
      <p>{text}</p>
      <button
        type="button"
        onClick={() => {
          try {
            localStorage.setItem(KEY, "1");
          } catch {
            /* storage may be unavailable: just hide it for this visit */
          }
          setDismissed(true);
        }}
        className="shrink-0 bg-black px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white hover:opacity-80"
      >
        {ok}
      </button>
    </div>
  );
}
