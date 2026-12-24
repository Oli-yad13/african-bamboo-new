"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * The hero bamboo clump, drawn in ink on load and then left swaying.
 *
 * Data: public/sketches/bamboo-hero-anim.json, from
 *   node scripts/bamboo-sketch.mjs --seed 17 --w 900 --h 1100 --culms 6 --noground \
 *     --anim public/sketches/bamboo-hero-anim.json
 *
 * Layout: each culm is a full-size wrapper (rotates about its base) holding a
 * small SVG for its body and one small SVG per leaf fan (rotates about its
 * twig). After the draw-in nothing repaints: the idle sway is CSS `rotate` on
 * those layers via the Web Animations API, so it runs on the compositor.
 *
 * The root has no size of its own beyond aspect-ratio 900:1100; position and
 * size it with className (e.g. "absolute right-0 bottom-0 h-[122%] w-auto").
 */

const SRC = "/sketches/bamboo-hero-anim.json";

type Box = [number, number, number, number];
type Leaf = [colour: 0 | 1 | 2, angle: number, fill: string, ink: string];
type Fan = { x: number; y: number; s: number; br: number; u: number; box: Box; l: Leaf[] };
type Ring = { t: number; x: number; y: number; a: number; d: string };
type Branch = { t: number; m: string; d: string };
type Culm = {
  x: number;
  y: number;
  d0: number;
  box: Box;
  sil: string;
  ink: string;
  axis: string;
  rings: Ring[];
  br: Branch[];
  fans: Fan[];
};
type Data = { w: number; h: number; ink: string; paper: string; tint: string; culms: Culm[] };

const cache = new Map<string, Promise<Data>>();
const load = (src: string) => {
  let p = cache.get(src);
  if (!p) {
    p = fetch(src).then((r) => {
      if (!r.ok) throw new Error(`${src}: ${r.status}`);
      return r.json() as Promise<Data>;
    }).catch((e) => {
      cache.delete(src);
      throw e;
    });
    cache.set(src, p);
  }
  return p;
};

/* ---------- timing (seconds) ---------- */
const START = 0.15; // first pen down
const CULM_STAGGER = 0.11; // back culms first
const AXIS_DUR = [0.72, 0.92]; // shortest → tallest culm
const AXIS_EASE = "sine.inOut";
const RING_DUR = 0.16;
const BRANCH_DUR = 0.34;
const BRANCH_EASE = "power2.out";
const FAN_DUR = 0.56;
const LEAF_DUR = 0.5;
const LEAF_STAGGER = 0.024;

/* ---------- idle wind ---------- */
const OUT_SINE = "cubic-bezier(0.61, 1, 0.88, 1)";
const IN_SINE = "cubic-bezier(0.12, 0, 0.39, 0)";
/** One full sine period of `rotate`, starting and ending at rest. */
const sway = (amp: number): Keyframe[] => [
  { rotate: "0deg", easing: OUT_SINE },
  { rotate: `${amp}deg`, easing: IN_SINE, offset: 0.25 },
  { rotate: "0deg", easing: OUT_SINE, offset: 0.5 },
  { rotate: `${-amp}deg`, easing: IN_SINE, offset: 0.75 },
  { rotate: "0deg" },
];

/** Small deterministic noise so every visit sways the same way. */
const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const ringTransform = (r: Ring, s: number) =>
  `translate(${r.x} ${r.y}) rotate(${r.a}) scale(${s} 1) rotate(${-r.a}) translate(${-r.x} ${-r.y})`;

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

