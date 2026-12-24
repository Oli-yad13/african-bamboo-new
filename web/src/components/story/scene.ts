/**
 * The home page story, drawn as one long pen sketch on white paper.
 *
 * Style: black hand-drawn line with a slight wobble, objects in three-quarter
 * view with real volume, lots of empty paper, and a few short handwritten
 * notes with little arrows: red for the key point, orange for the main flow,
 * blue for side notes. One deadpan farmer carries the story from scene to
 * scene and does the work in each.
 *
 * World units: the panorama is W wide and H tall. The ground runs along the
 * whole width at about y = 720. Each stroke has a draw window [x0, x1] in
 * world x: it is drawn while the scroll "pen" moves through that window.
 *
 * Everything is generated once, deterministically (seeded jitter), so the
 * server and client markup match.
 */

export const W = 8400;
export const H = 900;

import { makeInk, type Ink } from "./ink";

export type Tone = "red" | "orange" | "blue";

export type Stroke = {
  d: string;
  /** World x where drawing starts and ends. */
  x0: number;
  x1: number;
  /** Thinner secondary detail (grain, hatching, arrows). */
  fine?: boolean;
  /** Annotation colour; ink when absent. */
  tone?: Tone;
  /** Closed shape filled with paper once its outline is drawn, so it hides what is behind. */
  solid?: boolean;
  /** Paper fill with no outline, for objects built from separate edges. */
  mask?: boolean;
  /** Filled with ink: eyes, hair, biochar. */
  ink?: boolean;
};

export type Label = {
  text: string;
  x: number;
  y: number;
  /** World x at which the note appears. */
  x0: number;
  tone?: Tone;
  anchor?: "start" | "middle" | "end";
};

type Pt = [number, number];

/* ---------- helpers ---------- */

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let seedN = 1;
/** A fresh seed per call, in build order, so the drawing is the same every time. */
const seed = () => (seedN = (seedN * 16807) % 2147483647);

const r1 = (n: number) => Math.round(n * 10) / 10;
const f = (p: Pt) => `${r1(p[0])} ${r1(p[1])}`;
const stripM = (d: string) => d.replace(/^M[^A-Za-z]*/, "");
const add = (a: Pt, b: Pt, k = 1): Pt => [a[0] + b[0] * k, a[1] + b[1] * k];
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const unit = (a: Pt, b: Pt): Pt => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
};

/** Smooth curve through points (Catmull-Rom converted to cubic Bezier). */
function smooth(pts: Pt[], tension = 1, closed = false): string {
  const n = pts.length;
  if (n < 2) return "";
  const at = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.min(Math.max(i, 0), n - 1)]);
  const t = tension / 6;
  let d = `M${f(pts[0])}`;
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) * t, p1[1] + (p2[1] - p0[1]) * t];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) * t, p2[1] - (p3[1] - p1[1]) * t];
    d += `C${f(c1)} ${f(c2)} ${f(p2)}`;
  }
  return closed ? d + "Z" : d;
}

function poly(pts: Pt[], closed = false): string {
  return pts.map((p, i) => `${i ? "L" : "M"}${f(p)}`).join("") + (closed ? "Z" : "");
}

/** Nudge interior points, so long runs look drawn by hand. */
function wob(pts: Pt[], amp: number): Pt[] {
  const r = rng(seed());
  return pts.map((p, i) =>
    i === 0 || i === pts.length - 1 ? p : [p[0] + (r() - 0.5) * amp, p[1] + (r() - 0.5) * amp],
  );
}

/** A straight pen line: a slight wobble and a small overshoot at each end. */
function hl(a: Pt, b: Pt, amp = 1.1): string {
  const r = rng(seed());
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const u = unit(a, b);
  const nrm: Pt = [-u[1], u[0]];
  const n = Math.max(2, Math.round(len / 42));
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const off = i === 0 || i === n ? 0 : (r() - 0.5) * amp * 2;
    pts.push(add(lerp(a, b, i / n), nrm, off));
  }
  pts[0] = add(a, u, -r() * 2.4);
  pts[n] = add(b, u, r() * 2.4);
  return smooth(pts);
}

/** Points on an ellipse; angle 0 is right, PI/2 is the top. */
function arc(c: Pt, rx: number, ry: number, a0: number, a1: number, n = 16): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    out.push([c[0] + Math.cos(a) * rx, c[1] - Math.sin(a) * ry]);
  }
  return out;
}

function ellipse(c: Pt, rx: number, ry: number, n = 14): string {
  return smooth(arc(c, rx, ry, 0, Math.PI * 2, n).slice(0, n), 1, true);
}

/** A closed outline around a centre line: a limb, a culm, a bundle. */
function tube(pts: Pt[], w0: number, w1 = w0, end: "round" | "flat" = "round", start: "round" | "flat" = "round"): string {
  const n = pts.length;
  const tan = (i: number) => unit(pts[Math.max(i - 1, 0)], pts[Math.min(i + 1, n - 1)]);
  const L: Pt[] = [];
  const R: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const t = tan(i);
    const w = (w0 + ((w1 - w0) * i) / (n - 1)) / 2;
    L.push([pts[i][0] - t[1] * w, pts[i][1] + t[0] * w]);
    R.push([pts[i][0] + t[1] * w, pts[i][1] - t[0] * w]);
  }
  const te = tan(n - 1);
  const ts = tan(0);
  const Le = L[n - 1];
  const Re = R[n - 1];
  const L0 = L[0];
  const R0 = R[0];
  let d = smooth(L);
  d += end === "round"
    ? `C${f(add(Le, te, w1 * 0.66))} ${f(add(Re, te, w1 * 0.66))} ${f(Re)}`
    : `L${f(Re)}`;
  d += stripM(smooth([...R].reverse()));
  d += start === "round"
    ? `C${f(add(R0, ts, -w0 * 0.66))} ${f(add(L0, ts, -w0 * 0.66))} ${f(L0)}Z`
    : "Z";
  return d;
}

