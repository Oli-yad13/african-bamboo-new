// Draws highland bamboo as a freehand ink sketch, written out as SVG.
//
//   node scripts/bamboo-sketch.mjs            → public/sketches/bamboo-stand.svg (+ preview png)
//   node scripts/bamboo-sketch.mjs --seed 7   → another stand
//   ... --anim public/sketches/x.json        → a lean, animation-ready JSON instead
//                                              (per-culm body, node rings, branches,
//                                              leaf fans with pivots) for HeroBamboo;
//                                              the SVG is written too only if --out is given.
//   The hero's data:
//   node scripts/bamboo-sketch.mjs --seed 17 --w 900 --h 1100 --culms 6 --noground --anim public/sketches/bamboo-hero-anim.json
//
// Every line is a filled, tapered polygon around a wobbling centre line, the
// way a pen leaves more ink where it presses and lifts off at the end. Culms
// are drawn internode by internode with the pen lifted at each node, shaded
// with hatching on one side, and filled with paper so near culms hide far ones.

import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf(`--${k}`);
  return i >= 0 ? args[i + 1] : d;
};

const SEED = Number(opt("seed", 11));
const W = Number(opt("w", 720));
const H = Number(opt("h", 1440));
const OUT = opt("out", "public/sketches/bamboo-stand.svg");
const INK = opt("ink", "#0a1a3e");
const PAPER = opt("paper", "#ffffff");
const WASH = opt("wash", "#2f6b3f");
const mix = (a, b, t) => {
  const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [A, B] = [h(a), h(b)];
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
const WASH_TINT = mix(PAPER, WASH, 0.2);
// Animation export: same composition (rnd is consumed identically), coarser
// pen resampling, and every stroke also captured as polygon points.
const ANIM = opt("anim", null);
const STEP_MIN = ANIM ? Number(opt("animstep", 3.4)) : 2.2;
let bucket = null; // where inkStroke drops its polygon in --anim mode

/* ---------- randomness ---------- */
let s = SEED >>> 0;
const rnd = () => {
  s = (s + 0x6d2b79f5) >>> 0;
  let t = s;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const R = (a, b) => a + (b - a) * rnd();
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
/** Smooth 1D noise in [-1, 1]: a few sines with random phases. */
const noise1 = () => {
  const ph = [R(0, 6.28), R(0, 6.28), R(0, 6.28)];
  const fr = [R(0.8, 1.3), R(2.1, 2.9), R(4.5, 6)];
  return (x) =>
    (Math.sin(x * fr[0] * 6.28 + ph[0]) * 0.6 +
      Math.sin(x * fr[1] * 6.28 + ph[1]) * 0.3 +
      Math.sin(x * fr[2] * 6.28 + ph[2]) * 0.1);
};

/* ---------- geometry ---------- */
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
const cubic = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};
const quad = (p0, p1, p2, t) => {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
};

/** Resample a polyline to roughly even spacing. */
function resample(pts, step = 2.2) {
  const out = [pts[0]];
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const len = Math.hypot(x1 - x0, y1 - y0);
    let d = step - carry;
    while (d <= len) {
      out.push([lerp(x0, x1, d / len), lerp(y0, y1, d / len)]);
      d += step;
    }
    carry = len - (d - step);
  }
  const last = pts[pts.length - 1];
  const prev = out[out.length - 1];
  if (Math.hypot(last[0] - prev[0], last[1] - prev[1]) > step * 0.3) out.push(last);
  return out;
}

const f = (n) => Math.round(n * 10) / 10;

