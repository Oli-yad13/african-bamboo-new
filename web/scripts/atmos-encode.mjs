// Encodes the masks drawn by atmos-generate.py as small alpha-only WebPs.
//
//   python -I scripts/atmos-generate.py && node scripts/atmos-encode.mjs
//
// The page uses them as CSS masks, so only the alpha channel matters: the
// colour channels are flat black and cost nothing. Blurry layers are stored
// smaller than they are shown; a blur upscales without a seam.

import { readdirSync, mkdirSync, statSync } from "node:fs";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "scripts", ".atmos");
const out = join(root, "public", "sketches");
mkdirSync(out, { recursive: true });

// scale: fraction of the 1000×1100 canvas to store; q: alpha quality
const plan = (name) =>
  name.endsWith("-far") ? { scale: 0.75, q: 70 }
  : name.endsWith("-near") ? { scale: 0.6, q: 70 }
  : { scale: 0.8, q: 35 }; // contour hairlines: lossy alpha is fine at this faintness

let total = 0;
for (const f of readdirSync(src).filter((f) => f.endsWith(".png")).sort()) {
  const name = f.replace(/\.png$/, "");
  const { scale, q } = plan(name);
  const alpha = sharp(join(src, f)).greyscale();
  const { width, height } = await alpha.metadata();
  const w = Math.round(width * scale), h = Math.round(height * scale);
  const a = await alpha.resize(w, h, { kernel: "lanczos3" }).extractChannel(0).raw().toBuffer();
  const target = join(out, `${name}.webp`);
  await sharp({ create: { width: w, height: h, channels: 3, background: "#000" } })
    .joinChannel(a, { raw: { width: w, height: h, channels: 1 } })
    .webp({ quality: 40, alphaQuality: q, effort: 6 })
    .toFile(target);
  const kb = statSync(target).size / 1024;
  total += kb;
  console.log(`${name}.webp  ${w}×${h}  ${kb.toFixed(1)} KB`);
}
console.log(`total ${total.toFixed(1)} KB`);