function pointOnQuad(a: Pt, c: Pt, b: Pt, t: number): { p: Pt; tan: Pt } {
  const u = 1 - t;
  const p: Pt = [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
  const tan: Pt = [2 * u * (c[0] - a[0]) + 2 * t * (b[0] - c[0]), 2 * u * (c[1] - a[1]) + 2 * t * (b[1] - c[1])];
  const l = Math.hypot(tan[0], tan[1]) || 1;
  return { p, tan: [tan[0] / l, tan[1] / l] };
}

/** A small arrow, curved by `bend` (positive bows to the left of travel). */
function arrow(a: Pt, b: Pt, bend: number, x0: number, tone?: Tone): Stroke {
  const u = unit(a, b);
  const mid = add(lerp(a, b, 0.5), [-u[1], u[0]], bend);
  const e = unit(mid, b);
  const rot = (v: Pt, ang: number): Pt => [v[0] * Math.cos(ang) - v[1] * Math.sin(ang), v[0] * Math.sin(ang) + v[1] * Math.cos(ang)];
  const back: Pt = [-e[0], -e[1]];
  const h1 = add(b, rot(back, 0.46), 13);
  const h2 = add(b, rot(back, -0.46), 13);
  return {
    d: `M${f(a)}Q${f(mid)} ${f(b)}M${f(h1)}L${f(b)}L${f(h2)}`,
    x0,
    x1: x0 + 60,
    fine: true,
    tone,
  };
}

/* ---------- three-quarter view ---------- */

/** The depth axis runs back and up to the right. */
const DX = 0.55;
const DY = 0.33;

/** A box standing on o (front-bottom-left), lifted by y0. */
function box(o: Pt, w: number, h: number, d: number, x0: number, x1: number, y0 = 0): Stroke[] {
  const P = (x: number, y: number, z: number): Pt => [o[0] + x + z * DX, o[1] - y0 - y - z * DY];
  const sil = [P(0, 0, 0), P(w, 0, 0), P(w, 0, d), P(w, h, d), P(0, h, d), P(0, h, 0)];
  const edges = [
    [P(0, 0, 0), P(w, 0, 0)], [P(w, 0, 0), P(w, h, 0)], [P(w, h, 0), P(0, h, 0)], [P(0, h, 0), P(0, 0, 0)],
    [P(0, h, 0), P(0, h, d)], [P(0, h, d), P(w, h, d)], [P(w, h, d), P(w, h, 0)],
    [P(w, 0, 0), P(w, 0, d)], [P(w, 0, d), P(w, h, d)],
  ] as [Pt, Pt][];
  return [
    { d: poly(sil, true), x0: x1, x1: x1 + 1, mask: true },
    { d: edges.map(([a, b]) => hl(a, b, 0.8)).join(""), x0, x1 },
  ];
}

/** A standing cylinder whose base ellipse sits with its front on the ground at c. */
function cylinder(c: Pt, rx: number, ry: number, h: number, x0: number, x1: number): Stroke[] {
  const b: Pt = [c[0], c[1] - ry];
  const t: Pt = [b[0], b[1] - h];
  const sil = [...arc(b, rx, ry, Math.PI, Math.PI * 2, 14), ...arc(t, rx, ry, 0, Math.PI, 14)];
  const out =
    hl([b[0] - rx, b[1]], [t[0] - rx, t[1]]) +
    hl([b[0] + rx, b[1]], [t[0] + rx, t[1]]) +
    smooth(arc(b, rx, ry, Math.PI, Math.PI * 2, 12)) +
    ellipse(t, rx, ry, 16);
  return [
    { d: poly(sil, true), x0: x1, x1: x1 + 1, mask: true },
    { d: out, x0, x1 },
  ];
}

/* ---------- the ground ---------- */

const groundPts: Pt[] = [
  [-40, 734], [260, 728], [560, 738], [820, 724], [1000, 668], [1150, 584],
  [1270, 512], [1370, 478], [1460, 494], [1560, 560], [1680, 640], [1820, 704],
  [2000, 722], [2400, 727], [2800, 717], [3200, 724], [3600, 713], [4000, 722],
  [4400, 728], [4800, 720], [5200, 726], [5600, 718], [6000, 724], [6400, 722],
  [6800, 716], [7200, 722], [7600, 720], [8000, 724], [8440, 721],
];

/** Ground height at x (linear between control points; close to the curve). */
export function g(x: number): number {
  for (let i = 0; i < groundPts.length - 1; i++) {
    const [ax, ay] = groundPts[i];
    const [bx, by] = groundPts[i + 1];
    if (x >= ax && x <= bx) return ay + ((x - ax) / (bx - ax)) * (by - ay);
  }
  return 722;
}

/* ---------- plants ---------- */

/** A narrow leaf with a midrib. */
function leaf(base: Pt, angle: number, len: number, width = 0.2): string {
  const a = (angle * Math.PI) / 180;
  const dir: Pt = [Math.cos(a), -Math.sin(a)];
  const tip = add(base, dir, len);
  const n: Pt = [-dir[1], dir[0]];
  const mid = lerp(base, tip, 0.45);
  const w = len * width;
  return (
    `M${f(base)}Q${f(add(mid, n, w))} ${f(tip)}Q${f(add(mid, n, -w * 0.8))} ${f(base)}Z` +
    `M${f(add(base, dir, len * 0.12))}L${f(add(base, dir, len * 0.72))}`
  );
}

/** A distant culm in a single line, for the far ridge. */
function culmFar(x: number, h: number, lean: number): string {
  const r = rng(seed());
  const base: Pt = [x, g(x) + 2];
  const top: Pt = [x + lean, g(x) - h];
  const ctrl: Pt = [x + lean * 0.15 + (r() - 0.5) * 10, g(x) - h * 0.55];
  let d = `M${f(base)}Q${f(ctrl)} ${f(top)}`;
  for (let y = 30 + r() * 12; y < h - 16; y += 34 + r() * 10) {
    const { p, tan } = pointOnQuad(base, ctrl, top, y / h);
    const n: Pt = [-tan[1], tan[0]];
    d += `M${f(add(p, n, -3.5))}L${f(add(p, n, 3.5))}`;
  }
  for (const [t, ang] of [[0.82, 30], [0.92, 160], [1, 60]] as const) {
    const { p } = pointOnQuad(base, ctrl, top, t);
    const a = ((ang + (r() - 0.5) * 20) * Math.PI) / 180;
    const tip = add(p, [Math.cos(a), -Math.sin(a)], 22);
    d += `M${f(p)}Q${f(add(lerp(p, tip, 0.5), [0, -5]))} ${f(tip)}`;
  }
  return d;
}

/** A bamboo culm with volume: a tapering tube, node rings, twigs and leaves. */
function culm(x: number, h: number, lean: number, w: number, start: number, leaves = 4): Stroke[] {
  const r = rng(seed());
  const base: Pt = [x, g(x) + 3];
  const top: Pt = [x + lean, g(x) - h];
  const ctrl: Pt = [x + lean * 0.2 + (r() - 0.5) * 8, g(x) - h * 0.55];
  const N = Math.max(6, Math.round(h / 40));
  const pts: Pt[] = [];
  for (let i = 0; i <= N; i++) pts.push(pointOnQuad(base, ctrl, top, i / N).p);
  const body = tube(pts, w, w * 0.6, "flat", "flat");

  let rings = "";
  for (let y = 46 + r() * 20; y < h - 26; y += 62 + r() * 22) {
    const t = y / h;
    const { p, tan } = pointOnQuad(base, ctrl, top, t);
    const half = (w + (w * 0.6 - w) * t) / 2 + 1.2;
    const n: Pt = [-tan[1], tan[0]];
    const a = add(p, n, half);
    const b = add(p, n, -half);
    const low = add(p, tan, -4);
    rings += `M${f(a)}Q${f(low)} ${f(b)}`;
    rings += `M${f(add(a, tan, 4))}Q${f(add(low, tan, 4))} ${f(add(b, tan, 4))}`;
  }

  let twigs = "";
  let leafD = "";
  const angles = [26, 152, -18, 196, 48, 132];
  const len = Math.min(30 + h * 0.06, 58);
  for (let i = 0; i < leaves; i++) {
    const t = 0.62 + (i / Math.max(leaves - 1, 1)) * 0.36;
    const { p } = pointOnQuad(base, ctrl, top, t);
    const ang = angles[i % angles.length] + (r() - 0.5) * 14;
    const a = (ang * Math.PI) / 180;
    const right = Math.cos(a) > 0;
    const tw = add(p, [Math.cos(a), -Math.sin(a)], len * 0.5);
    twigs += `M${f(p)}Q${f(add(lerp(p, tw, 0.5), [0, -6]))} ${f(tw)}`;
    leafD += leaf(tw, ang + (right ? -26 : 26), len * (0.9 + r() * 0.3), 0.17);
    leafD += leaf(tw, ang + (right ? 8 : -8), len * (0.7 + r() * 0.2), 0.17);
  }

  const span = Math.max(150, h * 0.4);
  return [
    { d: body, x0: start, x1: start + span, solid: true },
    { d: rings, x0: start + span * 0.5, x1: start + span * 1.05, fine: true },
    { d: twigs, x0: start + span * 0.85, x1: start + span * 1.1, fine: true },
    { d: leafD, x0: start + span * 0.95, x1: start + span * 1.45, solid: true },
  ];
}

function seedling(x: number, h: number, x0: number): Stroke[] {
  const y = g(x) + 1;
  const top: Pt = [x + 3, y - h];
  return [
    { d: smooth([[x, y], [x + 2, y - h * 0.5], top]), x0, x1: x0 + 30 },
    { d: leaf([x + 2, y - h * 0.7], 34, h * 0.55, 0.3) + leaf([x + 2.5, y - h * 0.86], 146, h * 0.48, 0.3), x0: x0 + 30, x1: x0 + 60, solid: true },
  ];
}

function maize(x: number, h: number, x0: number): Stroke[] {
  const r = rng(seed());
  const y = g(x) + 2;
  const stalk = tube([[x, y], [x + 2, y - h * 0.5], [x + 1, y - h]], 7, 4, "flat", "flat");
  let blades = "";
  for (let i = 0; i < 4; i++) {
    const t = 0.24 + i * 0.19;
    const side = i % 2 ? -1 : 1;
    const by = y - h * t;
    const tip: Pt = [x + side * (62 + r() * 14), by + 6];
    blades += `M${f([x + 2, by])}Q${f([x + side * 30, by - 34])} ${f(tip)}Q${f([x + side * 30, by - 22])} ${f([x + 2, by + 6])}Z`;
  }
  const cob = smooth([[x + 4, y - h * 0.44], [x + 18, y - h * 0.5], [x + 26, y - h * 0.62], [x + 20, y - h * 0.66], [x + 8, y - h * 0.58]], 1, true);
  return [
    { d: stalk, x0, x1: x0 + 60, solid: true },
    { d: blades, x0: x0 + 50, x1: x0 + 120, solid: true },
    { d: cob, x0: x0 + 110, x1: x0 + 130, solid: true },
  ];
}

function tuft(x: number, s = 1): string {
  const y = g(x) + 1;
  return (
    smooth([[x - 2, y], [x - 6 * s, y - 10 * s], [x - 12 * s, y - 15 * s]]) +
    smooth([[x, y], [x + 1, y - 13 * s], [x + 3 * s, y - 20 * s]]) +
    smooth([[x + 2, y], [x + 8 * s, y - 9 * s], [x + 14 * s, y - 12 * s]])
  );
}

function pebbles(x: number): string {
  const y = g(x);
  return ellipse([x, y + 10], 7, 3, 8) + ellipse([x + 16, y + 15], 4, 2, 8);
}

/** Short slanted strokes under the ground line: soil in section. */
function soil(xa: number, xb: number, step = 24): string {
  const r = rng(seed());
  let d = "";
  for (let x = xa; x < xb; x += step + r() * 10) {
    const y = g(x) + 10 + r() * 10;
    const l = 8 + r() * 8;
    d += `M${f([x, y])}L${f([x - l * 0.5, y + l])}`;
  }
  return d;
}

function tree(x: number, h: number, start: number): Stroke[] {
  const r = rng(seed());
  const gy = g(x);
  const trunk = tube([[x, gy + 3], [x + 2, gy - h * 0.25], [x + 6, gy - h * 0.5]], 30, 16, "flat", "flat");
  const c: Pt = [x + 8, gy - h * 0.72];
  const rx = h * 0.44;
  const ry = h * 0.3;
  const n = 12;
  const pts = arc(c, rx, ry, Math.PI * 0.5, Math.PI * 2.5, n).slice(0, n).map((p) => {
    const k = 1 + (r() - 0.5) * 0.16;
    return [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k] as Pt;
  });
  let crown = `M${f(pts[0])}`;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const mid = lerp(a, b, 0.5);
    const out = unit(c, mid);
    crown += `Q${f(add(mid, out, 0.32 * Math.hypot(b[0] - a[0], b[1] - a[1]) + 8))} ${f(b)}`;
  }
  crown += "Z";
  let curls = "";
  for (let i = 0; i < 5; i++) {
    const p: Pt = [c[0] + (r() - 0.5) * rx * 1.1, c[1] + (r() - 0.5) * ry * 0.9];
    const s = 8 + r() * 6;
    curls += smooth([[p[0] - s, p[1] + s * 0.3], [p[0], p[1] - s * 0.6], [p[0] + s * 0.7, p[1]], [p[0], p[1] + s * 0.5], [p[0] - s * 0.1, p[1]]]);
  }
  const branches =
    smooth([[x + 4, gy - h * 0.48], [x - 20, gy - h * 0.6], [x - 46, gy - h * 0.64]]) +
    smooth([[x + 6, gy - h * 0.5], [x + 30, gy - h * 0.62], [x + 54, gy - h * 0.7]]);
  return [
    { d: trunk, x0: start, x1: start + 120, solid: true },
    { d: crown, x0: start + 100, x1: start + 360, solid: true },
    { d: branches, x0: start + 330, x1: start + 380, fine: true },
    { d: curls, x0: start + 360, x1: start + 420, fine: true },
  ];
}