/** Closed smooth path through polygon points (quadratic through midpoints). */
function closedPath(P) {
  const n = P.length;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${f(mid(P[n - 1], P[0])[0])} ${f(mid(P[n - 1], P[0])[1])}`;
  for (let i = 0; i < n; i++) {
    const p = P[i];
    const m = mid(p, P[(i + 1) % n]);
    d += `Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`;
  }
  return d + "Z";
}

/**
 * One pen stroke. pts: centre line. w: full pressure width.
 * Returns a filled path: thick where the pen presses, tapering where it lifts.
 */
function inkStroke(raw, { w = 1.6, ts = 0.1, te = 0.3, min = 0.12, wobble = 0.35, grain = 0.16 } = {}) {
  let total = 0;
  for (let i = 1; i < raw.length; i++) total += Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]);
  const step = Math.min(9, Math.max(2.2, total / 15));
  let pts = resample(raw, step);
  if (pts.length < 3) return "";
  // --anim: coarser pen, but only after the check above, so rnd stays in step.
  if (STEP_MIN !== 2.2) {
    const lean = resample(raw, Math.min(9, Math.max(STEP_MIN, total / 15)));
    if (lean.length >= 3) pts = lean;
  }
  const n = pts.length;
  const nz = noise1();
  const wz = noise1();
  const len = total;
  const L = [];
  const Rt = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0];
    let dy = b[1] - a[1];
    const dl = Math.hypot(dx, dy) || 1;
    dx /= dl;
    dy /= dl;
    const nx = -dy;
    const ny = dx;
    const press = smooth(0, ts, t) * (1 - smooth(1 - te, 1, t));
    const width = w * (min + (1 - min) * press) * (1 + grain * wz(t * len * 0.01));
    const off = wobble * nz(t * len * 0.012);
    const cx = pts[i][0] + nx * off;
    const cy = pts[i][1] + ny * off;
    L.push([cx + (nx * width) / 2, cy + (ny * width) / 2]);
    Rt.push([cx - (nx * width) / 2, cy - (ny * width) / 2]);
  }
  const poly = [...L, ...Rt.reverse()];
  if (ANIM && bucket) bucket.push(poly);
  return closedPath(poly);
}

/** A centre line from a function of t, with a slow hand tremor. */
function line(fn, steps = 40, tremor = 0.6) {
  const nz = noise1();
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const [x, y] = fn(t);
    const [x2, y2] = fn(Math.min(1, t + 0.01));
    const dl = Math.hypot(x2 - x, y2 - y) || 1;
    const k = tremor * nz(t);
    pts.push([x + (-(y2 - y) / dl) * k, y + ((x2 - x) / dl) * k]);
  }
  return pts;
}

/* ---------- drawing ---------- */
const layers = { wash: [], fill: [], ink: [] };
const groups = []; // one per culm, back to front, so it can draw in order

function culm({ x, base, height, d0, lean, arch, leafFrom = 0.5, leafScale = 1 }) {
  LEAF_K = leafScale; // --layout: per-culm leaf size, branches from leafFrom up
  const g = { wash: [], fill: [], ink: [], leaves: [] };
  const A = { x, base, d0, sil: null, axis: null, body: [], rings: [], branches: [], fans: [] };
  g.anim = A;
  bucket = A.body;
  const top = [x + lean + arch, base - height];
  const P0 = [x, base];
  const P1 = [x + lean * 0.2, base - height * 0.35];
  const P2 = [x + lean * 0.75 + arch * 0.2, base - height * 0.72];
  const axis = (t) => cubic(P0, P1, P2, top, t);
  const normal = (t) => {
    const a = axis(Math.max(0, t - 0.002));
    const b = axis(Math.min(1, t + 0.002));
    const dl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [-(b[1] - a[1]) / dl, (b[0] - a[0]) / dl];
  };
  const dia = (t) => d0 * (1 - 0.62 * Math.pow(t, 1.15));
  const edge = (t, side) => {
    const [px, py] = axis(t);
    const [nx, ny] = normal(t);
    const r = (dia(t) / 2) * side;
    return [px + nx * r, py + ny * r];
  };

  // Paper fill of the whole silhouette, so this culm hides the ones behind it.
  const sil = [];
  for (let i = 0; i <= 30; i++) sil.push(edge(i / 30, 1));
  for (let i = 30; i >= 0; i--) sil.push(edge(i / 30, -1));
  g.fill.push(`<path d="${closedPath(sil)}" fill="${PAPER}"/>`);
  A.sil = sil;
  // Arc length along the axis, so the draw-in can time node rings to the pen.
  const arcTab = [0];
  for (let i = 1; i <= 200; i++) {
    const a = axis((i - 1) / 200);
    const b = axis(i / 200);
    arcTab.push(arcTab[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const arcAt = (tt) => {
    const k = Math.min(199, Math.floor(tt * 200));
    return lerp(arcTab[k], arcTab[k + 1], tt * 200 - k) / arcTab[200];
  };
  A.arcAt = arcAt;
  A.axis = Array.from({ length: 25 }, (_, i) => axis(i / 24));

  // Node positions: short internodes at the foot, long in the middle.
  const nodes = [0];
  let t = 0;
  while (t < 0.97) {
    const step = lerp(0.045, 0.1, Math.sin(Math.min(1, t * 1.5) * Math.PI * 0.5)) * R(0.85, 1.15);
    t += step;
    if (t < 0.985) nodes.push(t);
  }
  nodes.push(1);

  // Shade wash: a pale band on the shadow side, laid like a quick brush.
  const shade = [];
  for (let i = 0; i <= 40; i++) {
    const tt = i / 40;
    const [px, py] = axis(tt);
    const [nx, ny] = normal(tt);
    const r = dia(tt) / 2;
    shade.push([px + nx * -r * 0.98, py + ny * -r * 0.98]);
  }
  for (let i = 40; i >= 0; i--) {
    const tt = i / 40;
    const [px, py] = axis(tt);
    const [nx, ny] = normal(tt);
    const r = dia(tt) / 2;
    shade.push([px + nx * -r * R(0.05, 0.25), py + ny * -r * R(0.05, 0.25)]);
  }
  // (The flat shade band read as digital; dry-brush lines below do its job.)

  for (let k = 0; k < nodes.length - 1; k++) {
    const a = nodes[k];
    const b = nodes[k + 1];
    const span = b - a;
    const gapA = span * R(0.02, 0.06);
    const gapB = span * R(-0.02, 0.05); // negative: pen overshoots the node
    const ws = d0 / 22;
    // Lit edge, thinner; shade edge, heavier.
    for (const side of [1, -1]) {
      if (side === 1 && rnd() < 0.12) continue; // sometimes the lit edge is left out
      const s0 = a + gapA * R(0.6, 1.4);
      const s1 = b - gapB;
      const pts = line((u) => edge(lerp(s0, s1, u), side), 14, 0.7);
      g.ink.push(inkStroke(pts, { w: (side === 1 ? 1.1 : 2.2) * ws * R(0.8, 1.2), ts: 0.06, te: 0.22, min: 0.2 }));
      // A lighter searching pass beside it, shorter, as a hand finds the line.
      if (rnd() < 0.5) {
        const off = R(0.8, 2.2) * (rnd() < 0.5 ? 1 : -1);
        const c0 = lerp(s0, s1, R(0, 0.35));
        const c1 = lerp(s0, s1, R(0.55, 1));
        const pts2 = line((u) => {
          const tt = lerp(c0, c1, u);
          const [ex, ey] = edge(tt, side);
          const [nx, ny] = normal(tt);
          return [ex + nx * off * side, ey + ny * off * side];
        }, 16, 0.9);
        g.ink.push(inkStroke(pts2, { w: 0.6 * ws, ts: 0.2, te: 0.4, min: 0.1 }));
      }
    }
    // Dry brush: one or two long, thin, broken lines down the shadow side.
    const nD = rnd() < 0.7 ? Math.round(R(1, 2)) : 0;
    for (let h = 0; h < nD; h++) {
      const depth = R(0.55, 0.85);
      const c0 = a + span * R(0.08, 0.3);
      const c1 = b - span * R(0.08, 0.35);
      if (c1 - c0 < span * 0.2) continue;
      const pts = line(
        (u) => {
          const tt = lerp(c0, c1, u);
          const [px, py] = axis(tt);
          const [nx, ny] = normal(tt);
          const r = (dia(tt) / 2) * -depth;
          return [px + nx * r, py + ny * r];
        },
        10,
        0.5,
      );
      g.ink.push(inkStroke(pts, { w: 0.55 * ws, ts: 0.25, te: 0.45, min: 0.1, grain: 0.5 }));
    }
    // Cross-contour hatching on the shade side: short arcs that follow the
    // round of the culm, bunched under each node where the shadow sits.
    const nH = Math.round(R(3, 7) * Math.min(1, d0 / 26));
    for (let h = 0; h < nH; h++) {
      const near = Math.pow(rnd(), 1.8); // bias toward the node above
      const tt = b - span * (0.06 + near * 0.8);
      const r = dia(tt) / 2;
      const [px, py] = axis(tt);
      const [nx, ny] = normal(tt);
      const tx = -ny;
      const ty = nx;
      const v0 = -R(0.92, 1.0);
      const v1 = -R(0.15, 0.55);
      const sag = r * 0.2;
      const arc = line(
        (u) => {
          const v = lerp(v0, v1, u);
          const bulge = (1 - v * v) * sag;
          return [px + nx * v * r - tx * bulge, py + ny * v * r - ty * bulge];
        },
        8,
        0.15,
      );
      g.ink.push(inkStroke(arc, { w: 0.8 * ws, ts: 0.05, te: 0.5, min: 0.12 }));
    }
    // The node ring: a lower half-ellipse across the culm, then a thin ridge under it.
    if (k < nodes.length - 2) {
      const tn = b;
      const r = dia(tn) / 2;
      const [px, py] = axis(tn);
      const [nx, ny] = normal(tn);
      const tx = -ny;
      const ty = nx; // along the axis, pointing up the culm
      const sag = r * 0.22;
      const ringRec = { t: arcAt(tn), x: px, y: py, nx, ny, r, polys: [] };
      A.rings.push(ringRec);
      bucket = ringRec.polys;
      const ring = line(
        (u) => {
          const v = lerp(-R(1.05, 1.18), R(1.0, 1.12), u);
          const bulge = (1 - v * v) * sag;
          return [px + nx * v * r - tx * bulge, py + ny * v * r - ty * bulge];
        },
        16,
        0.2,
      );
      g.ink.push(inkStroke(ring, { w: 2.0 * ws, ts: 0.12, te: 0.3, min: 0.25 }));
      if (rnd() < 0.75) {
        const off = r * 0.32;
        const ridge = line(
          (u) => {
            const v = lerp(-0.7, R(0.1, 0.8), u);
            const bulge = (1 - v * v) * sag;
            return [px + nx * v * r + tx * off - tx * bulge, py + ny * v * r + ty * off - ty * bulge];
          },
          10,
          0.15,
        );
        g.ink.push(inkStroke(ridge, { w: 0.7 * ws, ts: 0.2, te: 0.4 }));
      }
      // A dormant bud on the lower nodes: two short ticks.
      if (tn < 0.5 && rnd() < 0.45) {
        const side = pick([1, -1]);
        const [ex, ey] = edge(tn, side);
        const lenB = dia(tn) * R(0.25, 0.45);
        const tip = [ex + nx * side * lenB, ey + ny * side * lenB - lenB * 0.9];
        g.ink.push(inkStroke(line((u) => quad([ex, ey], [ex + nx * side * lenB * 0.2, ey - lenB * 0.6], tip, u), 6, 0.2), { w: 1.0 * ws, ts: 0.05, te: 0.6 }));
      }
      bucket = A.body;
    }
  }

  // Branches and leaf fans from the upper nodes.
  const upper = nodes.filter((n) => n > leafFrom && n < 0.995);
  upper.forEach((tn, i) => {
    const side = i % 2 ? 1 : -1;
    if (rnd() < 0.25) return;
    const [ex, ey] = edge(tn, side * 0.6);
    const [nx, ny] = normal(tn);
    const reach = R(50, 120) * (0.6 + tn * 0.5) * LEAF_K;
    const lift = R(0.25, 0.75);
    const dir = [nx * side, ny * side];
    const end = [ex + dir[0] * reach, ey + dir[1] * reach - reach * lift];
    const ctrl = [ex + dir[0] * reach * 0.45, ey - reach * lift * 1.05];
    const br = line((u) => quad([ex, ey], ctrl, end, u), 18, 0.5);
    const brRec = { t: arcAt(tn), path: Array.from({ length: 9 }, (_, i) => quad([ex, ey], ctrl, end, i / 8)), polys: [] };
    A.branches.push(brRec);
    bucket = brRec.polys;
    g.ink.push(inkStroke(br, { w: R(1.4, 2.1) * Math.sqrt(LEAF_K), ts: 0.02, te: 0.65, min: 0.12, wobble: 0.8 }));
    bucket = null;
    // Twigs along the branch, each with a fan of leaves.
    const twigs = Math.round(R(1, 3));
    for (let k = 0; k <= twigs; k++) {
      const u = k === twigs ? 1 : R(0.4, 0.85);
      const at = quad([ex, ey], ctrl, end, u);
      fanCtx = { br: A.branches.length - 1, u };
      leafFan(g, at, side, R(5, 8), tn);
    }
  });
  // Crown at the top of the culm.
  fanCtx = { br: -1, u: 1 };
  leafFan(g, top, top[0] > x ? 1 : -1, R(7, 10), 1);
  fanCtx = { br: -1, u: arcAt(0.94) };
  leafFan(g, axis(0.94), -1, R(4, 6), 1);
  bucket = null;

  groups.push(g);
}

let fanCtx = null;
let LEAF_K = 1;
let curFan = null;

function leaf(g, at, angle, len, wid) {
  // Leaves hang: the axis droops toward the ground along its length.
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  const droop = len * R(0.2, 0.5);
  const axisPt = (u) => [at[0] + ca * len * u, at[1] + sa * len * u + droop * u * u];
  const widthAt = (u) => wid * Math.sin(Math.PI * Math.pow(u, 0.75)) * (u < 0.06 ? u / 0.06 : 1);
  const edgeLine = (side) =>
    line(
      (u) => {
        const [px, py] = axisPt(u);
        const [qx, qy] = axisPt(Math.min(1, u + 0.01));
        const dl = Math.hypot(qx - px, qy - py) || 1;
        const nx = -(qy - py) / dl;
        const ny = (qx - px) / dl;
        const w = (widthAt(u) / 2) * side;
        return [px + nx * w, py + ny * w];
      },
      20,
      0.2,
    );
  const up = edgeLine(1);
  const dn = edgeLine(-1);
  const mode = rnd();
  const shape = closedPath([...up, ...dn.slice().reverse()]);
  const rec = { a: (angle * 180) / Math.PI, fill: [...up, ...dn.slice().reverse()], c: mode < 0.11 ? 2 : mode < 0.42 ? 1 : 0, ink: [] };
  if (curFan) curFan.leaves.push(rec);
  bucket = rec.ink;
  if (mode < 0.11) {
    // A leaf filled solid with ink, the dark accents in a fan.
    g.leaves.push(`<path d="${shape}" fill="${INK}" opacity="0.9"/>`);
  } else {
    // Paper, or paper with a pale green wash, premixed so it is one shape.
    g.leaves.push(`<path d="${shape}" fill="${mode < 0.42 ? WASH_TINT : PAPER}"/>`);
    g.leaves.push(`<path d="${inkStroke(up, { w: R(0.9, 1.3) * Math.sqrt(LEAF_K), ts: 0.05, te: 0.35 })}" fill="${INK}"/>`);
    if (rnd() < 0.85) g.leaves.push(`<path d="${inkStroke(dn, { w: R(0.7, 1.1) * Math.sqrt(LEAF_K), ts: 0.1, te: 0.3 })}" fill="${INK}"/>`);
    if (rnd() < 0.7) {
      const rib = line((u) => axisPt(lerp(0.05, R(0.5, 0.8), u)), 10, 0.15);
      g.leaves.push(`<path d="${inkStroke(rib, { w: 0.55, ts: 0.1, te: 0.5 })}" fill="${INK}"/>`);
    }
  }
  bucket = null;
}

function leafFan(g, at, side, count, tn) {
  const n = Math.round(count);
  // Fans open outward and downward from the twig, like hands of a clock from 2 to 6.
  const base = side > 0 ? R(0.05, 0.55) : Math.PI - R(0.05, 0.55);
  curFan = { x: at[0], y: at[1], side, ...fanCtx, leaves: [] };
  if (g.anim) g.anim.fans.push(curFan);
  for (let i = 0; i < n; i++) {
    const spread = lerp(-0.9, 1.15, n === 1 ? 0.5 : i / (n - 1)) * side;
    const ang = base + spread + R(-0.12, 0.12);
    const len = R(26, 62) * (0.7 + tn * 0.35) * LEAF_K;
    leaf(g, [at[0] + R(-2, 2), at[1] + R(-2, 2)], ang, len, len * R(0.13, 0.18));
  }
  curFan = null;
}

function ground(y) {
  const out = [];
  // Two or three loose horizontal strokes, broken where the pen lifted.
  for (let k = 0; k < 3; k++) {
    const x0 = R(20, 140);
    const x1 = W - R(20, 160);
    const yy = y + k * R(9, 16) - 4;
    const pieces = Math.round(R(2, 4));
    for (let p = 0; p < pieces; p++) {
      const a = lerp(x0, x1, p / pieces) + R(4, 18);
      const b = lerp(x0, x1, (p + 1) / pieces) - R(4, 18);
      if (k > 0 && rnd() < 0.4) continue;
      const pts = line((u) => [lerp(a, b, u), yy + Math.sin(u * 3.1) * R(-2, 2)], 20, 0.8);
      out.push(inkStroke(pts, { w: k === 0 ? 1.6 : 0.9, ts: 0.08, te: 0.3 }));
    }
  }
  // Grass ticks and a few stones.
  for (let i = 0; i < 46; i++) {
    const gx = R(30, W - 30);
    const gy = y + R(-6, 10);
    const hgt = R(7, 20);
    const lean = R(-6, 6);
    const pts = line((u) => [gx + lean * u * u, gy - hgt * u], 6, 0.3);
    out.push(inkStroke(pts, { w: 0.9, ts: 0.05, te: 0.7, min: 0.08 }));
  }
  for (let i = 0; i < 5; i++) {
    const cx = R(60, W - 60);
    const cy = y + R(6, 22);
    const rx = R(4, 9);
    const pts = line((u) => [cx + Math.cos(u * 5.9 + 2.4) * rx, cy + Math.sin(u * 5.9 + 2.4) * rx * 0.55], 16, 0.25);
    out.push(inkStroke(pts, { w: 0.9, ts: 0.1, te: 0.3 }));
  }
  return out;
}

/* ---------- compose a stand ---------- */
const NOGROUND = args.includes("--noground");
const groundY = NOGROUND ? H + 6 : H - 70;
const culms = Number(opt("culms", 8));
const specs = [];
// A clump: culms rise from a few points close together and fan apart.
const nRoots = Number(opt("roots", 0));
const roots = nRoots
  ? Array.from({ length: nRoots }, (_, i) => (W * (i + 0.5)) / nRoots + R(-W / nRoots / 3, W / nRoots / 3))
  : [W * R(0.3, 0.4), W * R(0.55, 0.68), W * R(0.78, 0.86)];
const HMIN = Number(opt("hmin", 0.78));
const HMAX = Number(opt("hmax", 1.08));
const DSCALE = Number(opt("dscale", 1));
const LEAN = Number(opt("lean", 1));
for (let i = 0; i < culms; i++) {
  const rootX = roots[i % roots.length] + R(-34, 34);
  const fan = nRoots ? R(-0.5, 0.5) : (rootX - W * 0.55) / (W * 0.5);
  specs.push({
    x: rootX,
    base: groundY + R(-6, 10),
    height: H * R(HMIN, HMAX),
    d0: R(24, 38) * DSCALE,
    lean: (fan * R(60, 150) + R(-25, 25)) * LEAN,
    arch: (fan * R(60, 190) + R(-40, 40)) * LEAN,
    depth: rnd(),
  });
}
// Far culms first: thinner and drawn earlier, so near ones cover them.
specs.sort((a, b) => a.depth - b.depth);
// --layout file.json: an explicit, composed list of culm specs drawn in order
// (x, base, height, d0, lean, arch, optional leafFrom, leafScale) instead of the random stand.
const LAYOUT = opt("layout", null);
if (LAYOUT) JSON.parse(readFileSync(resolve(root, LAYOUT), "utf8")).forEach((sp) => culm(sp));
(LAYOUT ? [] : specs).forEach((sp, i) => {
  if (i < Math.floor(culms / 2.5)) {
    sp.d0 *= 0.66;
    sp.height *= 0.9;
  }
  culm(sp);
});

const groundInk = NOGROUND ? [] : ground(groundY);

/* ---------- write ---------- */
const svg = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`,
  groundInk.length ? `<path id="ground" fill="${INK}" d="${groundInk.join("")}"/>` : "",
  ...groups.map(
    (g, i) =>
      `<g class="culm" data-i="${i}">` +
      `<g class="body">${g.fill.join("")}${g.wash.join("")}<path fill="${INK}" d="${g.ink.filter(Boolean).join("")}"/></g>` +
      `<g class="leaves">${g.leaves.join("")}</g>` +
      `</g>`,
  ),
  `</svg>`,
].join("");

