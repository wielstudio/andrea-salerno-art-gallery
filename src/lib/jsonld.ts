import { locales, type Dictionary, type Locale } from "./i18n";
import { absoluteAssetUrl, localizedUrl } from "./seo";
import {
  getProduct,
  getWork,
  mainSlug,
  skuOf,
  workCode,
  type CatalogItem,
  type Work,
} from "./shop";
import { SITE } from "./site";

const GALLERY_ID = `${SITE.url}/#gallery`;
const ARTIST_ID = `${SITE.url}/#artist`;
const WEBSITE_ID = `${SITE.url}/#website`;

/** Target markets explicitly declared in structured data (alongside Worldwide). */
export const TARGET_COUNTRIES = [
  "AR", "NL", "GB", "FR", "US", "AU", "CA", "DE", "JP", "IT",
  "ES", "BE", "CH", "AT", "MX", "CL", "UY", "BR", "NZ", "IE",
] as const;

const LANGUAGE_NAMES = [
  "Spanish", "English", "Dutch", "Italian", "German", "French", "Japanese",
] as const;

const DIGITAL_PRODUCTS = new Set(["download", "wallpaper", "giftcard", "subscription"]);
const NON_RETURNABLE_PRODUCTS = new Set(["download", "wallpaper", "giftcard", "subscription", "commission"]);

/** Site-wide @graph linking ArtGallery, Artist (Person) and WebSite. */
export function siteGraphJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ArtGallery",
        "@id": GALLERY_ID,
        name: SITE.title,
        alternateName: SITE.name,
        url: localizedUrl(locale, ""),
        image: `${SITE.url}/hero-paper.jpg`,
        email: SITE.email,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.location.city,
          addressCountry: SITE.location.countryCode,
        },
        founder: { "@id": ARTIST_ID },
        areaServed: [
          { "@type": "Place", name: "Worldwide" },
          ...TARGET_COUNTRIES.map((code) => ({ "@type": "Country", name: code })),
        ],
        availableLanguage: [...LANGUAGE_NAMES],
        sameAs: [SITE.patreon, SITE.x, SITE.opensea, SITE.rarible],
      },
      {
        "@type": "Person",
        "@id": ARTIST_ID,
        name: SITE.artist,
        url: localizedUrl(locale, "about"),
        jobTitle: "Visual Artist",
        homeLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: SITE.location.city,
            addressCountry: SITE.location.countryCode,
          },
        },
        knowsLanguage: [...locales],
        sameAs: [SITE.patreon, SITE.x, SITE.opensea, SITE.rarible],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE.title,
        url: localizedUrl(locale, ""),
        inLanguage: locale,
        publisher: { "@id": GALLERY_ID },
      },
    ],
  };
}

export type Crumb = { name: string; path: string };

/** BreadcrumbList starting from Home for every inner page. */
export function breadcrumbJsonLd(locale: Locale, crumbs: Crumb[]) {
  const all: Crumb[] = [{ name: SITE.artist, path: "" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: localizedUrl(locale, c.path),
    })),
  };
}

function shippingDetailsFor(digital: boolean) {
  if (digital) {
    return [
      {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "USD" },
        shippingDestination: TARGET_COUNTRIES.map((addressCountry) => ({
          "@type": "DefinedRegion",
          addressCountry,
        })),
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
        },
      },
    ];
  }
  return [
    {
      "@type": "OfferShippingDetails",
      shippingDestination: { "@type": "DefinedRegion", addressCountry: "AR" },
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 3, unitCode: "DAY" },
        transitTime: { "@type": "QuantitativeValue", minValue: 2, maxValue: 7, unitCode: "DAY" },
      },
    },
    {
      "@type": "OfferShippingDetails",
      shippingDestination: TARGET_COUNTRIES.filter((c) => c !== "AR").map((addressCountry) => ({
        "@type": "DefinedRegion",
        addressCountry,
      })),
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: { "@type": "QuantitativeValue", minValue: 2, maxValue: 5, unitCode: "DAY" },
        transitTime: { "@type": "QuantitativeValue", minValue: 5, maxValue: 15, unitCode: "DAY" },
      },
    },
  ];
}

function returnPolicyFor(productId: string) {
  if (NON_RETURNABLE_PRODUCTS.has(productId)) {
    return {
      "@type": "MerchantReturnPolicy",
      applicableCountry: [...TARGET_COUNTRIES],
      returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
    };
  }
  return {
    "@type": "MerchantReturnPolicy",
    applicableCountry: [...TARGET_COUNTRIES],
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 14,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/ReturnShippingFees",
  };
}