/* ---------- people ---------- */

type Pose = {
  head: Pt;
  neck: Pt;
  hip: Pt;
  armB: Pt[];
  armF: Pt[];
  legB: Pt[];
  legF: Pt[];
  /** Shoulder and hip widths. */
  sw?: number;
  hw?: number;
  /** 1 faces right, 0 faces the viewer. */
  face?: number;
  /** Draw a shoe at the end of each leg (back, front). */
  feet?: [boolean, boolean];
};

type Wear = "wrap" | "cap" | "hair";

type PersonOpts = {
  flip?: boolean;
  s?: number;
  /** Something held, in the person's own coordinates. */
  held?: (T: (p: Pt) => Pt) => Stroke[];
  /** Held behind the head (on the shoulder) instead of in front. */
  heldBehind?: boolean;
};

/**
 * A deadpan person drawn as paper-filled shapes, back to front, so the parts
 * overlap like an ink drawing. Coordinates are relative to the feet, y up.
 */
function person(at: Pt, pose: Pose, wear: Wear, start: number, o: PersonOpts = {}): Stroke[] {
  const k = o.s ?? 1;
  const fl = o.flip ? -1 : 1;
  const T = ([x, y]: Pt): Pt => [at[0] + x * k * fl, at[1] - y * k];
  const span = 260;
  const win = (a: number, b: number) => ({ x0: start + a * span, x1: start + b * span });
  // A held thing draws in the given window; its paper mask lands once it is drawn.
  const hold = (items: Stroke[], a: number, b: number) =>
    items.map((it) => (it.mask ? { ...it, x0: start + b * span, x1: start + b * span + 1 } : { ...it, ...win(a, b) }));
  const face = (pose.face ?? 1) * fl;
  const out: Stroke[] = [];

  const foot = (ankle: Pt, dir: number) =>
    smooth(
      [
        [ankle[0] - dir * 7 * k, ankle[1] - 4 * k],
        [ankle[0] - dir * 9 * k, at[1] + 1],
        [ankle[0] + dir * 19 * k, at[1] + 1],
        [ankle[0] + dir * 17 * k, at[1] - 8 * k],
        [ankle[0] + dir * 4 * k, ankle[1] - 7 * k],
      ],
      0.7,
      true,
    );

  const feet = pose.feet ?? [true, true];
  [pose.legB, pose.legF].forEach((leg, i) => {
    const pts = leg.map(T);
    out.push({ d: tube(pts, 17 * k, 14 * k), ...win(i * 0.1, 0.18 + i * 0.1), solid: true });
    if (feet[i]) {
      const dir = face === 0 ? (i ? 0.6 : -0.6) : Math.sign(face);
      out.push({ d: foot(pts[pts.length - 1], dir), ...win(0.24 + i * 0.04, 0.3 + i * 0.04), solid: true });
    }
  });

  out.push({ d: tube(pose.armB.map(T), 13 * k, 11 * k), ...win(0.3, 0.42), solid: true });

  // Neck, then the shirt over it.
  const neckTop = lerp(pose.neck, pose.head, 0.55);
  out.push({ d: tube([T(pose.neck), T(neckTop)], 13 * k, 12 * k), ...win(0.4, 0.44), solid: true });
  {
    const a = T(pose.neck);
    const b = T(pose.hip);
    const dir = unit(a, b);
    const nrm: Pt = [-dir[1], dir[0]];
    const sw = ((pose.sw ?? 46) * k) / 2;
    const hw = ((pose.hw ?? 42) * k) / 2;
    const P = (t: number, w: number): Pt => add(lerp(a, b, t), nrm, w);
    const torso = smooth(
      [P(0, 9 * k), P(0.08, sw), P(0.36, sw * 0.95), P(0.76, hw * 0.94), P(1, hw), add(b, dir, 3 * k),
        P(1, -hw), P(0.76, -hw * 0.94), P(0.36, -sw * 0.95), P(0.08, -sw), P(0, -9 * k)],
      0.8,
      true,
    );
    out.push({ d: torso, ...win(0.42, 0.6), solid: true });
    // A placket or a fold, so the shirt reads as cloth.
    out.push({ d: smooth([P(0.12, 1.5 * k), P(0.5, -1 * k), P(0.86, 1 * k)]), ...win(0.58, 0.62), fine: true });
  }

  if (o.held && o.heldBehind) out.push(...hold(o.held(T), 0.6, 0.7));

  const hc = T(pose.head);
  const R = 22 * k;
  {
    const r = rng(seed());
    const pts = arc(hc, R * 0.96, R * 1.04, 0, Math.PI * 2, 12).slice(0, 12).map((p) => add(p, [(r() - 0.5) * 1.6, (r() - 0.5) * 1.6]));
    out.push({ d: smooth(pts, 1, true), ...win(0.62, 0.76), solid: true });
  }

  // Headwear.
  {
    const side = Math.sign(face) || 0;
    if (wear === "wrap") {
      const top = [...arc(hc, R + 3 * k, R + 9 * k, Math.PI * 0.95, Math.PI * 0.05, 8)];
      const brow: Pt[] = [add(hc, [R * 0.9, -R * 0.12]), add(hc, [side * 3 * k, -R * 0.22]), add(hc, [-R * 0.9, -R * 0.12])];
      out.push({ d: smooth([...top, ...brow], 0.9, true), ...win(0.74, 0.84), solid: true });
      const knot = add(hc, side ? [-side * (R + 4 * k), -R * 0.7] : [R * 0.72, -(R + 3 * k)]);
      out.push({ d: ellipse(knot, 7 * k, 6 * k, 8), ...win(0.83, 0.86), solid: true });
      out.push({
        d: smooth([add(hc, [-R * 0.6, -R * 0.62]), add(hc, [0, -R * 0.9]), add(hc, [R * 0.6, -R * 0.66])]) +
          smooth([add(hc, [-R * 0.7, -R * 0.34]), add(hc, [side * 4 * k, -R * 0.52]), add(hc, [R * 0.7, -R * 0.36])]),
        ...win(0.85, 0.88),
        fine: true,
      });
    } else if (wear === "cap") {
      const top = arc(hc, R + 2 * k, R + 5 * k, Math.PI * 0.98, Math.PI * 0.02, 8);
      out.push({ d: smooth([...top, add(hc, [R, -R * 0.18]), add(hc, [-R, -R * 0.18])], 0.9, true), ...win(0.74, 0.84), solid: true });
      const brim = side
        ? smooth([add(hc, [side * R * 0.5, -R * 0.12]), add(hc, [side * (R + 18 * k), -R * 0.02]), add(hc, [side * (R + 16 * k), -R * 0.2]), add(hc, [side * R * 0.6, -R * 0.3])], 0.8, true)
        : smooth([add(hc, [-R * 0.85, -R * 0.14]), add(hc, [0, R * 0.02]), add(hc, [R * 0.85, -R * 0.14]), add(hc, [0, -R * 0.24])], 0.8, true);
      out.push({ d: brim, ...win(0.84, 0.88), solid: true });
    } else {
      const top = arc(hc, R + 1.5 * k, R + 3.5 * k, Math.PI * 1.02, -Math.PI * 0.02, 10);
      const line: Pt[] = [add(hc, [R * 0.92, -R * 0.08]), add(hc, [R * 0.4, -R * 0.42]), add(hc, [-R * 0.3, -R * 0.38]), add(hc, [-R * 0.92, -R * 0.08])];
      out.push({ d: smooth([...top, ...line], 0.9, true), ...win(0.74, 0.86), ink: true });
    }
  }

  // Two dots and no mouth: serious, not cute.
  {
    const ex = face * 7 * k;
    const gap = face === 0 ? 8 * k : 6 * k;
    const ey = R * 0.14;
    out.push({
      d: ellipse(add(hc, [ex - gap, ey]), 2.3 * k, 2.7 * k, 8) + ellipse(add(hc, [ex + gap, ey]), 2.3 * k, 2.7 * k, 8),
      ...win(0.88, 0.9),
      fine: true,
      ink: true,
    });
  }

  if (o.held && !o.heldBehind) out.push(...hold(o.held(T), 0.78, 0.92));

  out.push({ d: tube(pose.armF.map(T), 13 * k, 11 * k), ...win(0.88, 1), solid: true });
  return out;
}