/** Time (0..1) at which an eased tween reaches progress p. */
function easeInverse(ease: string, p: number) {
  const fn = gsap.parseEase(ease);
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (fn(mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/**
 * `scrub`: a selector for the section that drives the drawing. On wide
 * screens the first culms rise on load (to `intro` of the drawing) and the
 * rest of the stand grows as that section scrolls past; scrolling back
 * reverses it. Without it, or on small screens, the drawing plays once.
 */
export function HeroBamboo({
  className,
  scrub,
  intro = 0.2,
  src = SRC,
  aspect = "900 / 1100",
}: {
  className?: string;
  scrub?: string;
  intro?: number;
  /** Animation data from `bamboo-sketch.mjs --anim`. */
  src?: string;
  /** Its width / height, so the box is sized before the data arrives. */
  aspect?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [data, setData] = useState<Data | null>(null);
  const [still, setStill] = useState(false);

  // Load only once the clump is actually laid out and near the viewport
  // (the hero column is display:none on small screens).
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let live = true;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        load(src)
          .then((d) => {
            if (!live) return;
            setStill(prefersReducedMotion());
            setData(d);
          })
          .catch(() => {});
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      live = false;
      io.disconnect();
    };
  }, [src]);

  // Draw-in, then idle sway.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !data || still) return;
    const trigger = scrub && window.matchMedia("(min-width: 1024px)").matches ? document.querySelector(scrub) : null;

    const q = <T extends Element>(sel: string) => Array.from(root.querySelectorAll<T>(sel));
    const idle: Animation[] = [];
    let visible = true;
    let done = false;
    let tl: gsap.core.Timeline | null = null;

    const finish = () => {
      if (trigger) return; // scrolled drawings can run backwards, so the masks stay
      done = true;
      // The reveal masks have done their job; drop them so nothing is re-masked.
      q<SVGGElement>("[data-masked]").forEach((g) => g.removeAttribute("mask"));
      startIdle();
    };

    const ctx = gsap.context(() => {
      tl = gsap.timeline({ paused: true, onComplete: finish });
      const axisInv = (p: number) => easeInverse(AXIS_EASE, p);
      const branchInv = (p: number) => easeInverse(BRANCH_EASE, p);
      const tallest = Math.max(...data.culms.map((c) => c.y - c.box[1]));

      data.culms.forEach((c, i) => {
        const culmEl = root.querySelector<HTMLElement>(`[data-culm="${i}"]`);
        if (!culmEl) return;
        const t0 = START + i * CULM_STAGGER + hash(i) * 0.05;
        const k = (c.y - c.box[1]) / tallest;
        const dur = AXIS_DUR[0] + (AXIS_DUR[1] - AXIS_DUR[0]) * k;
        const at = (p: number) => t0 + axisInv(p) * dur;

        tl!.to(culmEl.querySelector("[data-axis]"), { strokeDashoffset: 0, duration: dur, ease: AXIS_EASE }, t0);

        // Node rings: a quick flick of the pen across the culm as it passes.
        culmEl.querySelectorAll<SVGGElement>("[data-ring]").forEach((g, j) => {
          const r = c.rings[j];
          const o = { s: 0 };
          tl!.to(
            o,
            {
              s: 1,
              duration: RING_DUR,
              ease: "power2.out",
              onUpdate: () => g.setAttribute("transform", ringTransform(r, o.s)),
            },
            at(r.t) - 0.03,
          );
        });

        // Branches push out from their nodes.
        const branchStart = c.br.map((b) => at(b.t));
        culmEl.querySelectorAll<SVGPathElement>("[data-branch]").forEach((p, j) => {
          tl!.to(p, { strokeDashoffset: 0, duration: BRANCH_DUR, ease: BRANCH_EASE }, branchStart[j]);
        });

        // Leaf fans open from their twigs, each leaf splaying out of the bunch.
        culmEl.querySelectorAll<HTMLElement>("[data-fan]").forEach((fanEl, j) => {
          const f = c.fans[j];
          const t =
            f.br >= 0 ? branchStart[f.br] + branchInv(Math.min(1, f.u)) * BRANCH_DUR - 0.04 : at(Math.min(1, f.u)) - 0.06;
          tl!.fromTo(
            fanEl,
            { opacity: 0, scale: 0.3, rotation: -f.s * 16 },
            { opacity: 1, scale: 1, rotation: 0, duration: FAN_DUR, ease: "power3.out" },
            t,
          );
          const mean = f.l.reduce((a, l) => a + l[1], 0) / f.l.length;
          fanEl.querySelectorAll<SVGGElement>("[data-leaf]").forEach((leafEl, n) => {
            const a = f.l[n][1];
            tl!.fromTo(
              leafEl,
              { rotation: (mean - a) * 0.65, scale: 0.55, svgOrigin: `${f.x} ${f.y}` },
              { rotation: 0, scale: 1, svgOrigin: `${f.x} ${f.y}`, duration: LEAF_DUR, ease: "power3.out" },
              t + 0.04 + n * LEAF_STAGGER,
            );
          });
        });
      });
    }, root);

    let st: ScrollTrigger | null = null;
    if (trigger && tl) {
      const line = tl as gsap.core.Timeline;
      done = true; // the timeline follows the scroll, never plays by itself
      const target = (p: number) => intro + (1 - intro) * p;
      st = ScrollTrigger.create({
        trigger,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) =>
          gsap.to(line, { progress: target(self.progress), duration: 0.7, ease: "power2.out", overwrite: true }),
      });
      gsap.to(line, { progress: target(st.progress), duration: 1.6, ease: "power2.out", delay: 0.15 });
      startIdle(); // the stand sways while it grows
    }

    function startIdle() {
      data!.culms.forEach((c, i) => {
        const culmEl = root!.querySelector<HTMLElement>(`[data-culm="${i}"]`);
        if (!culmEl) return;
        // A gust crossing left to right: phases offset by position.
        const lag = (c.x / data!.w) * 1400;
        const amp = 0.55 + hash(i + 10) * 0.55; // ≤ 1.1°
        const period = 5200 + hash(i + 20) * 3600; // 5.2–8.8 s
        // (Separate elements, not composite:"add": only plain animations on
        // HTML boxes stay on the compositor in Chrome.)
        const wobbleEl = culmEl.querySelector<HTMLElement>("[data-wobble]");
        idle.push(culmEl.animate(sway(amp), { duration: period, delay: lag, iterations: Infinity }));
        // A faster, smaller wobble on top keeps it from reading as a metronome.
        if (wobbleEl)
          idle.push(wobbleEl.animate(sway(amp * 0.22), { duration: period * 0.37, delay: lag + 300, iterations: Infinity }));
        culmEl.querySelectorAll<HTMLElement>("[data-fan]").forEach((fanEl, j) => {
          const h = hash(i * 97 + j);
          idle.push(
            fanEl.animate(sway((1.4 + h * 1.6) * (c.fans[j].s || 1)), {
              duration: 2600 + hash(i * 31 + j * 7) * 1800,
              delay: lag + 200 + h * 900,
              iterations: Infinity,
            }),
          );
        });
      });
      sync();
    }

    function sync() {
      const on = visible && !document.hidden;
      if (!done) {
        if (on) tl?.play();
        else tl?.pause();
      }
      for (const a of idle) {
        if (on) a.play();
        else a.pause();
      }
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      sync();
    });
    io.observe(root);
    const onVis = () => sync();
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      idle.forEach((a) => a.cancel());
      st?.kill();
      ctx.revert();
    };
  }, [data, still, scrub, intro]);

  const drawing = useMemo(() => {
    if (!data) return null;
    const { w: W, h: H, ink, paper, tint } = data;
    const fills = [paper, tint, ink];
    const hidden = !still;
    const dash = hidden ? { strokeDasharray: "1 2", strokeDashoffset: 1 } : undefined;

    return data.culms.map((c, i) => {
      const [bx, by, bw, bh] = c.box;
      const maskBody = `${uid}-b${i}`;
      const maskBranch = `${uid}-r${i}`;
      return (
        <div
          key={i}
          data-culm={i}
          className="absolute inset-0"
          style={{ transformOrigin: `${pct(c.x, W)} ${pct(c.y, H)}`, willChange: hidden ? "transform" : undefined }}
        >
          <div
            data-wobble
            className="absolute inset-0"
            style={{ transformOrigin: `${pct(c.x, W)} ${pct(c.y, H)}`, willChange: hidden ? "transform" : undefined }}
          >
            <svg
              viewBox={`${bx} ${by} ${bw} ${bh}`}
              className="absolute overflow-visible"
              style={{ left: pct(bx, W), top: pct(by, H), width: pct(bw, W), height: pct(bh, H) }}
              preserveAspectRatio="none"
            >
              {hidden && (
                <defs>
                  <mask id={maskBody} maskUnits="userSpaceOnUse" x={bx - 50} y={by - 50} width={bw + 100} height={bh + 100}>
                    <path
                      data-axis
                      d={c.axis}
                      pathLength={1}
                      fill="none"
                      stroke="#fff"
                      strokeWidth={c.d0 * 2.6}
                      style={dash}
                    />
                  </mask>
                  <mask id={maskBranch} maskUnits="userSpaceOnUse" x={bx - 50} y={by - 50} width={bw + 100} height={bh + 100}>
                    {c.br.map((b, j) => (
                      <path
                        key={j}
                        data-branch
                        d={b.m}
                        pathLength={1}
                        fill="none"
                        stroke="#fff"
                        strokeWidth={14}
                        strokeLinejoin="round"
                        style={dash}
                      />
                    ))}
                  </mask>
                </defs>
              )}
              <g data-masked mask={hidden ? `url(#${maskBody})` : undefined}>
                <path d={c.sil} fill={paper} />
                <path d={c.ink} fill={ink} />
              </g>
              <g data-masked mask={hidden ? `url(#${maskBranch})` : undefined}>
                {c.br.map((b, j) => (
                  <path key={j} d={b.d} fill={ink} />
                ))}
              </g>
              {c.rings.map((r, j) => (
                <g key={j} data-ring transform={hidden ? ringTransform(r, 0) : undefined}>
                  <path d={r.d} fill={ink} />
                </g>
              ))}
            </svg>
            {c.fans.map((f, j) => {
              const [fx, fy, fw, fh] = f.box;
              return (
                <div
                  key={j}
                  data-fan
                  className="absolute"
                  style={{
                    left: pct(fx, W),
                    top: pct(fy, H),
                    width: pct(fw, W),
                    height: pct(fh, H),
                    transformOrigin: `${pct(f.x - fx, fw)} ${pct(f.y - fy, fh)}`,
                    opacity: hidden ? 0 : undefined,
                    willChange: hidden ? "transform" : undefined,
                  }}
                >
                  <svg
                    viewBox={`${fx} ${fy} ${fw} ${fh}`}
                    className="absolute inset-0 h-full w-full overflow-visible"
                    preserveAspectRatio="none"
                  >
                    {f.l.map(([k, , fill, inkD], n) => (
                      <g key={n} data-leaf>
                        <path d={fill} fill={fills[k]} opacity={k === 2 ? 0.9 : undefined} />
                        {inkD && <path d={inkD} fill={ink} />}
                      </g>
                    ))}
                  </svg>
                </div>
              );
            })}
          </div>
        </div>
      );
    });
  }, [data, still, uid]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className ?? "relative w-full"}`}
      // Clip only the foot, so culm bases end exactly on the bottom edge while
      // swaying crowns and leaves may run past the other sides.
      style={{ aspectRatio: aspect, clipPath: "inset(-60% -60% 0 -60%)" }}
    >
      {drawing}
    </div>
  );
}
