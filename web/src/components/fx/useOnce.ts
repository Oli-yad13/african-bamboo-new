"use client";

import { useEffect, useRef, useState } from "react";

/**
 * "still" until script runs; "armed" once it knows the element is below the
 * fold and motion is allowed; "shown" the first time it enters view. Things
 * already on screen at load, or with reduced motion, stay "still" (the end
 * state), so nothing ever waits on script to be visible.
 */
export function useOnce<T extends HTMLElement>(opts: { margin?: string; immediate?: boolean } = {}) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<"still" | "armed" | "shown">("still");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const onScreen = r.top < window.innerHeight * 0.92 && r.bottom > 0;
    if (onScreen && !opts.immediate) return;
    setState("armed");
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        // Let the armed frame paint, then play.
        raf = requestAnimationFrame(() => requestAnimationFrame(() => setState("shown")));
      },
      { rootMargin: opts.margin ?? "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [opts.margin, opts.immediate]);

  return [ref, state] as const;
}
