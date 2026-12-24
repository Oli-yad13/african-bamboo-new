"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Ink } from "@/components/pages/Ink";
import type { IllustrationKey } from "@/content/illustrations";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export type Step = { label: string; route: string; text: string; ink?: IllustrationKey };

/* A pen line across the route: a slow, uneven wander, not a ruled stroke. */
const ROUTE = (() => {
  const pts: string[] = [];
  for (let x = 0; x <= 1000; x += 20) {
    const y = 6 + Math.sin(x / 140) * 1.6 + Math.sin(x / 41 + 0.8) * 0.7;
    pts.push(`${x} ${y.toFixed(2)}`);
  }
  return `M${pts.join(" L")}`;
})();

/**
 * How a beam travels, from a highland slope to the pavilion. On wide screens
 * with motion allowed the drawings are held on screen and slide past as you
 * scroll, while a culm rides the pen line above them from stop to stop. Without
 * motion, or on a phone, the same steps simply stand one after another.
 */
export function BeamJourney({ steps, children }: { steps: Step[]; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const trail = useRef<HTMLDivElement>(null);
  const culm = useRef<HTMLDivElement>(null);
  const route = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const pinEl = pin.current;
    const stageEl = stage.current;
    const trackEl = track.current;
    if (!el || !pinEl || !stageEl || !trackEl) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const header = document.querySelector("header");
      const top = () => header?.getBoundingClientRect().height ?? 68;
      const dist = () => Math.max(0, trackEl.scrollWidth - stageEl.clientWidth);
      const stops = [...trackEl.children] as HTMLElement[];
      const labels = [...(route.current?.querySelectorAll<HTMLElement>("[data-stop]") ?? [])];

      el.setAttribute("data-run", "");
      const size = () => {
        el.style.setProperty("--cop-top", `${top()}px`);
        pinEl.style.height = `${stageEl.offsetHeight + dist()}px`;
      };
      size();

      const paint = (p: number) => {
        trackEl.style.transform = `translate3d(${(-p * dist()).toFixed(1)}px,0,0)`;
        if (trail.current) trail.current.style.clipPath = `inset(0 ${((1 - p) * 100).toFixed(2)}% 0 0)`;
        if (culm.current) culm.current.style.left = `${(p * 100).toFixed(2)}%`;
        const at = Math.round(p * (stops.length - 1));
        labels.forEach((l, i) => l.toggleAttribute("data-on", i <= at));
      };

      const st = ScrollTrigger.create({
        trigger: pinEl,
        start: () => `top ${top()}px`,
        end: () => `+=${dist()}`,
        invalidateOnRefresh: true,
        onRefreshInit: size,
        onUpdate: (self) => paint(self.progress),
      });
      paint(st.progress);

      // A keyboard reader tabbing into a stop that is off to the side: scroll to it.
      const onFocus = (e: FocusEvent) => {
        const i = stops.findIndex((s) => s.contains(e.target as Node));
        if (i < 0) return;
        const y = st.start + (i / Math.max(1, stops.length - 1)) * (st.end - st.start);
        window.scrollTo({ top: y });
      };
      trackEl.addEventListener("focusin", onFocus);

      const ro = new ResizeObserver(() => ScrollTrigger.refresh());
      ro.observe(trackEl);

      return () => {
        ro.disconnect();
        trackEl.removeEventListener("focusin", onFocus);
        st.kill();
        el.removeAttribute("data-run");
        pinEl.style.height = "";
        trackEl.style.transform = "";
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="cop-journey">
      {children}
      <div ref={pin} className="cop-pin">
        <div ref={stage} className="cop-stage">
          {/* The route, drawn only while the drawings are held on screen. */}
          <div aria-hidden="true" className="cop-route wrap">
            <div ref={route} className="relative h-14">
              <svg
                viewBox="0 0 1000 12"
                preserveAspectRatio="none"
                className="absolute inset-x-0 top-0 h-3 w-full overflow-visible"
              >
                <path
                  d={ROUTE}
                  fill="none"
                  stroke="var(--ink)"
                  strokeOpacity="0.28"
                  strokeWidth="1.3"
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                />
              </svg>
              <div ref={trail} className="absolute inset-x-0 top-0 h-3" style={{ clipPath: "inset(0 100% 0 0)" }}>
                <svg viewBox="0 0 1000 12" preserveAspectRatio="none" className="h-3 w-full overflow-visible">
                  <path
                    d={ROUTE}
                    fill="none"
                    stroke="var(--pen-orange)"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              {steps.map((s, i) => (
                <span
                  key={s.route}
                  data-stop=""
                  className="cop-stop absolute top-0"
                  style={{ left: `${(i / (steps.length - 1)) * 100}%` }}
                >
                  <span className="cop-stop-ring" />
                  <span className="note cop-stop-label">{s.route}</span>
                </span>
              ))}
              <div ref={culm} className="cop-culm" />
            </div>
          </div>

          <ol ref={track} className="cop-track">
            {steps.map((s, i) => (
              <li key={s.route} className="cop-step">
                {s.ink ? (
                  <Ink name={s.ink} sizes="(min-width: 1024px) 56vw, 100vw" className="cop-frame" />
                ) : (
                  <div className="cop-frame cop-arrival wash-low">
                    <p className="serif t-statement max-w-[24ch]">{s.text}</p>
                    <p className="mt-[clamp(1.5rem,3vw,2.5rem)]">
                      <Link href="#pledge" className="pill">
                        Make a pledge
                      </Link>
                    </p>
                  </div>
                )}
                <div className="cop-caption">
                  <p className="note text-[1.15rem] text-ink">
                    {i + 1}. {s.label}
                  </p>
                  {s.ink && <p className="mt-2 max-w-[46ch] text-mute">{s.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
