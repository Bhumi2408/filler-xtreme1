// Runs automatically after `npm run build` (the "postbuild" script).
//
// Next.js 16's static export writes segment-prefetch payloads as nested folders, e.g.
//   out/products/x/__next.products/$d$slug/__PAGE__.txt
// but the browser requests them as one flat file name:
//   out/products/x/__next.products.$d$slug.__PAGE__.txt
// Without this step those prefetches return 404. Pages still work, but link prefetching is lost
// and the console fills with errors. This copies each nested file to the flat name the client expects.
import { copyFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const OUT = "out";
let copied = 0;

async function* files(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else yield p;
  }
}

async function visit(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "_next") continue;
    const p = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      for await (const f of files(p)) {
        const flat = path.join(dir, [e.name, ...path.relative(p, f).split(path.sep)].join("."));
        await copyFile(f, flat);
        copied++;
      }
    } else {
      await visit(p);
    }
  }
}

try {
  await stat(OUT);
  await visit(OUT);
  console.log(`fix-export-prefetch: wrote ${copied} flat prefetch file(s) in ${OUT}/`);
} catch (err) {
  if (err.code !== "ENOENT") throw err;
}
