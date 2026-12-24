"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { illustrations, notes, type IllustrationKey } from "@/content/illustrations";
import { prefersReducedMotion } from "@/lib/gsap";

const pen = { red: "var(--pen-red)", orange: "var(--pen-orange)", blue: "var(--pen-blue)" } as const;

/**
 * One of the artist's ink drawings, standing on the page with no frame.
 * The first time it comes into view the line is uncovered left to right,
 * like a sheet slid out of a folder, and the handwritten notes settle on
 * it a moment later. Without motion it is simply there.
 */
export function Ink({
  name,
  className = "",
  sizes = "(min-width: 1024px) 60vw, 100vw",
  showNotes = true,
  preload,
  decorative = false,
}: {
  name: IllustrationKey;
  className?: string;
  sizes?: string;
  showNotes?: boolean;
  preload?: boolean;
  /** Inside a link or beside a caption that already says what it shows. */
  decorative?: boolean;
}) {
  const art = illustrations[name];
  const list = showNotes ? (notes[name] ?? []) : [];
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"still" | "armed" | "shown">("still");

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    // Already on screen at load: no performance, just the drawing.
    if (r.top < window.innerHeight * 0.9) return;
    setState("armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} data-ink={state} className={`ink relative ${className}`}>
      <Image
        src={art.src}
        alt={decorative ? "" : art.alt}
        width={art.w}
        height={art.h}
        sizes={sizes}
        preload={preload}
        className="ink-art h-auto w-full select-none"
      />
      {list.length > 0 && (
        <div aria-hidden="true" className="ink-notes pointer-events-none absolute inset-0 hidden md:block">
          {list.map((n) => (
            <span
              key={n.text}
              className="note absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(0.9rem,1.15vw,1.2rem)]"
              style={{ left: `${n.x}%`, top: `${n.y}%`, color: n.tone ? pen[n.tone] : "var(--ink)" }}
            >
              {n.text}
            </span>
          ))}
        </div>
      )}
    </figure>
  );
}
