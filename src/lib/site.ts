export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a public asset path with the deploy base path (needed on GitHub Pages project sites). */
export const asset = (path: string) => `${BASE_PATH}${path}`;

export const SITE = {
  name: "andreasalerno",
  brand: "andrea salerno",
  /** Text shown in the browser tab (next to the favicon) and as the social site name. */
  title: "Andrea Salerno - Art Gallery",
  /** Web studio credited in the footer. */
  studio: { name: "Wiel Studio", url: "https://www.wielstudio.com" },
  /** Artist name for display in text (copyright, etc.). */
  artist: "Andrea Salerno",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://andreasalerno.com",
  url: `${process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://andreasalerno.com"}${BASE_PATH}`,
  // TODO: replace with the real accounts
  patreon: "https://www.patreon.com/andreasalerno",
  x: "https://x.com/andreasalerno",
  email: "info@andreasalerno.com",
  location: { city: "Buenos Aires", country: "Argentina", countryCode: "AR" },
  opensea: "https://opensea.io/andreasalerno",
  rarible: "https://rarible.com/andreasalerno",
  /** Placeholder exchange rate used to show prices in Argentine pesos. Update before launch. */
  arsPerUsd: Number(process.env.NEXT_PUBLIC_ARS_PER_USD ?? 1300),
  /** Payment details (placeholders). Real links/keys go here or in env vars. */
  payments: {
    mercadopago: "https://www.mercadopago.com.ar/",
    paypal: "https://www.paypal.com/paypalme/andreasalerno",
    transferAlias: "andrea.salerno.mp",
    cryptoAddress: "0x0000000000000000000000000000000000000000",
  },
} as const;