const STAND = {
  head: [4, 226] as Pt,
  neck: [2, 200] as Pt,
  hip: [0, 118] as Pt,
  legB: [[-8, 118], [-10, 64], [-12, 10]] as Pt[],
  legF: [[8, 118], [10, 64], [12, 10]] as Pt[],
};

const FRONT = {
  head: [0, 226] as Pt,
  neck: [0, 200] as Pt,
  hip: [0, 118] as Pt,
  legB: [[-11, 118], [-12, 64], [-13, 10]] as Pt[],
  legF: [[11, 118], [12, 64], [13, 10]] as Pt[],
  sw: 52,
  hw: 46,
  face: 0,
};

/* ---------- things people hold ---------- */

function basket(c: Pt, rx: number, h: number): Stroke[] {
  const ry = rx * 0.3;
  const [mask, rim] = cylinder(c, rx, ry, h, 0, 1);
  const b: Pt = [c[0], c[1] - ry];
  let weave = smooth(arc([b[0], b[1] - h * 0.5], rx, ry, Math.PI, Math.PI * 2, 10));
  for (let i = 1; i < 6; i++) {
    const x = b[0] - rx + (2 * rx * i) / 6;
    weave += `M${f([x, b[1] - h + 2])}L${f([x + 2, b[1] + Math.sqrt(Math.max(0, 1 - ((x - b[0]) / rx) ** 2)) * ry - 2])}`;
  }
  return [mask, { ...rim, solid: false }, { d: weave, x0: 0, x1: 1, fine: true }];
}

function sack(c: Pt, w: number, h: number): Stroke[] {
  const [x, y] = c;
  const body = smooth(
    [[x - w * 0.5, y], [x - w * 0.56, y - h * 0.45], [x - w * 0.3, y - h * 0.82], [x - w * 0.12, y - h * 0.86],
      [x - w * 0.2, y - h], [x, y - h * 0.94], [x + w * 0.22, y - h * 1.02], [x + w * 0.14, y - h * 0.86],
      [x + w * 0.32, y - h * 0.8], [x + w * 0.56, y - h * 0.42], [x + w * 0.5, y]],
    0.8,
    true,
  );
  const tie = smooth([[x - w * 0.16, y - h * 0.84], [x, y - h * 0.8], [x + w * 0.16, y - h * 0.84]]);
  const folds = smooth([[x - w * 0.2, y - h * 0.7], [x - w * 0.26, y - h * 0.4], [x - w * 0.2, y - h * 0.12]]);
  return [
    { d: body, x0: 0, x1: 1, solid: true },
    { d: tie + folds, x0: 0, x1: 1, fine: true },
  ];
}

function pot(x: number, y: number, h: number): string {
  return smooth([[x - 9, y], [x + 9, y], [x + 11, y - h], [x + 6, y - h - 2], [x - 6, y - h - 2], [x - 11, y - h]], 0.35, true);
}

/* ---------- the panorama ---------- */

/**
 * An island of land, the way a sketchbook shows a place: the ground on top,
 * a cliff of soil below with a little hatching, everything else stands on it.
 */
