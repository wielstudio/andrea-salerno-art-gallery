export const WORKS = [
  { id: "obra-1", title: "Obra I", year: 2025, image: "/works/art-1.png" },
  { id: "obra-2", title: "Obra II", year: 2025, image: "/works/art-2.png" },
  { id: "obra-3", title: "Obra III", year: 2024, image: "/works/art-3.png" },
  { id: "obra-4", title: "Obra IV", year: 2024, image: "/works/art-4.png" },
  { id: "obra-5", title: "Obra V", year: 2023, image: "/works/art-5.png" },
  { id: "obra-6", title: "Obra VI", year: 2023, image: "/works/art-6.png" },
  { id: "obra-7", title: "Obra VII", year: 2022, image: "/works/art-7.png" },
  { id: "obra-8", title: "Obra VIII", year: 2021, image: "/works/art-8.png" },
] as const;

export type Work = (typeof WORKS)[number];

/** Precios de ejemplo en USD. Los textos y etiquetas de variantes viven en i18n (mismo orden). */
export const PRODUCTS = [
  { id: "print", prices: [45, 85, 140] },
  { id: "download", prices: [12, 49] },
  { id: "sticker", prices: [4, 6, 15] },
  { id: "mug", prices: [18, 22] },
  { id: "tshirt", prices: [32, 32, 32, 32] },
  { id: "tote", prices: [24] },
  { id: "wallpaper", prices: [3, 3, 5] },
  { id: "stickersheet", prices: [9, 14, 24] },
  { id: "commission", prices: [120, 280, 560] },
  { id: "giftcard", prices: [25, 50, 100, 250] },
  { id: "subscription", prices: [5, 15, 40] },
] as const;

export type ProductId = (typeof PRODUCTS)[number]["id"];

/** Product kinds that are printed on an artwork; gift cards and subscriptions are standalone. */
export type StandaloneId = "giftcard" | "subscription" | "commission" | "stickersheet";
export const isStandalone = (id: ProductId): id is StandaloneId => id === "giftcard" || id === "subscription" || id === "commission" || id === "stickersheet";

/** Sticker sheet sizes (same order as the `stickersheet` prices/variants). */
export const SHEETS = [{ slots: 6 }, { slots: 12 }, { slots: 24 }] as const;

export type CatalogItem = { slug: string; productId: ProductId; workId: string | null };

export const CATALOG: CatalogItem[] = [
  ...PRODUCTS.filter((p) => !isStandalone(p.id)).flatMap((p) =>
    WORKS.map((w) => ({ slug: `${p.id}-${w.id}`, productId: p.id as ProductId, workId: w.id as string | null })),
  ),
  { slug: "commissioned-art", productId: "commission", workId: null },
  { slug: "gift-card", productId: "giftcard", workId: null },
  { slug: "patreon-subscription", productId: "subscription", workId: null },
];

export const getItem = (slug: string) => CATALOG.find((i) => i.slug === slug);
export const getWork = (id: string | null) => WORKS.find((w) => w.id === id);
export const getProduct = (id: ProductId) => PRODUCTS.find((p) => p.id === id)!;
export const fromPrice = (id: ProductId) => Math.min(...getProduct(id).prices);
export const MAX_PRICE = Math.max(...PRODUCTS.flatMap((p) => p.prices));

export type CartLine = {
  key: string; // workId:productId:variantIndex
  workId: string | null;
  productId: ProductId;
  variant: number;
  qty: number;
  /** Work ids chosen for a custom sticker sheet. */
  works?: string[];
};

export function priceOf(productId: ProductId, variant: number): number {
  const p = PRODUCTS.find((x) => x.id === productId);
  return p?.prices[variant] ?? 0;
}

export function formatPrice(locale: string, value: number): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}
