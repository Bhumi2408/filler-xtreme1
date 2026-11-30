// Custom next/image loader for the static export (`output: "export"`).
// scripts/optimize-images.mjs pre-generates <name>-w480/-w960/-w1600.webp for every
// image, and this loader picks the smallest variant that covers the requested width.
const WIDTHS = [480, 960, 1600];

export default function imageLoader({ src, width }) {
  if (!src.endsWith(".webp") || src.startsWith("http")) return src;
  const w = WIDTHS.find((v) => v >= width);
  // above 1600px serve the full-size file; the ?w= query is ignored by static hosts but lets
  // next/image see that the loader honours `width` (avoids the "loader does not implement width" warning)
  return w ? src.replace(/\.webp$/, `-w${w}.webp`) : `${src}?w=${width}`;
}