function island(xa: number, xb: number, x0: number, x1: number): Stroke[] {
  const r = rng(seed());
  const top: Pt[] = [];
  for (let x = xa; x < xb; x += 60) top.push([x, g(x)]);
  top.push([xb, g(xb)]);
  const ya = g(xa);
  const yb = g(xb);
  const bottom = Math.max(ya, yb, 722) + 176;
  const under: Pt[] = [];
  for (let x = xb - 70; x > xa + 70; x -= 90) under.push([x, bottom + (r() - 0.5) * 14]);
  const outline = smooth(
    wob([...top, [xb + 6, yb + 40], [xb - 20, yb + 120], [xb - 46, bottom - 6], ...under, [xa + 44, bottom - 8], [xa + 18, ya + 116], [xa - 6, ya + 38]], 3),
    1,
    true,
  );
  let hatch = "";
  for (const [from, dir] of [[xa + 14, 1], [xb - 14, -1]] as const) {
    for (let i = 0; i < 6; i++) {
      const x = from + dir * (i * 13 + r() * 5);
      const y = g(x) + 24 + r() * 16;
      hatch += `M${f([x, y])}L${f([x + dir * 2, y + 30 + r() * 46 - i * 4])}`;
    }
  }
  return [
    { d: outline, x0, x1, solid: true },
    { d: hatch, x0: x1, x1: x1 + 40, fine: true },
  ];
}

const labels: (Label & { ch: number })[] = [];
const chapterMarks: [number, number][] = [];

