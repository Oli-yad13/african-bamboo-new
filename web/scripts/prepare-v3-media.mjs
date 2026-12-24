// Prepare the African Bamboo team mockup's images for the v3 site.
// Reads the downloaded originals (by blob hash) and writes webp files into
// public/media/{photos,people,pavilion,partners}. Run: node scripts/prepare-v3-media.mjs <blobDir>
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("usage: node scripts/prepare-v3-media.mjs <blobDir>");
const out = path.join(process.cwd(), "public", "media");

const photos = {
  "7c26e55d9077635f3baa4204f42a1860": "photos/highland-dusk",
  cec253af3aa1080b25bf2e5423e31e85: "photos/woman-shawl",
  "6a80a9598961dfad85fa90a933d08e31": "photos/boards-hands",
  "5694057e2378b032a0d26d61e5308753": "photos/grove-slope",
  beb48d19bb07003ca00055e842e6cc18: "photos/kiln-feeding",
  "1105c70bf080209eb447799e8271d2db": "photos/fibre-strands",
  "96a659bf4ff5ccd8e77fa1ea12a26047": "photos/farmers-grove",
  ab15a6c1751901941b75dfb0119d22f6: "photos/biochar",
  "0f605967a54767de61d56a02dfe2f2f5": "photos/factory",
  "38dd16b2df28b1e26aa0ff7d37212701": "photos/kiln-group",
  "52d052da6e3b5f2180a3a7e98109545e": "photos/decking",
  // 39ebd122 (culms on a donkey) is left out on purpose: the owner rejected the donkey photos.
  "4090117c681986757be687ef07c792a7": "photos/ridges-clouds",
  "736a820c": "photos/farmer-cap",
  "65b11852a74c9b2ae08b32bf222618ba": "people/founders",
  "5eb30bfe": "people/khalid-duri",
  "9a1776a6": "people/rania-duri",
  "1bf0ab64daee815c4b4274c0ac6e2b14": "people/journey-goran-schmidt",
  bf298947dd25f084bf129176603f7ed4: "people/journey-felix-bock",
  "8d9c34390e23abd6fe1f23c34569e739": "people/journey-hochschule-rosenheim",
  fdbe054d: "people/journey-ben-jarvis",
  "9ae9e27bae03b0801625f67547dd53c1": "people/journey-nils-knuppel",
  e2b52877ae5caebc12d0b89441539fad: "people/journey-edu-richard",
  e3d9b3581d1b9a431428f07beb549f58: "people/journey-elena",
  "15f0eb4c": "pavilion/pavilion-hero",
  // 3895bef4 and d1394528 are re-crops of the same render as 15f0eb4c, so only the hero is kept.
};

const partners = {
  f0d33f2b: "deg", "4ded519b": "p4g", e11920d8: "usaid", "36aea4f5": "afdb", "0109f528": "cfye",
  "839c09f6": "giz", cf654989: "dfcd", "9bde5193": "snv", "4ec23396": "rvo", "143cdea1": "idh",
  "46e59e8b": "wri", "761a02be": "inbar", "93aa2525": "solidaridad", "29152e79": "ide",
  "7bc57709": "forest-finance-initiative", "4b68484a": "japan-moe", b8250cc9: "fraunhofer-wki",
  "17d5c4cc": "tu-delft", c760023e: "university-of-hamburg", d43b582f: "ubc",
  a53fc4d3: "hochschule-rosenheim", a503fb7e: "hawassa-university", "0d96f376": "saint-gobain",
  "43f666e6": "bigondry", fd92b1a4: "dynea", "02dc825f": "michael-weinig", "7f1d8d84": "raute",
  "978b259f": "dieffenbacher", d96dad19: "isometric", e9c31961: "oromia-forest-wildlife",
};

import { readdirSync } from "node:fs";
const files = readdirSync(src);
const find = (prefix) => {
  const f = files.find((x) => x.startsWith(prefix));
  if (!f) throw new Error("missing blob " + prefix);
  return path.join(src, f);
};

const results = {};
for (const [hash, name] of Object.entries(photos)) {
  const dest = path.join(out, name + ".webp");
  mkdirSync(path.dirname(dest), { recursive: true });
  const isPerson = name.startsWith("people/");
  const info = await sharp(find(hash))
    .rotate()
    .resize({ width: isPerson ? 1400 : 2400, withoutEnlargement: true })
    .webp({ quality: 80, effort: 6 })
    .toFile(dest);
  results[name] = [info.width, info.height];
}
for (const [hash, name] of Object.entries(partners)) {
  const dest = path.join(out, "partners", name + ".webp");
  mkdirSync(path.dirname(dest), { recursive: true });
  const info = await sharp(find(hash))
    .trim({ threshold: 6 })
    .resize({ height: 120, withoutEnlargement: true })
    .webp({ quality: 90, alphaQuality: 100, effort: 6 })
    .toFile(dest);
  results["partners/" + name] = [info.width, info.height];
}
console.log(JSON.stringify(results));
