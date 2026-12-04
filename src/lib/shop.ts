import { INTL_LOCALES, isLocale } from "./i18n";
import workSizes from "./work-sizes.json";
import { asset, SITE } from "./site";

/** 600px WebP variant for grids, carousels and the cart (full-size is ~1000px). */
export const thumbOf = (image: string) => image.replace("/works/", "/works/thumbs/");

export type Work = { id: string; title: string; year: number; image: string; digital: boolean;
  /** Upright artwork (taller than wide); sets the frame orientation of originals. */
  portrait?: boolean;
  /** Alternative image used only in the Gallery (e.g. a rotated copy); products keep `image`. */
  galleryImage?: string;
};

export const WORKS: readonly Work[] = [
  { id: "pink-green-abstract-print-a", title: "Obra I", year: 2025, image: asset("/works/pink-green-abstract-print-a.webp"), digital: false, portrait: true },
  { id: "pink-green-abstract-print-b", title: "Obra II", year: 2025, image: asset("/works/pink-green-abstract-print-b.webp"), digital: false, portrait: true },
  { id: "blue-collage-sticker-sheet-rounded", title: "Obra III", year: 2024, image: asset("/works/blue-collage-sticker-sheet-rounded.webp"), digital: false, portrait: true },
  { id: "blue-collage-sticker-sheet-figures", title: "Obra IV", year: 2024, image: asset("/works/blue-collage-sticker-sheet-figures.webp"), digital: false, portrait: true },
  { id: "blue-orange-circle-sticker-sheet", title: "Obra V", year: 2023, image: asset("/works/blue-orange-circle-sticker-sheet.webp"), digital: false, portrait: true },
  { id: "green-red-circle-sticker-sheet", title: "Obra VI", year: 2023, image: asset("/works/green-red-circle-sticker-sheet.webp"), digital: false, portrait: true },
  { id: "orange-circle-collage-sheet", title: "Obra VII", year: 2022, image: asset("/works/orange-circle-collage-sheet.webp"), digital: false, portrait: true },
  { id: "owl-paper-cut-collage", title: "Obra VIII", year: 2021, image: asset("/works/owl-paper-cut-collage.webp"), digital: false, portrait: true },
  { id: "black-stork-blue-mosaic-collage", title: "Obra IX", year: 2026, image: asset("/works/black-stork-blue-mosaic-collage.webp"), digital: false, portrait: true },
  { id: "starling-red-pattern-collage", title: "Obra X", year: 2026, image: asset("/works/starling-red-pattern-collage.webp"), digital: false, portrait: true },
  { id: "nightingale-branch-gold-circle-collage", title: "Obra XI", year: 2026, image: asset("/works/nightingale-branch-gold-circle-collage.webp"), digital: false, portrait: true },
  { id: "tern-flight-pink-shapes-collage", title: "Obra XII", year: 2026, image: asset("/works/tern-flight-pink-shapes-collage.webp"), digital: false, portrait: true },
  { id: "yellow-sun-mandalas", title: "Digital 1", year: 2026, image: asset("/works/yellow-sun-mandalas.webp"), digital: true },
  { id: "orange-protea-blue-circle", title: "Digital 2", year: 2026, image: asset("/works/orange-protea-blue-circle.webp"), digital: true },
  { id: "kiss-butterfly-pink", title: "Digital 3", year: 2026, image: asset("/works/kiss-butterfly-pink.webp"), digital: true },
  { id: "van-gogh-green-patchwork", title: "Digital 4", year: 2026, image: asset("/works/van-gogh-green-patchwork.webp"), digital: true },
  { id: "purple-orchid-column-mandalas", title: "Digital 5", year: 2026, image: asset("/works/purple-orchid-column-mandalas.webp"), digital: true },
  { id: "hand-holding-flower-blue-planet", title: "Digital 6", year: 2026, image: asset("/works/hand-holding-flower-blue-planet.webp"), digital: true },
  { id: "green-butterfly-watermelons", title: "Digital 7", year: 2026, image: asset("/works/green-butterfly-watermelons.webp"), digital: true },
  { id: "teal-eye-circles-geometry", title: "Digital 8", year: 2026, image: asset("/works/teal-eye-circles-geometry.webp"), digital: true },
  { id: "green-leaves-grid", title: "Digital 9", year: 2026, image: asset("/works/green-leaves-grid.webp"), digital: true },
  { id: "red-hearts-amor-rojo", title: "Digital 10", year: 2026, image: asset("/works/red-hearts-amor-rojo.webp"), digital: true },
  { id: "yellow-map-butterfly-tulips", title: "Digital 11", year: 2026, image: asset("/works/yellow-map-butterfly-tulips.webp"), digital: true },
  { id: "sunset-stripes", title: "Digital 12", year: 2026, image: asset("/works/sunset-stripes.webp"), digital: true },
  { id: "eye-heart-iris-forest", title: "Digital 13", year: 2026, image: asset("/works/eye-heart-iris-forest.webp"), digital: true },
  { id: "green-embroidery-circles", title: "Digital 14", year: 2026, image: asset("/works/green-embroidery-circles.webp"), digital: true },
  { id: "hands-pomegranate-fish", title: "Digital 15", year: 2026, image: asset("/works/hands-pomegranate-fish.webp"), digital: true },
  { id: "van-gogh-yellow-eye", title: "Digital 16", year: 2026, image: asset("/works/van-gogh-yellow-eye.webp"), digital: true },
  { id: "orange-grid-mandalas", title: "Digital 17", year: 2026, image: asset("/works/orange-grid-mandalas.webp"), digital: true },
  { id: "amor-rose-letters-collage", title: "Digital 18", year: 2026, image: asset("/works/amor-rose-letters-collage.webp"), digital: true },
  { id: "botticelli-style-woman-reading-starry-night", title: "Digital 19", year: 2026, image: asset("/works/botticelli-style-woman-reading-starry-night.webp"), digital: true },
  { id: "pink-flower-blossom-bird-orange-gradient", title: "Digital 20", year: 2026, image: asset("/works/pink-flower-blossom-bird-orange-gradient.webp"), digital: true },
  { id: "botticelli-style-woman-paris-street-golden-leaves", title: "Digital 21", year: 2026, image: asset("/works/botticelli-style-woman-paris-street-golden-leaves.webp"), digital: true },
  { id: "blue-gown-woman-reading-glowing-book", title: "Digital 22", year: 2026, image: asset("/works/blue-gown-woman-reading-glowing-book.webp"), digital: true },
  { id: "green-dress-woman-holding-peony-meadow", title: "Digital 23", year: 2026, image: asset("/works/green-dress-woman-holding-peony-meadow.webp"), digital: true },
  { id: "gold-circles-paper-collage", title: "Digital 24", year: 2026, image: asset("/works/gold-circles-paper-collage.webp"), digital: true, galleryImage: asset("/works/gold-circles-paper-collage-gallery.webp") },
];