function build(): Stroke[] {
  seedN = 1;
  const s: Stroke[] = [];
  let cur = 0;
  const begin = (ch: number) => {
    cur = ch;
    chapterMarks.push([s.length, ch]);
  };
  const note = (text: string, x: number, y: number, x0: number, tone?: Tone, anchor: Label["anchor"] = "start") =>
    labels.push({ text, x, y, x0, tone, anchor, ch: cur });

  /* Hero: highland bamboo on a far ridge, terraces on its face. */
  begin(0);
  s.push(...island(ISLES[0][0], ISLES[0][1], 0, 420));
  {
    let far = "";
    for (const [x, h, lean] of [[1188, 120, -6], [1232, 156, 4], [1270, 136, 8], [1322, 176, -4], [1378, 150, 6], [1430, 128, 10]] as const) {
      far += culmFar(x, h, lean);
    }
    s.push({ d: far, x0: 420, x1: 720, fine: true });
    let terraces = "";
    for (let i = 1; i <= 3; i++) {
      const pts: Pt[] = [];
      for (let x = 1120 + i * 46; x <= 1580 - i * 46; x += 40) pts.push([x, g(x) + 20 * i + Math.sin(x / 70) * 2]);
      terraces += smooth(wob(pts, 2));
    }
    s.push({ d: terraces, x0: 640, x1: 800, fine: true });
    s.push({ d: tuft(520, 0.9) + tuft(700, 1.1) + pebbles(600), x0: 780, x1: 820, fine: true });
    s.push(arrow([1118, 430], [1178, 482], -14, 820, "blue"));
    note("highland bamboo", 1110, 422, 860, "blue", "end");
  }

  /* 1. Half a hectare, marked out, and the first seedling going in. */
  begin(1);
  s.push(...island(ISLES[1][0], ISLES[1][1], 1840, 1960));
  {
    const a = 1960;
    const b = 2480;
    const dz: Pt = [160 * DX, -160 * DY];
    const A: Pt = [a, g(a)];
    const B: Pt = [b, g(b)];
    const A2 = add(A, dz);
    const B2 = add(B, dz);
    s.push({ d: hl(A, A2) + hl(A2, B2, 1.6) + hl(B2, B), x0: 1900, x1: 2010 });
    // The planting design: holes in rows across the plot.
    let holes = "";
    for (const z of [36, 82, 128]) {
      for (let i = 0; i < 6; i++) {
        const p: Pt = [a + 50 + i * 82 + z * DX, g(a + i * 82) - z * DY];
        holes += ellipse(p, 6, 2.2, 8);
      }
    }
    s.push({ d: holes, x0: 2000, x1: 2080, fine: true });
    // Stakes at the corners, string between them.
    const post = (p: Pt, h: number) => tube([p, add(p, [1, -h])], 7, 6, "flat", "flat");
    s.push({ d: post(A, 62) + post(B, 62) + post(A2, 50) + post(B2, 50), x0: 2010, x1: 2060, solid: true });
    s.push({
      d: hl(add(A, [0, -54]), add(A2, [0, -44])) + hl(add(A2, [0, -44]), add(B2, [0, -44]), 1.4) + hl(add(B2, [0, -44]), add(B, [0, -54])),
      x0: 2060,
      x1: 2110,
      fine: true,
    });
    // Tired soil: cracks running into the ground under the plot.
    let cracks = "";
    for (const x of [2010, 2090, 2440]) {
      const r = rng(seed());
      const pts: Pt[] = [[x, g(x) + 2]];
      let cx = x;
      let cy = g(x) + 2;
      for (let i = 0; i < 4; i++) {
        cx += (r() - 0.5) * 18;
        cy += 11 + r() * 8;
        pts.push([cx, cy]);
      }
      cracks += poly(pts) + poly([pts[2], add(pts[2], [12, 10])]);
    }
    s.push({ d: cracks + soil(1970, 2470, 30), x0: 1960, x1: 2040, fine: true });

    // The farmer kneels and plants.
    const kx = 2290;
    const at: Pt = [kx, g(kx)];
    s.push({ d: ellipse([kx + 78, g(kx) + 2], 15, 4, 10), x0: 2200, x1: 2220, fine: true });
    s.push(...seedling(kx + 76, 52, 2210));
    s.push(
      ...person(
        at,
        {
          head: [30, 174],
          neck: [14, 150],
          hip: [-16, 70],
          legB: [[-22, 72], [-8, 32], [2, 8], [-30, 6], [-64, 8]],
          legF: [[-8, 74], [30, 86], [44, 60], [46, 10]],
          armB: [[4, 138], [26, 100], [52, 62], [62, 40]],
          armF: [[16, 140], [40, 104], [62, 60], [72, 32]],
          sw: 40,
          hw: 38,
          face: 1,
          feet: [false, true],
        },
        "wrap",
        2140,
      ),
    );
    // Seedlings waiting in their nursery bags.
    s.push({ d: pot(2420, g(2420) + 1, 20) + pot(2448, g(2448) + 1, 18) + pot(2474, g(2474) + 1, 20), x0: 2380, x1: 2420, solid: true });
    let sprouts = "";
    for (const [x, ph] of [[2420, 20], [2448, 18], [2474, 20]] as const) {
      const y = g(x) - ph;
      sprouts += smooth([[x, y], [x + 2, y - 14], [x + 1, y - 26]]) + leaf([x + 1, y - 18], 30, 17, 0.3) + leaf([x + 1, y - 22], 150, 15, 0.3);
    }
    s.push({ d: sprouts, x0: 2420, x1: 2450, fine: true });

    s.push(arrow([2200, 622], [2214, 668], 10, 2040, "blue"));
    note("planting design", 2120, 612, 2040, "blue", "middle");
    s.push(arrow([2060, 822], [2028, 774], -10, 2010, "red"));
    note("tired soil", 2040, 852, 2010, "red");
  }

  /* 2. The same hectare, many harvests. */
  begin(2);
  s.push(...island(ISLES[2][0], ISLES[2][1], 2560, 2700));
  {
    s.push(...seedling(2790, 40, 2700));
    s.push(...seedling(2850, 60, 2740));
    s.push(...maize(2960, 170, 2800));
    s.push(...maize(3036, 204, 2860));
    // The farmer again, with a basket of the harvest.
    const at: Pt = [3150, g(3150)];
    s.push(
      ...person(
        at,
        {
          ...STAND,
          armB: [[-14, 188], [-20, 148], [8, 124]],
          armF: [[14, 188], [30, 150], [42, 126]],
          sw: 46,
          hw: 42,
          face: 0.6,
        },
        "wrap",
        3000,
        {
          held: (T) => {
            const c = T([26, 92]);
            return [
              ...basket(c, 32, 34),
              { d: ellipse(add(c, [-12, -46]), 8, 13, 10) + ellipse(add(c, [6, -48]), 8, 14, 10) + ellipse(add(c, [20, -44]), 7, 12, 10), x0: 0, x1: 1, solid: true },
            ];
          },
        },
      ),
    );
    const grove: [number, number, number, number][] = [
      [3330, 300, -10, 13], [3384, 360, 6, 15], [3434, 330, -6, 14], [3486, 390, 12, 16],
      [3536, 310, -8, 13], [3588, 370, 10, 15], [3642, 340, 4, 14], [3700, 300, 14, 13],
    ];
    grove.forEach(([x, h, lean, w], i) => s.push(...culm(x, h, lean, w, 3180 + i * 52, 4)));
    let roots = "";
    for (const [x] of grove) {
      const r = rng(seed());
      const y = g(x) + 6;
      for (let i = 0; i < 3; i++) {
        const side = (i - 1) * (12 + r() * 8);
        roots += smooth([[x, y], [x + side * 0.6, y + 16 + r() * 6], [x + side * 1.6, y + 30 + r() * 12]]);
      }
    }
    s.push({ d: roots, x0: 3460, x1: 3640, fine: true });
    const water = (y: number) => {
      const pts: Pt[] = [];
      for (let x = 3340; x <= 3720; x += 22) pts.push([x, y + Math.sin((x - 3340) / 30) * 4]);
      return smooth(pts);
    };
    s.push({ d: water(g(3500) + 58) + water(g(3500) + 76), x0: 3600, x1: 3760, fine: true, tone: "blue" });
    s.push(...tree(4000, 330, 3700));
    s.push({ d: tuft(4180, 1) + tuft(4232, 0.8) + pebbles(3260), x0: 4060, x1: 4100, fine: true });

    s.push(arrow([3082, 470], [3158, 590], -18, 3080, "orange"));
    note("food", 3076, 462, 3080, undefined, "end");
    s.push(arrow([3776, 352], [3716, 430], 14, 3720, "orange"));
    note("timber", 3784, 346, 3720);
    s.push(arrow([4006, 336], [4004, 380], 6, 4030, "orange"));
    note("forest carbon", 4006, 326, 4030, undefined, "middle");
    s.push(arrow([3424, 838], [3462, 800], 8, 3700, "blue"));
    note("roots hold the rain", 3300, 866, 3700, "blue");
  }

  /* 3. Nothing is wasted: a selective cut, residue to the kiln, biochar back to the soil. */
  begin(3);
  s.push(...island(ISLES[3][0], ISLES[3][1], 4080, 4220));
  {
    s.push(...culm(4330, 360, 8, 14, 4220, 4));
    s.push(...culm(4382, 300, -6, 13, 4260, 3));
    for (const [x, h] of [[4440, 40], [4490, 56]] as const) {
      const [mask, out] = cylinder([x, g(x)], 8, 3, h, 4300, 4340);
      s.push(mask, out);
      s.push({ d: hl([x - 9, g(x) - h * 0.45], [x + 9, g(x) - h * 0.45 - 2]), x0: 4340, x1: 4350, fine: true });
    }
    s.push(arrow([4466, 572], [4462, 648], 8, 4380, "red"));
    note("25% at most", 4466, 562, 4380, "red", "middle");

    // The farmer carries the residue to the kiln.
    const at: Pt = [4660, g(4660)];
    s.push(
      ...person(
        at,
        {
          head: [6, 226],
          neck: [3, 200],
          hip: [-1, 118],
          legB: [[-6, 118], [-22, 66], [-38, 10]],
          legF: [[4, 118], [18, 66], [30, 10]],
          armB: [[-10, 188], [-24, 150], [-30, 116]],
          armF: [[12, 190], [32, 204], [24, 222]],
          face: 1,
        },
        "wrap",
        4500,
        {
          heldBehind: true,
          held: (T) => {
            const a = T([-112, 200]);
            const b = T([98, 226]);
            const u = unit(a, b);
            const n: Pt = [-u[1], u[0]];
            let inner = "";
            for (const o of [-6, 0, 6]) inner += hl(add(add(a, u, 8), n, o), add(add(b, u, -6), n, o), 0.8);
            let ties = "";
            for (const t of [0.25, 0.7]) {
              const p = lerp(a, b, t);
              ties += `M${f(add(p, n, 14))}Q${f(add(add(p, n, 0), u, 4))} ${f(add(p, n, -14))}`;
            }
            return [
              { d: tube([a, lerp(a, b, 0.5), b], 26, 22, "flat", "flat"), x0: 0, x1: 1, solid: true },
              { d: inner + ties, x0: 0, x1: 1, fine: true },
            ];
          },
        },
      ),
    );
    s.push(arrow([4780, 520], [4858, 600], -28, 4760, "orange"));

    // A closed-loop retort kiln.
    const kc = 4960;
    const ky = g(kc);
    const rx = 92;
    const ry = 28;
    const h = 186;
    s.push(...cylinder([kc, ky], rx, ry, h, 4780, 4900));
    const b: Pt = [kc, ky - ry];
    s.push({
      d: smooth(arc([b[0], b[1] - 62], rx, ry, Math.PI, Math.PI * 2, 12)) + smooth(arc([b[0], b[1] - 124], rx, ry, Math.PI, Math.PI * 2, 12)),
      x0: 4890,
      x1: 4920,
      fine: true,
    });
    s.push({
      d: smooth([[kc - 30, ky - 4], [kc - 32, ky - 70], [kc - 22, ky - 80], [kc + 22, ky - 80], [kc + 32, ky - 70], [kc + 30, ky - 4]], 0.5) +
        hl([kc + 18, ky - 46], [kc + 24, ky - 34]),
      x0: 4910,
      x1: 4940,
    });
    s.push({
      d: [[-24, -70], [24, -70], [-24, -14], [24, -14]].map(([dx, dy]) => ellipse([kc + dx, ky + dy], 2, 2, 6)).join(""),
      x0: 4940,
      x1: 4950,
      fine: true,
      ink: true,
    });
    const top: Pt = [b[0], b[1] - h];
    s.push(...cylinder([top[0] + 26, top[1] + 6], 14, 5, 96, 4940, 4970));
    const st: Pt = [top[0] + 26, top[1] + 6 - 5 - 96];
    s.push({
      d: smooth([st, add(st, [-10, -26]), add(st, [12, -52]), add(st, [36, -46]), add(st, [28, -26]), add(st, [8, -38]),
        add(st, [18, -74]), add(st, [50, -100]), add(st, [80, -96])]),
      x0: 4970,
      x1: 5040,
      fine: true,
    });
    s.push(arrow([5096, 462], [5048, 512], 10, 4960, "blue"));
    note("closed-loop kiln", 5100, 456, 4960, "blue");

    // Biochar: a sack and black pieces, then back to the farms.
    s.push(...sack([5190, g(5190)], 74, 92).map((x) => ({ ...x, x0: 5040 + x.x0 * 80, x1: 5040 + x.x1 * 80 })));
    const y = g(5250);
    const chunk = (cx: number, sz: number, tilt: number) =>
      poly([[cx - sz, y + 1], [cx - sz * 0.6, y - sz * 0.9 - tilt], [cx + sz * 0.3, y - sz - tilt * 0.5], [cx + sz, y - sz * 0.3], [cx + sz * 0.8, y + 1]], true);
    s.push({ d: chunk(5244, 11, 2) + chunk(5268, 8, 4) + chunk(5136, 9, 1), x0: 5120, x1: 5150, ink: true, fine: true });
    s.push(arrow([5190, 572], [5188, 616], 4, 5100, "red"));
    note("biochar", 5190, 562, 5100, "red", "middle");
    s.push({ ...arrow([5236, 640], [5446, 694], -80, 5160, "orange"), x1: 5260 });
    note("back to the soil", 5344, 572, 5200, "orange", "middle");
    let flecks = "";
    for (let i = 0; i < 9; i++) {
      const fx = 5430 + i * 18;
      flecks += ellipse([fx, g(fx) + 12 + (i % 3) * 8], 2.6, 2, 6);
    }
    s.push({ d: flecks, x0: 5260, x1: 5300, fine: true, ink: true });
    s.push(...seedling(5460, 46, 5280));
    s.push(...seedling(5520, 66, 5300));
    s.push(...seedling(5580, 40, 5320));
  }

  /* 4. Fibre becomes structure: strands, the press, boards, a home. */
  begin(4);
  s.push(...island(ISLES[4][0], ISLES[4][1], 5400, 5560));
  {
    const y = g(5740);
    const lying = tube([[5640, y - 15], [5740, y - 16], [5830, y - 18]], 28, 26, "flat", "round");
    let nodes = "";
    for (const x of [5690, 5770]) nodes += `M${f([x, y - 2])}Q${f([x + 5, y - 16])} ${f([x, y - 30])}`;
    s.push({ d: lying, x0: 5560, x1: 5640, solid: true });
    s.push({ d: nodes, x0: 5630, x1: 5650, fine: true });
    let strands = "";
    for (let i = 0; i < 7; i++) {
      const o = i * 4;
      strands += smooth([[5836, y - 4 - o], [5870, y - 6 - o * 0.9], [5910, y - 2 - o * 0.4], [5950, y + 1 - i * 0.6]]);
    }
    s.push({ d: strands, x0: 5650, x1: 5720, fine: true });
    s.push(arrow([5930, 664], [5990, 640], -14, 5700, "orange"));

    // The press.
    const o: Pt = [5990, g(5990)];
    const pw = 240;
    const pd = 80;
    const P = (x: number, yy: number, z: number): Pt => [o[0] + x + z * DX, o[1] - yy - z * DY];
    s.push(...box(o, pw, 34, pd, 5760, 5830));
    s.push(...box(add(o, [16, 0]), pw - 32, 20, pd - 14, 5830, 5850, 34));
    s.push({
      d: [40, 46, 50].map((yy, i) => smooth([P(18, yy - 4 + i, 0), P(80, yy, 0), P(140, yy - 5, 0), P(222, yy - 1, 0)])).join(""),
      x0: 5850,
      x1: 5870,
      fine: true,
    });
    for (const x of [24, 216]) {
      const base = P(x, 34, 40);
      s.push(...cylinder([base[0], base[1] + 4], 10, 4, 164, 5870, 5900));
    }
    s.push(...box(add(o, [10, 0]), pw - 20, 18, pd - 10, 5900, 5920, 116));
    s.push(...box(o, pw, 30, pd, 5920, 5960, 196));
    const axis = (yy: number) => P(120, yy, 40);
    s.push({ d: tube([axis(134), axis(196)], 14, 14, "flat", "flat") + tube([axis(226), axis(258)], 14, 14, "flat", "flat"), x0: 5960, x1: 5980, solid: true });
    const wc = axis(262);
    s.push({
      d: ellipse(wc, 66, 18, 16) + ellipse(wc, 54, 13, 16) + hl([wc[0] - 56, wc[1]], [wc[0] + 56, wc[1]], 0.5) + hl([wc[0] - 18, wc[1] - 12], [wc[0] + 18, wc[1] + 12], 0.5),
      x0: 5980,
      x1: 6040,
    });
    s.push(arrow([6176, 404], [6150, 436], -8, 6040, "blue"));
    note("⅓ less resin", 6176, 396, 6040, "blue");

    // The operator turns the wheel.
    const opX = wc[0] + 66 + 66;
    s.push(
      ...person(
        [opX, g(opX)],
        {
          ...STAND,
          armB: [[-6, 190], [24, 228], [54, g(opX) - wc[1] - 4]],
          armF: [[12, 190], [40, 232], [66, g(opX) - wc[1]]],
          face: 0.7,
        },
        "cap",
        6060,
        { flip: true },
      ),
    );
    s.push(arrow([6330, 560], [6462, 628], -36, 6260, "orange"));

    // Finished boards.
    const bo: Pt = [6470, g(6470)];
    [0, 10, -4, 8].forEach((dx, i) => {
      s.push(...box(add(bo, [dx, 0]), 210, 15, 64, 6300 + i * 36, 6336 + i * 36, i * 15));
      const p0: Pt = [bo[0] + dx + 12, bo[1] - i * 15 - 7];
      s.push({ d: smooth(wob([p0, add(p0, [60, -2]), add(p0, [120, 1]), add(p0, [186, -1])], 2)), x0: 6340 + i * 36, x1: 6370 + i * 36, fine: true });
    });
    s.push(arrow([6576, 572], [6568, 626], 6, 6420, "red"));
    note("outperforms hardwood", 6576, 562, 6420, "red", "middle");
    s.push(arrow([6720, 650], [6800, 616], -12, 6560, "orange"));

    // A home built from them.
    const ho: Pt = [6820, g(6820)];
    const hw = 230;
    const wall = 170;
    const hd = 200;
    const Q = (x: number, yy: number, z: number): Pt => [ho[0] + x + z * DX, ho[1] - yy - z * DY];
    const sil = [Q(0, 0, 0), Q(hw, 0, 0), Q(hw, 0, hd), Q(hw + 16, 158, hd), Q(hw / 2, 284, hd), Q(hw / 2, 284, 0), Q(-16, 158, 0), Q(0, 158, 0)];
    const walls = [
      [Q(0, 0, 0), Q(hw, 0, 0)], [Q(hw, 0, 0), Q(hw, wall, 0)], [Q(0, 0, 0), Q(0, wall, 0)],
      [Q(hw, 0, 0), Q(hw, 0, hd)], [Q(hw, 0, hd), Q(hw, wall - 12, hd)],
    ] as [Pt, Pt][];
    const roof = [
      [Q(-16, 158, 0), Q(hw / 2, 284, 0)], [Q(hw / 2, 284, 0), Q(hw + 16, 158, 0)],
      [Q(hw / 2, 284, 0), Q(hw / 2, 284, hd)], [Q(hw / 2, 284, hd), Q(hw + 16, 158, hd)], [Q(hw + 16, 158, 0), Q(hw + 16, 158, hd)],
    ] as [Pt, Pt][];
    s.push({ d: poly(sil, true), x0: 6700, x1: 6701, mask: true });
    s.push({ d: walls.map(([a, b]) => hl(a, b, 0.8)).join(""), x0: 6600, x1: 6680 });
    s.push({ d: roof.map(([a, b]) => hl(a, b, 0.8)).join(""), x0: 6680, x1: 6760 });
    let clad = "";
    for (let x = 16; x < hw; x += 16) {
      if (x > 92 && x < 140) continue;
      const roofY = 160 + (124 * (hw / 2 - Math.abs(x - hw / 2))) / (hw / 2) - 6;
      clad += hl(Q(x, 2, 0), Q(x, Math.min(roofY, 270), 0), 0.6);
    }
    s.push({ d: clad, x0: 6760, x1: 6860, fine: true });
    s.push({
      d: poly([Q(94, 0, 0), Q(94, 112, 0), Q(138, 112, 0), Q(138, 0, 0)]) + ellipse(Q(130, 56, 0), 2.4, 2.4, 6) +
        poly([Q(hw, 72, 60), Q(hw, 130, 60), Q(hw, 130, 130), Q(hw, 72, 130)], true) + hl(Q(hw, 101, 60), Q(hw, 101, 130), 0.4),
      x0: 6740,
      x1: 6790,
    });
    s.push({ d: tuft(7150, 1) + tuft(6790, 0.8) + pebbles(7110), x0: 6850, x1: 6880, fine: true });
    s.push(arrow([6990, 404], [6990, 452], 8, 6840, "blue"));
    note("low-carbon homes", 6970, 394, 6840, "blue");
  }

  /* 5. Held by many hands: five people from along the chain. */
  begin(5);
  s.push(...island(ISLES[5][0], ISLES[5][1], 6880, 7020));
  {
    s.push(...culm(7240, 290, -10, 13, 7020, 4));
    const armsDown = { armB: [[-24, 188], [-30, 150], [-28, 112]] as Pt[], armF: [[24, 188], [30, 150], [28, 112]] as Pt[] };
    const armsFront = { armB: [[-24, 188], [-28, 150], [-8, 128]] as Pt[], armF: [[24, 188], [28, 150], [8, 128]] as Pt[] };
    s.push(...person([7330, g(7330)], { ...FRONT, ...armsFront }, "wrap", 7080, {
      held: (T) => {
        const p = T([0, 112]);
        return [
          { d: pot(p[0], p[1] + 14, 22), x0: 0, x1: 1, solid: true },
          { d: smooth([add(p, [0, -10]), add(p, [2, -30]), add(p, [1, -44])]) + leaf(add(p, [1, -34]), 34, 20, 0.3) + leaf(add(p, [1, -40]), 146, 18, 0.3), x0: 0, x1: 1, fine: true },
        ];
      },
    }));
    s.push(...person([7428, g(7428)], { ...FRONT, ...armsDown }, "hair", 7150, { s: 0.84 }));
    s.push(...person([7524, g(7524)], { ...FRONT, ...armsFront }, "wrap", 7220, {
      held: (T) => basket(T([0, 96]), 30, 30),
    }));
    s.push(...person([7624, g(7624)], { ...FRONT, armB: armsDown.armB, armF: [[24, 188], [34, 150], [38, 118]] }, "cap", 7290, {
      held: (T) => box(T([34, 0]), 12, 214, 8, 0, 1),
    }));
    s.push(...person([7726, g(7726)], { ...FRONT, ...armsDown }, "hair", 7360));
    s.push(...culm(7860, 320, 12, 14, 7420, 4));

    s.push(arrow([7372, 404], [7350, 456], -8, 7300, "red"));
    note("70 cooperatives", 7380, 396, 7300, "red", "middle");
    s.push(arrow([7688, 404], [7700, 456], 8, 7480, "blue"));
    note("half are women", 7692, 396, 7480, "blue", "middle");
  }

  /* The line ends by drawing the African Bamboo mark. */
  begin(6);
  {
    const ox = 8010;
    const oy = g(8100) - 380;
    const k = 2.3;
    const L = (lx: number, ly: number): Pt => [ox + (lx - 55) * k, oy + (ly - 45) * k];
    const sq = smooth([L(66, 45), L(145, 45), L(152, 47), L(156, 54), L(156, 160), L(152, 166), L(145, 168), L(102, 168)], 0.3) +
      smooth([L(82, 168), L(66, 168), L(59, 166), L(55, 160), L(55, 56)], 0.3);
    s.push({ d: sq, x0: 7700, x1: 7840 });
    s.push({ d: hl(L(61, 47), L(83, 168), 0.6) + hl(L(72, 45), L(97, 168), 0.6), x0: 7830, x1: 7890 });
    s.push({ d: hl(L(64, 74), L(77, 71), 0.3) + hl(L(80, 145), L(93, 142), 0.3), x0: 7880, x1: 7910, fine: true });
    s.push({ d: smooth([L(98, 132), L(103, 106), L(114, 86), L(128, 73), L(130, 92), L(122, 112), L(108, 126), L(98, 132)], 0.9), x0: 7900, x1: 7960 });
  }

  return s;
}

