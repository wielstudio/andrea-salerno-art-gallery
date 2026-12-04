import { WORKS } from "./shop";

/** One entry per collection, in the same order as `collections.items` in i18n. */
export const COLLECTION_SLUGS = [
  "collection-i",
  "collection-ii",
  "collection-iii",
  "collection-iv",
  "collection-v",
  "paper-collage",
] as const;

export const SERIES_PER_COLLECTION = 3;

/** Mock series: each collection holds a few series, each with a cover taken from the mock works. */
export function seriesOf(collectionIndex: number) {
  return Array.from({ length: SERIES_PER_COLLECTION }, (_, n) => {
    const work = WORKS[(collectionIndex + n) % WORKS.length];
    return { n: n + 1, work, pieces: 6 + ((collectionIndex + n) % 5) * 2 };
  });
}

export const collectionPath = (locale: string, index: number) => `/${locale}/collections/${COLLECTION_SLUGS[index]}`;
