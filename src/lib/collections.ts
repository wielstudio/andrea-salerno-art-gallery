import { WORKS, type Work } from "./shop";

/** One entry per collection, in the same order as `collections.items` in i18n. */
export const COLLECTION_SLUGS = [
  "collection-i",
  "collection-ii",
  "collection-iii",
  "collection-iv",
  "collection-v",
  "paper-collage",
  "digital",
] as const;

export const SERIES_PER_COLLECTION = 3;

const isDigital = (index: number) => COLLECTION_SLUGS[index] === "digital";
const pool = (index: number): readonly Work[] => WORKS.filter((w) => w.digital === isDigital(index));

/** Cover image work for a collection: the digital collection uses a digital work. */
export const collectionCover = (index: number): Work => pool(index)[index % pool(index).length];

/** Mock series: each collection holds a few series, each with a cover taken from the matching works. */
export function seriesOf(collectionIndex: number) {
  const works = pool(collectionIndex);
  return Array.from({ length: SERIES_PER_COLLECTION }, (_, n) => {
    const work = works[(collectionIndex + n) % works.length];
    return { n: n + 1, work, pieces: 6 + ((collectionIndex + n) % 5) * 2 };
  });
}

export const collectionPath = (locale: string, index: number) => `/${locale}/collections/${COLLECTION_SLUGS[index]}`;