/* ---------- the sheet ---------- */

/** Where each chapter's island sits along the original ground (world x). */
const ISLES: [number, number][] = [
  [380, 1720],
  [1880, 2560],
  [2720, 4260],
  [4280, 5640],
  [5600, 7200],
  [7180, 7930],
];

/**
 * Each chapter is drawn along the ground, then moved onto one sketchbook
 * sheet: three rows, read like a page, with the orange flow line between.
 */
export const OFF: Pt[] = [
  [-380, 0],
  [1480 - 1880, 50],
  [2290 - 2720, -10],
  [140 - 4280, 800],
  [1640 - 5600, 830],
  [900 - 7180, 1620],
  [900 - 7180 + 40, 1620],
];

const built = build();

export type SheetStroke = Stroke & { ch: number; pen: Ink | null };

const size = (st: Stroke) => (st.tone ? 2.3 : st.fine ? 2.1 : 3.4);

export const strokes: SheetStroke[] = built.map((st, i) => {
  let ch = 0;
  for (const [at, c] of chapterMarks) if (i >= at) ch = c;
  return { ...st, ch, pen: st.mask || st.ink ? null : makeInk(st.d, size(st), i + 1) };
});

export const notes = labels;

export type Rect = { x0: number; y0: number; x1: number; y1: number };

