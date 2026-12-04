"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import type { CartLine } from "@/lib/shop";

type CartCtx = {
  lines: CartLine[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (line: Omit<CartLine, "key" | "qty">) => void;
  remove: (key: string) => void;
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE_KEY = "as-cart-v1";
const EMPTY = "[]";

// Tiny external store over localStorage: SSR-safe (server snapshot is empty) and synced across tabs.
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
};
const getSnapshot = () => localStorage.getItem(STORAGE_KEY) ?? EMPTY;
const getServerSnapshot = () => EMPTY;

function write(lines: CartLine[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  listeners.forEach((l) => l());
}

function parse(raw: string): CartLine[] {
  try {
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v) ? (v as CartLine[]) : [];
  } catch {
    return [];
  }
}

export function useCart(): CartCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const lines = useMemo(() => parse(raw), [raw]);
  const [open, setOpen] = useState(false);

  const add = useCallback<CartCtx["add"]>(
    (line) => {
      const key = `${line.workId}:${line.productId}:${line.variant}${line.shape ? `:${line.shape}` : ""}${line.color ? `:${line.color}` : ""}${line.works ? `:${line.works.join(",")}` : ""}`;
      write(
        lines.some((l) => l.key === key)
          ? lines.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l))
          : [...lines, { ...line, key, qty: 1 }],
      );
      setOpen(true);
    },
    [lines],
  );

  const remove = useCallback((key: string) => write(lines.filter((l) => l.key !== key)), [lines]);

  const value = useMemo<CartCtx>(
    () => ({ lines, count: lines.reduce((n, l) => n + l.qty, 0), open, setOpen, add, remove }),
    [lines, open, add, remove],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
