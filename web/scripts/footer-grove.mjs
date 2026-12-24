// Composes the footer grove: a hand-placed stand of bamboo in three depths,
// drawn with bamboo-sketch.mjs (--layout) and layered for the footer banner.
//
//   node scripts/footer-grove.mjs
//     → public/sketches/footer-stand-<v>-back.webp     2400×900, opaque  (far + mid culms, faded)
//       public/sketches/footer-stand-<v>-front.webp    2400×900, alpha   (the near culms, over the name)
//       public/sketches/footer-stand-<v>-back-m.webp   1200×1320 (phones: the name on two lines)
//       public/sketches/footer-stand-<v>-front-m.webp
//
// The wordmark geometry (`text` in D and M below) is shared with src/components/Footer.tsx,
// which sets "African" and "Bamboo" in an SVG with the same viewBox, so the
// near culms land exactly in the gap between the words and at the frame edge.

import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, statSync, readdirSync, unlinkSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sketch = resolve(root, "scripts/bamboo-sketch.mjs");
const argv = process.argv.slice(2);
const tmpArg = argv.indexOf("--tmp");
const TMP = tmpArg >= 0 ? argv[tmpArg + 1] : resolve(tmpdir(), "ab-footer-grove");
mkdirSync(TMP, { recursive: true });

// Bump with every redraw (and in Footer.tsx): the image optimizer caches by URL for hours.
const VERSION = 4;
const NAVY = "#0a1a3e";
const gapArg = argv.indexOf("--gapseed");
const GAP_SEED = gapArg >= 0 ? Number(argv[gapArg + 1]) : 5;
const WASH = "#8fbf98";

/* ---------- a small seeded random, for jitter in the layouts ---------- */
let seed = 2026;
const rnd = () => {
  seed = (seed + 0x6d2b79f5) >>> 0;
  let t = seed;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const R = (a, b) => a + (b - a) * rnd();

/** t along a culm's axis at which it reaches height y (matches culm()'s cubic). */
function tAtY({ base, height }, y) {
  const yy = (t) => base - height * (3 * 0.35 * t * (1 - t) ** 2 + 3 * 0.72 * t * t * (1 - t) + t ** 3);
  let lo = 0, hi = 1;
  for (let i = 0; i < 40; i++) {
    const m = (lo + hi) / 2;
    if (yy(m) > y) lo = m; else hi = m;
  }
  return lo;
}

/**
 * A culm rising from below the frame. top: the y its tip reaches (negative =
 * above the frame); leafY: where its lowest branch may sit.
 */
function c(x, { H, d0, top, lean = 0, arch = 0, leafY, leafScale = 1, below = 160 }) {
  const base = H + below;
  const sp = { x, base, height: base - top, d0, lean, arch, leafScale };
  sp.leafFrom = Math.max(0.2, Math.min(0.9, tAtY(sp, leafY)));
  return sp;
}

/** A clump: n culms around cx, fanning apart a little, with uneven heights. */
function clump(cx, n, spread, o) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const u = n === 1 ? 0 : i / (n - 1) - 0.5;
    const x = cx + u * spread + R(-spread * 0.15, spread * 0.15);
    out.push(
      c(x, {
        ...o,
        d0: o.d0 * R(0.8, 1.15),
        top: o.top + R(-o.topVar ?? 0, o.topVar ?? 0),
        lean: u * o.fan + R(-12, 12),
        arch: u * o.fan * 1.4 + R(-20, 20),
        leafY: o.leafY + R(-40, 40),
      }),
    );
  }
  return out;
}

/* ---------- the two compositions ---------- */

