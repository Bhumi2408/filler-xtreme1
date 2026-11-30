// Converts every image in media-src/ into optimized WebP files inside public/.
// For each image it writes <name>.webp (max 1920px) plus -w480 / -w960 / -w1600
// variants that src/image-loader.js serves to next/image (needed for `output: "export"`).
//
// Usage: npm run optimize-images
// Add new photos to media-src/ (same folder structure as public/), then run it again.
// Folders starting with "_" (e.g. media-src/_unused) are skipped.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "media-src";
const OUT = "public";
const WIDTHS = [480, 960, 1600];
const MAX = 1920;
const exts = new Set([".jpg", ".jpeg", ".png", ".webp"]);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) { if (!entry.name.startsWith("_")) yield* walk(p); } // skip _unused etc.
    else if (exts.has(path.extname(entry.name).toLowerCase())) yield p;
  }
}

let before = 0, after = 0, count = 0;
for await (const file of walk(SRC)) {
  const rel = path.relative(SRC, file);
  const base = path.join(OUT, rel.slice(0, -path.extname(rel).length));
  await mkdir(path.dirname(base), { recursive: true });

  const meta = await sharp(file).metadata();
  const opts = meta.hasAlpha ? { quality: 82, alphaQuality: 90, effort: 5 } : { quality: 74, effort: 5 };
  const targets = [[`${base}.webp`, MAX], ...WIDTHS.map((w) => [`${base}-w${w}.webp`, w])];

  for (const [out, w] of targets) {
    await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp(opts).toFile(out);
  }
  const src = (await stat(file)).size, main = (await stat(`${base}.webp`)).size;
  before += src; after += main; count++;
  console.log(`${rel.padEnd(52)} ${(src / 1024).toFixed(0).padStart(6)} KB -> ${(main / 1024).toFixed(0).padStart(5)} KB`);
}
console.log(`\n${count} images: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB (full-size files; smaller variants also written)`);