/** Precios de ejemplo en USD. Los textos y etiquetas de variantes viven en i18n (mismo orden). */
export const PRODUCTS = [
  { id: "original", prices: [350] },
  { id: "print", prices: [45, 85, 140] },
  { id: "download", prices: [12, 49] },
  { id: "sticker", prices: [1.5, 6, 15] },
  { id: "xmascard", prices: [4, 16, 28] },
  { id: "magnet", prices: [5, 12] },
  { id: "lighter", prices: [6, 15] },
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

const SKU_PREFIX: Record<ProductId, string> = {
  original: "ORG", print: "PRT", download: "DWL", sticker: "STK", xmascard: "XMC", magnet: "MAG", lighter: "LTR",
  mug: "MUG", tshirt: "TSH", tote: "TOT", wallpaper: "WLP", stickersheet: "SHT", commission: "COM", giftcard: "GFT",
  subscription: "SUB",
};

/**
 * Stable product code (also the end of the product URL): AS-<PRODUCT>-<WORK>-<VARIANT>, e.g. AS-PRT-D07-02 (print of digital work 7, 2nd variant)
 * or AS-ORG-O03-01 (original of physical work 3). Works without a piece (gift card, ...) use "00".
 * Work numbers follow the order of WORKS (per kind), so only ever append new works at the end of each kind.
 */
export function skuOf(productId: ProductId, workId: string | null, variant = 0): string {
  return `${skuBase(productId, WORKS.find((w) => w.id === workId))}-${String(variant + 1).padStart(2, "0")}`;
}

/** Product code without the variant, e.g. AS-PRT-D07. Used in the product URL. */
export const skuBase = (productId: ProductId, work?: Work) => `AS-${SKU_PREFIX[productId]}-${work ? workNumber(work) : "00"}`;

/** Short work number, e.g. "O08" (physical original 8) or "D24" (digital work 24). */
export const workNumber = (work: Work) =>
  `${work.digital ? "D" : "O"}${String(WORKS.filter((w) => w.digital === work.digital).indexOf(work) + 1).padStart(2, "0")}`;

/** Public code of an artwork: AS-O08 / AS-D24. */
export const workCode = (work: Work) => `AS-${workNumber(work)}`;

export type CatalogItem = { slug: string; productId: ProductId; workId: string | null };

export const CATALOG: CatalogItem[] = [
  ...PRODUCTS.filter((p) => !isStandalone(p.id)).flatMap((p) =>
    // Physical works are sold ONLY as originals; every other product is made from digital works.
    WORKS.filter((w) => (p.id === "original") === !w.digital).map((w) => ({
      slug: `${w.id}-${skuBase(p.id as ProductId, w).toLowerCase()}`,
      productId: p.id as ProductId,
      workId: w.id as string | null,
    })),
  ),
  { slug: `commissioned-art-${skuBase("commission").toLowerCase()}`, productId: "commission", workId: null },
  { slug: `gift-card-${skuBase("giftcard").toLowerCase()}`, productId: "giftcard", workId: null },
  { slug: `patreon-subscription-${skuBase("subscription").toLowerCase()}`, productId: "subscription", workId: null },
];

/** Works that can be turned into merchandise (stickers, prints, ...). */
export const DIGITAL_WORKS = WORKS.filter((w) => w.digital);

/** Slug of the "main" product page for a work: originals for physical works, prints for digital ones. */
export const mainSlug = (w: Work) =>
  CATALOG.find((i) => i.workId === w.id && i.productId === (w.digital ? "print" : "original"))!.slug;

/** Home carousel: one item per product category, each from a different artwork. */
export function featuredItems(): CatalogItem[] {
  const used = new Set<string>();
  return PRODUCTS.filter((p) => p.id !== "stickersheet").flatMap((p, n) => {
    const items = CATALOG.filter((i) => i.productId === p.id);
    // start at a different spot per category, then skip works that are already shown
    const pick = Array.from({ length: items.length }, (_, k) => items[(n * 5 + k) % items.length]).find(
      (i) => !i.workId || !used.has(i.workId),
    );
    if (!pick) return [];
    if (pick.workId) used.add(pick.workId);
    return [pick];
  });
}

export const getItem = (slug: string) => CATALOG.find((i) => i.slug === slug);
/** True when the image belongs to a portrait-oriented artwork. */
export const isPortrait = (image: string | null) => !!image && !!WORKS.find((w) => w.image === image.replace("/works/thumbs/", "/works/"))?.portrait;
/** CSS aspect-ratio ("w / h") of the artwork behind an image, from the master dimensions. */
export const ratioOf = (image: string): string | undefined => {
  const name = image.split("/").pop()?.replace(/\.webp$/, "") ?? "";
  const size = (workSizes as unknown as Record<string, [number, number]>)[name];
  return size ? `${size[0]} / ${size[1]}` : undefined;
};
export const getWork = (id: string | null) => WORKS.find((w) => w.id === id);
export const getProduct = (id: ProductId) => PRODUCTS.find((p) => p.id === id)!;
export const fromPrice = (id: ProductId) => Math.min(...getProduct(id).prices);
export const MAX_PRICE = Math.max(...PRODUCTS.flatMap((p) => p.prices));

export type StickerShape = "square" | "rect";
export const TSHIRT_COLORS = ["black", "white", "gray"] as const;
export type TshirtColor = (typeof TSHIRT_COLORS)[number];

export type CartLine = {
  key: string; // workId:productId:variantIndex
  workId: string | null;
  productId: ProductId;
  variant: number;
  qty: number;
  /** Die-cut shape, for single stickers only. */
  shape?: StickerShape;
  /** T-shirt colour. */
  color?: TshirtColor;
  /** Work ids chosen for a custom sticker sheet. */
  works?: string[];
};


export function priceOf(productId: ProductId, variant: number): number {
  const p = PRODUCTS.find((x) => x.id === productId);
  return p?.prices[variant] ?? 0;
}

const intlTag = (locale: string) => (isLocale(locale) ? INTL_LOCALES[locale] : "en-US");

export function formatPrice(locale: string, value: number): string {
  return new Intl.NumberFormat(intlTag(locale), {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/** Fixed peso prices that do not follow the USD exchange rate, keyed by the USD price. */
const ARS_FIXED: Record<number, number> = { 1.5: 2500 };

export function formatArs(locale: string, usd: number): string {
  return new Intl.NumberFormat(intlTag(locale), {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(ARS_FIXED[usd] ?? Math.round((usd * SITE.arsPerUsd) / 10) * 10);
}

/** "US$45 · $58.500" — both currencies, used wherever a price is the main figure. */
export const formatBoth = (locale: string, usd: number) => `${formatPrice(locale, usd)} · ${formatArs(locale, usd)}`;