const sheetPt = (ch: number, [x, y]: Pt): Pt => [x + OFF[ch][0], y + OFF[ch][1]];

/** Each chapter's extent on the sheet, from its own lines and notes. */
export const bounds: Rect[] = OFF.map(() => ({ x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }));
for (const st of strokes) {
  if (!st.pen) continue;
  const b = bounds[st.ch];
  for (const sb of st.pen.subs) {
    for (let k = 0; k < sb.pts.length; k += 4) {
      const [x, y] = sheetPt(st.ch, [sb.pts[k][0], sb.pts[k][1]]);
      if (x < b.x0) b.x0 = x;
      if (x > b.x1) b.x1 = x;
      if (y < b.y0) b.y0 = y;
      if (y > b.y1) b.y1 = y;
    }
  }
}
for (const n of notes) {
  const b = bounds[n.ch];
  const w = n.text.length * 13;
  const x = n.x + OFF[n.ch][0] - (n.anchor === "end" ? w : n.anchor === "middle" ? w / 2 : 0);
  const y = n.y + OFF[n.ch][1];
  b.x0 = Math.min(b.x0, x);
  b.x1 = Math.max(b.x1, x + w);
  b.y0 = Math.min(b.y0, y - 26);
  b.y1 = Math.max(b.y1, y + 8);
}

/** The whole sheet. */
export const sheet: Rect = bounds.reduce(
  (a, b) => ({ x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1) }),
  { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity },
);

/** Camera stops: one per chapter, and the last pulls back to the whole sheet. */
export const stops: Rect[] = [...bounds.slice(0, 6), sheet];

/** The pen's range within each chapter, in the chapter's own world x. */
export const spans: [number, number][] = OFF.map((_, c) => {
  let a = Infinity;
  let b = -Infinity;
  for (const st of strokes) {
    if (st.ch !== c) continue;
    a = Math.min(a, st.x0);
    b = Math.max(b, st.x1);
  }
  for (const n of notes) if (n.ch === c) b = Math.max(b, n.x0 + 1);
  return [a, b];
});

/** The orange flow from each island to the next, drawn while the camera travels. */
function flows(): { d: string; ink: Ink }[] {
  const end = (c: number) => sheetPt(c, [ISLES[c][1], g(ISLES[c][1])]);
  const start = (c: number) => sheetPt(c, [ISLES[c][0], g(ISLES[c][0])]);
  const mid = (a: Pt, b: Pt, lift: number): Pt => [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - lift];
  const down = (c: number): Pt[] => {
    // Down the page: out past the island, back across the gap between rows.
    const a = end(c);
    const b = start(c + 1);
    const lane = (bounds[c].y1 + bounds[c + 1].y0) / 2;
    return [a, [a[0] + 90, a[1] + 120], [a[0] - 40, lane], [(a[0] + b[0]) / 2, lane + 24], [b[0] + 60, lane + 10], [b[0] - 80, (lane + b[1]) / 2], b];
  };
  const routes: Pt[][] = [
    [end(0), mid(end(0), start(1), 90), start(1)],
    [end(1), mid(end(1), start(2), 110), start(2)],
    down(2),
    [end(3), mid(end(3), start(4), 100), start(4)],
    down(4),
    [end(5), [end(5)[0] + 60, end(5)[1] - 90], [bounds[6].x0 - 10, bounds[6].y1 - 30]],
  ];
  return routes.map((r, i) => {
    const d = smooth(wob(r, 6), 1);
    return { d, ink: makeInk(d, 2.6, 900 + i) };
  });
}

export const connectors = flows();
