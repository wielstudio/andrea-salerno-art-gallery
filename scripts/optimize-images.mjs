// Generates the web-ready images from the PNG masters in assets/works:
//   public/works/<name>.webp         max 1000px  (product pages, framed previews)
//   public/works/thumbs/<name>.webp  max 600px   (grids, carousels, cart)
// Also converts the hero and writes src/lib/work-sizes.json (master width/height). Run with: npm run images
import { readdir, mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "assets/works");
const out = path.join(root, "public/works");
const thumbs = path.join(out, "thumbs");
await mkdir(thumbs, { recursive: true });

const sizes = {};
let before = 0;
let after = 0;
for (const file of (await readdir(src)).filter((f) => f.endsWith(".png"))) {
  const name = file.replace(/\.png$/, "");
  const input = path.join(src, file);
  before += (await stat(input)).size;
  const meta = await sharp(input).metadata();
  sizes[name] = [meta.width, meta.height];
  for (const [dir, size, quality] of [
    [out, 1000, 80],
    [thumbs, 600, 74],
  ]) {
    const dest = path.join(dir, `${name}.webp`);
    await sharp(input).resize({ width: size, height: size, fit: "inside", withoutEnlargement: true }).webp({ quality, effort: 5 }).toFile(dest);
    after += (await stat(dest)).size;
  }
}

// Master dimensions, so frames can match each artwork's real proportions.
await writeFile(path.join(root, "src/lib/work-sizes.json"), JSON.stringify(sizes, null, 2) + "\n");

await sharp(path.join(root, "public/hero-paper.jpg")).webp({ quality: 80, effort: 5 }).toFile(path.join(root, "public/hero-paper.webp"));
console.log(`works: ${(before / 1024).toFixed(0)} KB PNG masters -> ${(after / 1024).toFixed(0)} KB WebP (both sizes)`);