// Desktop: one line. Font size 290 in viewBox units, the words set apart by a
// wide gap (0.54em) where one near culm stands.
const D = {
  key: "",
  W: 2400,
  H: 900,
  text: { size: 290, words: [{ s: "African", x: 96, y: 790, len: 957 }, { s: "Bamboo", x: 1209, y: 790, len: 1095 }] },
};
{
  const { H } = D;
  const far = { H, d0: 15, top: -120, topVar: 60, fan: 50, leafY: 330, leafScale: 0.95 };
  const mid = { H, d0: 27, top: -40, topVar: 120, fan: 90, leafY: 400, leafScale: 1.35 };
  D.far = [
    ...clump(70, 2, 60, far),
    ...clump(300, 3, 120, far),
    ...clump(560, 1, 0, far),
    ...clump(870, 3, 110, far),
    ...clump(1290, 2, 70, far),
    ...clump(1560, 3, 140, far),
    ...clump(1830, 1, 0, far),
    ...clump(2060, 3, 120, far),
    ...clump(2330, 2, 70, far),
  ];
  D.mid = [
    ...clump(205, 3, 130, { ...mid, top: 40 }),
    ...clump(720, 2, 80, { ...mid, top: -60 }),
    ...clump(1420, 2, 90, { ...mid, top: 120 }),
    ...clump(1960, 3, 150, { ...mid, top: -20 }),
    ...clump(2275, 1, 0, { ...mid, top: 210 }),
  ];
  D.near = [
    // Framing the left end, leaning into the picture, its canopy over the corner.
    { ...c(4, { H, d0: 92, top: -160, lean: 40, arch: 150, leafY: 360, leafScale: 2.6, below: 220 }), seed: 8 },
    // Standing in the gap between the words, its lowest leaves dipping onto the letters.
    // It leans a little, so it reads as a plant and not a divider.
    { ...c(1078, { H, d0: 54, top: -150, lean: 90, arch: 200, leafY: 580, leafScale: 2.1, below: 180 }), seed: GAP_SEED },
  ];
}

// Phones: two lines, "African" over "Bamboo", flush left.
const M = {
  key: "-m",
  W: 1200,
  H: 1320,
  text: { size: 286, words: [{ s: "African", x: 60, y: 955, len: 944 }, { s: "Bamboo", x: 60, y: 1215, len: 1080 }] },
};
{
  const { H } = M;
  const far = { H, d0: 13, top: -100, topVar: 80, fan: 40, leafY: 480, leafScale: 1.1 };
  const mid = { H, d0: 24, top: -40, topVar: 100, fan: 70, leafY: 560, leafScale: 1.6 };
  M.far = [
    ...clump(190, 2, 70, far),
    ...clump(470, 3, 110, far),
    ...clump(800, 2, 80, far),
    ...clump(1080, 3, 120, far),
  ];
  M.mid = [
    ...clump(330, 2, 90, { ...mid, top: 60 }),
    ...clump(700, 1, 0, { ...mid, top: -80 }),
    ...clump(1110, 2, 110, { ...mid, top: 150 }),
  ];
  M.near = [{ ...c(-12, { H, d0: 74, top: -180, lean: 30, arch: 120, leafY: 520, leafScale: 2.4, below: 220 }), seed: 8 }];
}

/* ---------- draw ---------- */
function draw(name, comp, layer, args) {
  const layout = resolve(TMP, `${name}.json`);
  const out = resolve(TMP, `${name}.svg`);
  writeFileSync(layout, JSON.stringify(comp[layer]));
  execFileSync(process.execPath, [sketch, "--w", comp.W, "--h", comp.H, "--layout", layout, "--noground", "--out", out, ...args].map(String), {
    stdio: "ignore",
  });
  return readFileSync(out, "utf8").replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
}

/** The near culms one at a time, each with its own seed, so each can be chosen on its own. */
function drawEach(name, comp, layer, args) {
  return comp[layer].map((sp, i) => draw(`${name}-${i}`, { ...comp, [layer]: [sp] }, layer, ["--seed", sp.seed ?? 8, ...args])).join("");
}

