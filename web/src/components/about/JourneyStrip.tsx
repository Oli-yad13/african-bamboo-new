"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { JourneyPerson } from "@/content/about";
import { Pic, ToConfirm } from "@/components/ui";

const Chevron = ({ dir }: { dir: -1 | 1 }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === 1 ? "M6 3.5 10.5 8 6 12.5" : "M10 3.5 5.5 8 10 12.5"} />
  </svg>
);

/* The strip's first card lines up with the page container; it runs to the window's edge. */
const EDGE = "max(var(--gutter), calc((100% - 92rem) / 2 + var(--gutter)))";

/**
 * "The team that shaped African Bamboo": a strip of photographs that runs
 * off the right edge. Native horizontal scroll (touch, trackpad, arrow keys
 * when focused), mouse drag, and previous/next buttons.
 */
export function JourneyStrip({ people, label }: { people: JourneyPerson[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [progress, setProgress] = useState(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const step = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const by = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * by, behavior: still ? "auto" : "smooth" });
  };

  /* Mouse drag; touch and pens keep the native scroll. */
  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const el = track.current;
    const d = drag.current;
    if (!el || !d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = "";
    }
    if (d.moved) el.scrollLeft = d.left - dx;
  };
  const endDrag = (e: React.PointerEvent<HTMLUListElement>) => {
    const el = track.current;
    const d = drag.current;
    drag.current = null;
    if (!el || !d?.moved) return;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    // Let snapping settle from where the hand left it.
    const left = el.scrollLeft;
    delete el.dataset.dragging;
    el.scrollLeft = left;
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      step(e.key === "ArrowRight" ? 1 : -1);
    }
  };

  return (
    <div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={label}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        style={{ paddingInline: EDGE, scrollPaddingInline: EDGE }}
        className="flex cursor-grab snap-x snap-mandatory gap-[clamp(1rem,2vw,1.75rem)] overflow-x-auto overscroll-x-contain pb-2 select-none [scrollbar-width:none] data-[dragging]:cursor-grabbing data-[dragging]:snap-none [&::-webkit-scrollbar]:hidden"
      >
        {people.map((p) => (
          <li key={p.name} className="w-[min(82vw,clamp(17rem,38vw,36rem))] flex-none snap-start">
            <figure>
              <div className="photo relative aspect-[3/2]">
                <Pic img={p.photo} sizes="(min-width: 1024px) 38vw, 82vw" className="pointer-events-none" />
              </div>
              <figcaption className="mt-5 pr-4">
                <span className="t-h3 block">
                  {p.name}
                  {p.surnameToConfirm ? (
                    <>
                      {" "}
                      <ToConfirm />
                    </>
                  ) : null}
                </span>
                <span className="mt-1.5 block text-night-mute">{p.note ?? <ToConfirm />}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="wrap mt-10 flex items-center gap-6">
        <div aria-hidden="true" className="relative h-px flex-1 bg-night-line">
          <div
            className="absolute inset-y-0 left-0 bg-sky transition-[width] duration-300"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label="Previous people"
            className="grid size-12 place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--night-line)] transition-colors hover:bg-paper hover:text-night disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-paper"
          >
            <Chevron dir={-1} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label="Next people"
            className="grid size-12 place-items-center rounded-full bg-sky text-night transition-colors hover:bg-[#8ccdf1] disabled:opacity-35"
          >
            <Chevron dir={1} />
          </button>
        </div>
      </div>
    </div>
  );
}
