/**
 * The ink: turns the scene's centre lines into pen strokes with thick and
 * thin parts and tapered ends (perfect-freehand), and can rebuild a stroke
 * part of the way along, so the pen visibly draws it.
 */
import { getStroke, type StrokeOptions } from "perfect-freehand";

/** A point with pen pressure. */
type P3 = [number, number, number];

type Sub = {
  pts: P3[];
  /** Running length at each point. */
  run: number[];
  len: number;
  closed: boolean;
};

export type Ink = {
  subs: Sub[];
  len: number;
  size: number;
};

const STEP = 4.5;

/** Parses the absolute M/L/C/Q/Z paths the scene writes into sampled points. */
function sample(d: string): { pts: [number, number][]; closed: boolean }[] {
  const tok = d.match(/[MLCQZ]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const out: { pts: [number, number][]; closed: boolean }[] = [];
  let cur: [number, number][] = [];
  let x = 0;
  let y = 0;
  let sx = 0;
  let sy = 0;
  let i = 0;
  const num = () => Number(tok[i++]);
  const push = (px: number, py: number) => cur.push([px, py]);
  const line = (ax: number, ay: number, bx: number, by: number) => {
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / STEP));
    for (let k = 1; k <= n; k++) push(ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n);
  };
  let cmd = "";
  while (i < tok.length) {
    if (/[MLCQZ]/.test(tok[i])) cmd = tok[i++];
    if (cmd === "M") {
      if (cur.length > 1) out.push({ pts: cur, closed: false });
      x = sx = num();
      y = sy = num();
      cur = [[x, y]];
      cmd = "L";
    } else if (cmd === "L") {
      const nx = num();
      const ny = num();
      line(x, y, nx, ny);
      x = nx;
      y = ny;
    } else if (cmd === "C" || cmd === "Q") {
      const c = cmd === "C" ? [num(), num(), num(), num()] : [num(), num()];
      const ex = num();
      const ey = num();
      const approx = Math.hypot(ex - x, ey - y) + (cmd === "C" ? Math.hypot(c[0] - x, c[1] - y) * 0.4 : 0) + 2;
      const n = Math.max(2, Math.ceil(approx / STEP));
      for (let k = 1; k <= n; k++) {
        const t = k / n;
        const u = 1 - t;
        if (cmd === "C") {
          push(
            u * u * u * x + 3 * u * u * t * c[0] + 3 * u * t * t * c[2] + t * t * t * ex,
            u * u * u * y + 3 * u * u * t * c[1] + 3 * u * t * t * c[3] + t * t * t * ey,
          );
        } else {
          push(u * u * x + 2 * u * t * c[0] + t * t * ex, u * u * y + 2 * u * t * c[1] + t * t * ey);
        }
      }
      x = ex;
      y = ey;
    } else if (cmd === "Z") {
      line(x, y, sx, sy);
      x = sx;
      y = sy;
      if (cur.length > 1) out.push({ pts: cur, closed: true });
      cur = [];
      cmd = "";
    } else {
      i++;
    }
  }
  if (cur.length > 1) out.push({ pts: cur, closed: false });
  return out;
}

/** Builds the ink for one stroke; `seed` varies the pressure, so no two lines match. */
export function makeInk(d: string, size: number, seed: number): Ink {
  const subs: Sub[] = [];
  let total = 0;
  sample(d).forEach(({ pts, closed }, j) => {
    const run: number[] = [0];
    for (let k = 1; k < pts.length; k++) {
      run.push(run[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
    }
    const ph = seed * 0.73 + j * 1.9;
    const p3 = pts.map(([px, py], k): P3 => {
      const s = run[k];
      return [px, py, 0.52 + 0.2 * Math.sin(s / 47 + ph) + 0.08 * Math.sin(s / 13 + ph * 2.1)];
    });
    const len = run[run.length - 1];
    subs.push({ pts: p3, run, len, closed });
    total += len;
  });
  return { subs, len: total, size };
}

function options(size: number, len: number, closed: boolean, last: boolean): StrokeOptions {
  const taper = Math.min(len * 0.3, size * (closed ? 3 : 6));
  return {
    size,
    thinning: 0.62,
    smoothing: 0.55,
    streamline: 0.22,
    simulatePressure: false,
    start: { taper, cap: true },
    end: { taper: last ? taper * 1.3 : 0, cap: true },
    last,
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function toPath(outline: number[][]): string {
  if (outline.length < 3) return "";
  let d = `M${r1(outline[0][0])} ${r1(outline[0][1])}Q`;
  for (let i = 0; i < outline.length; i++) {
    const [x0, y0] = outline[i];
    const [x1, y1] = outline[(i + 1) % outline.length];
    d += `${r1(x0)} ${r1(y0)} ${r1((x0 + x1) / 2)} ${r1((y0 + y1) / 2)} `;
  }
  return d + "Z";
}

const subCache = new WeakMap<Sub, string>();

function subFull(s: Sub, size: number): string {
  let d = subCache.get(s);
  if (d === undefined) {
    d = toPath(getStroke(s.pts, options(size, s.len, s.closed, true)));
    subCache.set(s, d);
  }
  return d;
}

/** The finished stroke. */
export function inkFull(ink: Ink): string {
  return ink.subs.map((s) => subFull(s, ink.size)).join("");
}

/** The stroke drawn to a share q of its length: whole lines first, then the one in progress. */
export function inkPartial(ink: Ink, q: number): string {
  if (q <= 0) return "";
  if (q >= 1) return inkFull(ink);
  let left = ink.len * q;
  let d = "";
  for (const s of ink.subs) {
    if (left <= 0) break;
    if (left >= s.len) {
      d += subFull(s, ink.size);
      left -= s.len;
      continue;
    }
    let k = 1;
    while (k < s.run.length && s.run[k] < left) k++;
    const part = s.pts.slice(0, Math.max(2, k + 1));
    d += toPath(getStroke(part, options(ink.size, s.len, s.closed, false)));
    break;
  }
  return d;
}
