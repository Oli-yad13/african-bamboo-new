"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

type Mark = { y: number; x2: number };
type Geo = { h: number; x: number; d: string; marks: Mark[] };

/* A pen line: a slow, uneven wander rather than a ruled stroke. */
function penPath(x: number, h: number) {
  const pts: string[] = [];
  for (let y = 0; y <= h; y += 22) {
    const dx = Math.sin(y / 190) * 2.4 + Math.sin(y / 57 + 1.3) * 0.8 + Math.sin(y / 23 + 0.4) * 0.3;
    pts.push(`${(x + dx).toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}

/* The short hand-drawn tie from the line to a chapter, with a node ring on the line. */
function tie(x: number, m: Mark) {
  const len = Math.max(8, m.x2 - x);
  return `M${x} ${m.y} q ${(len * 0.5).toFixed(1)} ${-2.2} ${len.toFixed(1)} ${0.6}`;
}

/**
 * The story of one culm, told down the page: a line drawn in the left margin
 * that writes itself as you read and ties to each chapter as it reaches it.
 * Desktop only; on phones the chapters stand on their own.
 */
export function StoryThread({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const build = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const wrap = el.querySelector(".wrap");
        const contentLeft = wrap
          ? wrap.getBoundingClientRect().left + parseFloat(getComputedStyle(wrap).paddingLeft) - r.left
          : 64;
        const x = Math.max(16, contentLeft - 30);
        const h = el.offsetHeight;
        const marks = [...el.querySelectorAll<HTMLElement>("[data-chapter]")]
          .filter((m) => m.offsetParent !== null)
          .map((m) => {
            const mr = m.getBoundingClientRect();
            return { y: Math.round(mr.top - r.top + mr.height / 2), x2: contentLeft - 8 };
          });
        setGeo({ h, x, d: penPath(x, h), marks });
      });
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    const path = line.current;
    if (!el || !path || !geo) return;
    const len = path.getTotalLength();
    const ties = [...el.querySelectorAll<SVGGElement>("[data-tie]")];
    if (prefersReducedMotion()) {
      path.style.strokeDasharray = "none";
      ties.forEach((t) => t.setAttribute("data-on", ""));
      return;
    }
    path.style.strokeDasharray = `${len} ${len}`;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 62%",
      end: "bottom 62%",
      onUpdate: (self) => {
        path.style.strokeDashoffset = String(len * (1 - self.progress));
        const head = self.progress * geo.h;
        ties.forEach((t) => t.toggleAttribute("data-on", head >= Number(t.dataset.y)));
      },
    });
    path.style.strokeDashoffset = String(len * (1 - st.progress));
    return () => st.kill();
  }, [geo]);

  return (
    <div ref={root} className="relative">
      {geo && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden overflow-visible lg:block"
          width="100%"
          height={geo.h}
        >
          <path ref={line} d={geo.d} fill="none" stroke="var(--ink)" strokeOpacity="0.32" strokeWidth="1.3" strokeLinecap="round" />
          {geo.marks.map((m, i) => (
            <g
              key={i}
              data-tie=""
              data-y={m.y}
              className="opacity-0 transition-opacity duration-500 data-[on]:opacity-100 motion-reduce:transition-none"
            >
              <ellipse cx={geo.x} cy={m.y} rx="4.2" ry="2.1" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.4" />
              <path d={tie(geo.x + 5, m)} fill="none" stroke="var(--ink)" strokeOpacity="0.7" strokeWidth="1.3" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      )}
      {children}
    </div>
  );
}