async function build(comp) {
  const { W, H, key } = comp;
  const far = draw(`far${key}`, comp, "far", ["--seed", 41, "--ink", "#34466f", "--paper", NAVY, "--wash", WASH]);
  const mid = draw(`mid${key}`, comp, "mid", ["--seed", 23, "--ink", "#8794b8", "--paper", "#0b1c43", "--wash", WASH]);
  const near = drawEach(`near${key}`, comp, "near", ["--ink", "#e6eaf4", "--paper", "#0f2251", "--wash", WASH]);
  const textTop = Math.min(...comp.text.words.map((w) => w.y)) - comp.text.size * 0.82;
  const base = Math.max(...comp.text.words.map((w) => w.y));
  const y = (v) => (v / H).toFixed(4);

  const back = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <filter id="soft" x="-2%" y="-2%" width="104%" height="104%"><feGaussianBlur stdDeviation="${W > 1500 ? 1.6 : 1.2}"/></filter>
  <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
    <stop offset="${y(textTop - 120)}" stop-color="${NAVY}" stop-opacity="0"/>
    <stop offset="${y(textTop + 60)}" stop-color="${NAVY}" stop-opacity="0.45"/>
    <stop offset="${y(base - 20)}" stop-color="${NAVY}" stop-opacity="0.8"/>
    <stop offset="1" stop-color="${NAVY}" stop-opacity="1"/>
  </linearGradient>
  <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${NAVY}" stop-opacity="0.35"/>
    <stop offset="0.5" stop-color="${NAVY}" stop-opacity="0.15"/>
    <stop offset="1" stop-color="${NAVY}" stop-opacity="0.35"/>
  </linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="${NAVY}"/>
<g filter="url(#soft)">${far}</g>
<rect width="${W}" height="${H}" fill="url(#haze)"/>
<g>${mid}</g>
<rect width="${W}" height="${H}" fill="url(#fade)"/>
</svg>`;

  const front = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="${y(base + 6)}" stop-color="#fff"/>
    <stop offset="0.99" stop-color="#000"/>
  </linearGradient>
  <mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#mg)"/></mask>
</defs>
<g mask="url(#m)">${near}</g>
</svg>`;

  writeFileSync(resolve(TMP, `back${key}.svg`), back);
  writeFileSync(resolve(TMP, `front${key}.svg`), front);
  const outBack = resolve(root, `public/sketches/footer-stand-${VERSION}-back${key}.webp`);
  const outFront = resolve(root, `public/sketches/footer-stand-${VERSION}-front${key}.webp`);
  await sharp(Buffer.from(back), { density: 72 }).flatten({ background: NAVY }).webp({ quality: 78, smartSubsample: true }).toFile(outBack);
  await sharp(Buffer.from(front), { density: 72 }).webp({ quality: 84, alphaQuality: 80 }).toFile(outFront);

  // A flat preview with stand-in type, to judge the composition outside the browser.
  const words = comp.text.words
    .map((w) => `<text x="${w.x}" y="${w.y}" font-family="Georgia, serif" font-size="${comp.text.size}" textLength="${w.len}" lengthAdjust="spacingAndGlyphs" fill="#fff">${w.s}</text>`)
    .join("");
  const backPng = await sharp(outBack).png().toBuffer();
  const frontPng = await sharp(outFront).png().toBuffer();
  const textPng = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${words}</svg>`)).png().toBuffer();
  await sharp(backPng).composite([{ input: textPng }, { input: frontPng }]).png().toFile(resolve(TMP, `preview${key}.png`));

  for (const f of [outBack, outFront]) console.log(`${f.replace(root, "").slice(1)}  ${(statSync(f).size / 1024).toFixed(0)} KB`);
}

await build(D);
await build(M);
const dir = resolve(root, "public/sketches");
for (const f of readdirSync(dir)) if (/^footer-stand-/.test(f) && !f.startsWith(`footer-stand-${VERSION}-`)) unlinkSync(resolve(dir, f));
console.log(`intermediates in ${TMP}`);
