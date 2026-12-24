"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/* Every layer is a flat colour seen through an alpha mask, so the shade takes
   the page's ink and the masks stay tiny. Motion is transform/opacity only and
   runs only while the section is on screen (data-play), never under reduced
   motion. Styles ship with the component: React hoists and de-duplicates this
   sheet by its href. (The project's Turbopack CSS rule makes *.module.css
   global, so a CSS module would not scope these names.) */
const CSS = `
.ab-atmos-frame{position:relative;display:block;height:100%;aspect-ratio:10/11}
.ab-atmos-layer{position:absolute;inset:0;background:var(--atmos-tone,var(--ink));
  -webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}
.ab-atmos-far{animation:ab-atmos-drift 37s ease-in-out infinite alternate both paused}
.ab-atmos-near{animation:ab-atmos-sway 23s ease-in-out infinite alternate both paused}
.ab-atmos-breathe{animation:ab-atmos-breathe 41s ease-in-out infinite alternate both paused}
[data-play="true"] .ab-atmos-far,[data-play="true"] .ab-atmos-near,[data-play="true"] .ab-atmos-breathe{animation-play-state:running}
@keyframes ab-atmos-drift{from{transform:translate3d(0,0,0) rotate(0deg)}to{transform:translate3d(-1.1%,.7%,0) rotate(-.5deg)}}
@keyframes ab-atmos-sway{from{transform:translate3d(0,0,0) rotate(0deg)}to{transform:translate3d(1.5%,-.5%,0) rotate(1.1deg)}}
@keyframes ab-atmos-breathe{from{opacity:1}to{opacity:.8}}
@media (prefers-reduced-motion:reduce){.ab-atmos-far,.ab-atmos-near,.ab-atmos-breathe{animation:none}}
`;
const s = {
  frame: "ab-atmos-frame",
  layer: "ab-atmos-layer",
  far: "ab-atmos-far",
  near: "ab-atmos-near",
  breathe: "ab-atmos-breathe",
};

/**
 * The atmosphere behind a section. Decorative only.
 *
 * - `canopy` (default): komorebi, sun through a bamboo crown falling on the
 *   page. A pool of soft shade full of elliptical sun images, a few low sprays
 *   in it, drifting very slowly while the section is on screen.
 * - `contour`: a surveyor's sheet of the highlands, tablelands and a gorge in
 *   fine ink contour lines, fading out at the edges. Static.
 *
 * Each variant has several drawings; which one a section gets comes from
 * `seed`, or from `className` when no seed is given, so neighbouring sections
 * differ without anyone choosing.
 *
 * The parent needs `relative isolate overflow-clip`, so the layer sits above
 * its background and below its content. `className` places and sizes it
 * (give a height; the width follows at 10:11).
 */

type Variant = "canopy" | "contour";

const DRAWINGS: Record<Variant, string[]> = {
  canopy: ["a", "b", "c"],
  contour: ["a", "b"],
};

/* How dense each variant is per unit of `strength`: contour lines are thin, so
   they take more opacity to read at the same quietness as a pool of shade. */
const GAIN: Record<Variant, number> = { canopy: 2.4, contour: 3 };
/* The darkest shade muted text may sit on and still read at 4.5:1. */
const MAX = 0.2;

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  // avalanche, so near-identical class strings land on different drawings
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

const mask = (file: string): CSSProperties => ({
  WebkitMaskImage: `url(/sketches/${file}.webp)`,
  maskImage: `url(/sketches/${file}.webp)`,
});

export function LeafShadow({
  className = "",
  flip = false,
  tilt = -8,
  strength = 0.07,
  variant = "canopy",
  seed,
  tone,
  still = false,
}: {
  className?: string;
  /** Mirror the drawing left to right. */
  flip?: boolean;
  /** Rotate the drawing, in degrees. */
  tilt?: number;
  /** How present the layer is; scaled per variant and capped at MAX. */
  strength?: number;
  variant?: Variant;
  /** Pick a drawing (any integer). Defaults to a hash of `className`. */
  seed?: number;
  /** CSS colour of the shade. Defaults to the page ink. */
  tone?: string;
  /** No motion, even when the reader allows it. */
  still?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const moves = variant === "canopy" && !still;

  useEffect(() => {
    const el = ref.current;
    if (!el || !moves || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => el.setAttribute("data-play", entry.isIntersecting ? "true" : "false"),
      { rootMargin: "120px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [moves]);

  const n = seed ?? hash(`${variant}:${className}`);
  const list = DRAWINGS[variant];
  const tag = list[Math.abs(n) % list.length];
  // start each patch at a different point in its cycle, so no two move in step
  const phase = -((Math.abs(n) >>> 3) % 37);

  const frame: CSSProperties = {
    transform: `${flip ? "scaleX(-1) " : ""}rotate(${tilt}deg)`,
    transformOrigin: "50% 60%",
    ...(tone ? ({ "--atmos-tone": tone } as CSSProperties) : null),
  };
  const opacity = Math.min(MAX, strength * GAIN[variant]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-play="false"
      className={`pointer-events-none absolute -z-10 select-none ${className}`}
    >
      <style href="ab-atmos" precedence="default">
        {CSS}
      </style>
      {variant === "canopy" ? (
        <div className={`${s.frame} ${s.breathe}`} style={{ ...frame, animationDelay: `${phase * 1.1}s` }}>
          <div
            className={`${s.layer} ${s.far}`}
            style={{ ...mask(`atmos-canopy-${tag}-far`), opacity, animationDelay: `${phase}s` }}
          />
          <div
            className={`${s.layer} ${s.near}`}
            style={{ ...mask(`atmos-canopy-${tag}-near`), opacity, animationDelay: `${phase * 0.6}s` }}
          />
        </div>
      ) : (
        <div className={s.frame} style={frame}>
          <div className={s.layer} style={{ ...mask(`atmos-contour-${tag}`), opacity }} />
        </div>
      )}
    </div>
  );
}