/** Rich Product JSON-LD with variant offers, worldwide shipping, return policy and VisualArtwork link. */
export function productJsonLd(
  locale: Locale,
  item: CatalogItem,
  title: string,
  description: string,
  t: Dictionary,
) {
  const work = getWork(item.workId);
  const product = getProduct(item.productId);
  const texts = t.shop.products[item.productId];
  const url = localizedUrl(locale, `shop/${item.slug}`);
  const image = work ? absoluteAssetUrl(work.image) : `${SITE.url}/hero-paper.jpg`;
  const digital = DIGITAL_PRODUCTS.has(item.productId);
  const shippingDetails = shippingDetailsFor(digital);
  const hasMerchantReturnPolicy = returnPolicyFor(item.productId);

  const makeOffer = (price: number, index: number) => ({
    "@type": "Offer",
    name: texts.variants[index] ?? texts.name,
    sku: skuOf(item.productId, item.workId, index),
    priceCurrency: "USD",
    price,
    priceValidUntil: "2027-12-31",
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    url,
    seller: { "@id": GALLERY_ID },
    shippingDetails,
    hasMerchantReturnPolicy,
  });

  const offers =
    product.prices.length === 1
      ? makeOffer(product.prices[0], 0)
      : {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice: Math.min(...product.prices),
          highPrice: Math.max(...product.prices),
          offerCount: product.prices.length,
          availability: "https://schema.org/InStock",
          url,
          offers: product.prices.map((p, i) => makeOffer(p, i)),
        };

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    description,
    image,
    sku: skuOf(item.productId, item.workId),
    category: t.shop.categories[item.productId],
    url,
    brand: { "@type": "Brand", name: SITE.artist },
    creator: { "@id": ARTIST_ID },
    ...(work && {
      isBasedOn: artworkNode(locale, work),
    }),
    offers,
  };
}

function artworkNode(locale: Locale, w: Work) {
  return {
    "@type": "VisualArtwork",
    name: w.title,
    identifier: workCode(w),
    dateCreated: String(w.year),
    artform: w.digital ? "Digital art" : "Collage",
    artMedium: w.digital ? "Digital illustration and collage" : "Hand-cut paper collage on paper",
    image: absoluteAssetUrl(w.galleryImage ?? w.image),
    url: localizedUrl(locale, `shop/${mainSlug(w)}`),
    creator: { "@id": ARTIST_ID },
  };
}

/** ImageGallery + VisualArtwork list for the Gallery page. */
export function galleryJsonLd(locale: Locale, title: string, description: string, works: readonly Work[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: title,
    description,
    url: localizedUrl(locale, "gallery"),
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: works.length,
      itemListElement: works.map((w, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: artworkNode(locale, w),
      })),
    },
  };
}

/** CollectionPage + ItemList of collections for /collections. */
export function collectionsListJsonLd(
  locale: Locale,
  title: string,
  description: string,
  items: { title: string; path: string; image: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: localizedUrl(locale, "collections"),
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.title,
        url: localizedUrl(locale, c.path),
        image: absoluteAssetUrl(c.image),
      })),
    },
  };
}

/** CollectionPage + VisualArtwork list for /collections/[slug]. */
export function collectionDetailJsonLd(
  locale: Locale,
  slug: string,
  title: string,
  description: string,
  works: Work[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: localizedUrl(locale, `collections/${slug}`),
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: works.length,
      itemListElement: works.map((w, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: artworkNode(locale, w),
      })),
    },
  };
}

/** CollectionPage + ItemList of featured products for /shop. */
export function shopListJsonLd(
  locale: Locale,
  title: string,
  description: string,
  items: CatalogItem[],
  t: Dictionary,
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: localizedUrl(locale, "shop"),
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, i) => {
        const work = getWork(item.workId);
        const name = t.shop.products[item.productId].name;
        return {
          "@type": "ListItem",
          position: i + 1,
          name: work ? `${name} — ${work.title}` : name,
          url: localizedUrl(locale, `shop/${item.slug}`),
          ...(work && { image: absoluteAssetUrl(work.image) }),
        };
      }),
    },
  };
}

/** ProfilePage for /about linking to the Artist Person entity. */
export function aboutJsonLd(locale: Locale, title: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: title,
    description,
    url: localizedUrl(locale, "about"),
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": ARTIST_ID },
  };
}

/** ContactPage for /contact. */
export function contactJsonLd(locale: Locale, title: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: title,
    description,
    url: localizedUrl(locale, "contact"),
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": GALLERY_ID },
  };
}

/** Blog + BlogPosting entries for /news. */
export function newsJsonLd(
  locale: Locale,
  title: string,
  description: string,
  items: readonly { title: string; date: string; text: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: title,
    description,
    url: localizedUrl(locale, "news"),
    inLanguage: locale,
    publisher: { "@id": GALLERY_ID },
    blogPost: items.map((n) => ({
      "@type": "BlogPosting",
      headline: n.title,
      datePublished: n.date,
      description: n.text,
      author: { "@id": ARTIST_ID },
      publisher: { "@id": GALLERY_ID },
      inLanguage: locale,
    })),
  };
}

/** CollectionPage + CreativeWork entries for /publications. */
export function publicationsJsonLd(
  locale: Locale,
  title: string,
  description: string,
  items: readonly { title: string; year: string; text: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: localizedUrl(locale, "publications"),
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.title,
          datePublished: p.year,
          description: p.text,
          author: { "@id": ARTIST_ID },
        },
      })),
    },
  };
}
