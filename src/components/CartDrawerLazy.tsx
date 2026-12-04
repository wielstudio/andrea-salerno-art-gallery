"use client";

import dynamic from "next/dynamic";
import { useCart } from "./CartProvider";
import type { Dictionary, Locale } from "@/lib/i18n";

// The drawer (and checkout panel) code is only downloaded the first time the cart is opened.
const CartDrawer = dynamic(() => import("./CartDrawer"), { ssr: false });

export default function CartDrawerLazy(props: { locale: Locale; t: Dictionary }) {
  const { open } = useCart();
  return open ? <CartDrawer {...props} /> : null;
}
