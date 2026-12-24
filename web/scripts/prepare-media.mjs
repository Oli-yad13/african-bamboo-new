// Turns source media into the files the site serves.
//
//   node scripts/prepare-media.mjs <source folder>
//
// <source folder>/photos   client photographs from the African Bamboo Drive
// <source folder>/sketches the value-chain drawings, after scripts/redraw-people.py
//
// Photos become one 2400 px WebP each (next/image makes the smaller sizes).
// Sketches have their paper tone lifted to pure white, so a drawing sits on
// the page with no visible rectangle around it.
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const src = process.argv[2];
if (!src) throw new Error("Pass the source folder");
const out = path.resolve("public");

const photoDir = path.join(src, "photos");
fs.mkdirSync(path.join(out, "photos"), { recursive: true });
for (const file of (fs.existsSync(photoDir) ? fs.readdirSync(photoDir) : [])) {
  const name = path.parse(file).name;
  const info = await sharp(path.join(photoDir, file))
    .rotate()
    .resize({ width: 2400, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(path.join(out, "photos", `${name}.webp`));
  console.log("photo", name, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}

const sketchDir = path.join(src, "sketches");
fs.mkdirSync(path.join(out, "sketches"), { recursive: true });
for (const file of (fs.existsSync(sketchDir) ? fs.readdirSync(sketchDir) : [])) {
  const name = path.parse(file).name;
  const input = sharp(path.join(sketchDir, file));
  // Paper tone: the median-ish colour of the top-left corner, which is empty.
  const { channels } = await input.clone().extract({ left: 8, top: 8, width: 160, height: 60 }).stats();
  const paper = channels.slice(0, 3).map((c) => c.mean);
  const gain = paper.map((v) => 255 / v);
  const info = await input
    .linear(gain, [0, 0, 0])
    .webp({ quality: 86 })
    .toFile(path.join(out, "sketches", `${name}.webp`));
  console.log("sketch", name, paper.map((v) => v.toFixed(0)).join(","), `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}
