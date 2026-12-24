"use client";

import { useEffect, useRef, useState } from "react";

export type InkNote = {
  /** Centre of the thing being circled, in % of the box. */
  x: number;
  y: number;
  /** Half-width and half-height of the loop, in % of the box. */
  rx: number;
  ry: number;
  label: string;
  /** Where the label sits, in % of the box. */
  lx: number;
  ly: number;
};

/* A loop drawn quickly by hand: it starts a little inside, overshoots its
   start and wobbles, rather than closing as a clean ellipse. */
function loop(n: InkNote, seed: number) {
  const pts: string[] = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = -0.35 + (i / steps) * (Math.PI * 2 + 0.75);
    const wob = 1 + Math.sin(t * 3 + seed) * 0.05 + Math.sin(t * 7 + seed * 2) * 0.025;
    const grow = 0.9 + (i / steps) * 0.16;
    pts.push(`${(n.x + Math.cos(t) * n.rx * wob * grow).toFixed(2)} ${(n.y + Math.sin(t) * n.ry * wob * grow).toFixed(2)}`);
  }
  return `M${pts.join(" L")}`;
}

/* The leader from the label to the loop, bowed like a pen flick. */
function leader(n: InkNote) {
  const dx = n.x - n.lx;
  const dy = n.y - n.ly;
  const len = Math.hypot(dx, dy) || 1;
  const ex = n.x - (dx / len) * n.rx * 1.05;
  const ey = n.y - (dy / len) * n.ry * 1.05;
  const cx = (n.lx + ex) / 2 - dy * 0.18;
  const cy = (n.ly + ey) / 2 + dx * 0.18;
  return `M${n.lx} ${n.ly} Q${cx.toFixed(2)} ${cy.toFixed(2)} ${ex.toFixed(2)} ${ey.toFixed(2)}`;
}

/**
 * Field notes written onto a photograph: a loop around what matters and a
 * handwritten label, drawn in when the print comes into view.
 */
export function InkNotes({ notes, className = "" }: { notes: InkNote[]; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} aria-hidden="true" data-on={on || undefined} className={`group pointer-events-none absolute inset-0 ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_1px_2px_rgb(10_26_62/0.55)]">
        {notes.map((n, i) => (
          <g key={n.label} fill="none" stroke="var(--paper)" strokeLinecap="round" strokeLinejoin="round">
            <path
              d={loop(n, i * 1.7 + 0.4)}
              pathLength={1}
              strokeWidth={2.4}
              vectorEffect="non-scaling-stroke"
              className="[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-[1100ms] ease-out group-data-[on]:[stroke-dashoffset:0] motion-reduce:[stroke-dashoffset:0] motion-reduce:transition-none"
              style={{ transitionDelay: `${300 + i * 700}ms` }}
            />
            <path
              d={leader(n)}
              pathLength={1}
              strokeWidth={1.8}
              vectorEffect="non-scaling-stroke"
              className="[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-500 ease-out group-data-[on]:[stroke-dashoffset:0] motion-reduce:[stroke-dashoffset:0] motion-reduce:transition-none"
              style={{ transitionDelay: `${1200 + i * 700}ms` }}
            />
          </g>
        ))}
      </svg>
      {notes.map((n, i) => (
        <p
          key={n.label}
          className="note absolute -translate-x-1/2 -translate-y-full rotate-[-3deg] rounded-[0.35rem] bg-paper px-2.5 py-1 whitespace-nowrap text-ink opacity-0 shadow-[0_6px_16px_-8px_rgb(10_26_62/0.6)] transition-opacity duration-500 group-data-[on]:opacity-100 motion-reduce:opacity-100 motion-reduce:transition-none"
          style={{ left: `${n.lx}%`, top: `${n.ly}%`, transitionDelay: `${1500 + i * 700}ms` }}
        >
          {n.label}
        </p>
      ))}
    </div>
  );
}