const outPath = resolve(root, OUT);
// With --anim and no --out, only the JSON is written.
if (!(ANIM && !args.includes("--out"))) {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, svg);
  console.log(`${OUT}  ${(svg.length / 1024).toFixed(0)} KB  seed ${SEED}`);
}

if (ANIM) {
  // Lean paths: the same quadratic-through-midpoints curve, written relative
  // snapped to a coarse grid (--animgrid, in viewBox units; 0.5 by default).
  const GRID = Number(opt("animgrid", 0.5));
  const rn = (n) => Math.round(Math.round(n / GRID) * GRID * 1000) / 1000;
  const num = (n) => {
    const v = rn(n);
    return v === 0 ? "0" : String(v).replace(/^(-?)0\./, "$1.");
  };
  const pair = (x, y) => {
    const b = num(y);
    return num(x) + (b[0] === "-" ? "" : " ") + b;
  };
  const enc = (P) => {
    const n = P.length;
    // Snap to the grid first, then write deltas, so rounding never drifts.
    const S = P.map((p) => [rn(p[0]), rn(p[1])]);
    const mid = (a, b) => [rn((a[0] + b[0]) / 2), rn((a[1] + b[1]) / 2)];
    let cur = mid(S[n - 1], S[0]);
    let d = `M${pair(cur[0], cur[1])}q`;
    const parts = [];
    for (let i = 0; i < n; i++) {
      const p = S[i];
      const m = mid(p, S[(i + 1) % n]);
      parts.push(pair(p[0] - cur[0], p[1] - cur[1]), pair(m[0] - cur[0], m[1] - cur[1]));
      cur = m;
    }
    return d + parts.join(" ").replace(/ -/g, "-") + "z";
  };
  const encAll = (list) => list.filter((P) => P && P.length > 2).map(enc).join("");
  const poly = (P) => "M" + P.map((p) => pair(p[0], p[1])).join("L");
  const bbox = (lists, pad) => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const P of lists) for (const [x, y] of P) {
      if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y;
    }
    return [Math.floor(x0 - pad), Math.floor(y0 - pad), Math.ceil(x1 - x0 + 2 * pad), Math.ceil(y1 - y0 + 2 * pad)];
  };
  const r2 = (n) => Math.round(n * 100) / 100;
  const data = {
    w: W,
    h: H,
    ink: INK,
    paper: PAPER,
    tint: WASH_TINT,
    culms: groups.map(({ anim: A }) => {
      const rings = A.rings.map((r) => {
        const L = [r.x - r.nx * r.r * 1.2, r.y - r.ny * r.r * 1.2];
        return { t: r2(r.t), x: rn(L[0]), y: rn(L[1]), a: r2((Math.atan2(r.ny, r.nx) * 180) / Math.PI), d: encAll(r.polys) };
      });
      // Axis for the reveal mask, run on past the tip so the crown is fully uncovered.
      const ax = A.axis;
      const [pa, pb] = [ax[ax.length - 2], ax[ax.length - 1]];
      const dl = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]);
      const tip = [pb[0] + ((pb[0] - pa[0]) / dl) * 14, pb[1] + ((pb[1] - pa[1]) / dl) * 14];
      const all = [A.sil, ...A.body, ...A.rings.flatMap((r) => r.polys), ...A.branches.flatMap((b) => b.polys)];
      return {
        x: rn(A.x),
        y: rn(A.base),
        d0: rn(A.d0),
        box: bbox(all, 4),
        sil: enc(A.sil),
        ink: encAll(A.body),
        axis: poly([...ax, tip]),
        rings,
        br: A.branches.map((b) => ({ t: r2(b.t), m: poly(b.path), d: encAll(b.polys) })),
        fans: A.fans.map((f) => ({
          x: rn(f.x),
          y: rn(f.y),
          s: f.side,
          br: f.br,
          u: r2(f.u),
          box: bbox(f.leaves.flatMap((l) => [l.fill, ...l.ink]), 3),
          l: f.leaves.map((l) => [l.c, Math.round(l.a), enc(l.fill), encAll(l.ink)]),
        })),
      };
    }),
  };
  const json = JSON.stringify(data);
  const animPath = resolve(root, ANIM);
  mkdirSync(dirname(animPath), { recursive: true });
  writeFileSync(animPath, json);
  const { gzipSync } = await import("node:zlib");
  console.log(`${ANIM}  ${(json.length / 1024).toFixed(0)} KB, ${(gzipSync(json).length / 1024).toFixed(0)} KB gzip`);
}

if (args.includes("--webp")) {
  const sharp = (await import("sharp")).default;
  const webp = outPath.replace(/\.svg$/, ".webp");
  const density = Number(opt("density", 144));
  let img = sharp(Buffer.from(svg), { density });
  if (!args.includes("--transparent")) img = img.flatten({ background: PAPER });
  await img.webp({ quality: 82, alphaQuality: 90 }).toFile(webp);
  console.log(webp);
}

if (args.includes("--preview")) {
  const sharp = (await import("sharp")).default;
  const png = outPath.replace(/\.svg$/, ".preview.png");
  await sharp(Buffer.from(svg)).flatten({ background: "#ffffff" }).png().toFile(png);
  console.log(png);
}
