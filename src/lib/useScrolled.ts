import { useSyncExternalStore } from "react";

/** True once the page has been scrolled past `threshold` px. SSR-safe (server snapshot is false). */
export function useScrolled(threshold = 8): boolean {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("scroll", cb, { passive: true });
      return () => window.removeEventListener("scroll", cb);
    },
    () => window.scrollY > threshold,
    () => false,
  );
}
