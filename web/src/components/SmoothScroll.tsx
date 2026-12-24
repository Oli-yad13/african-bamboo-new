'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Scoped wheel-speed limiter: ONLY gently damps scrolling while the viewport
 * is actively inside a pinned sticky scroll deck ([data-sticky-deck="true"]).
 * Everywhere else across the site, scrolling stays 100% instant native speed!
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let current = window.scrollY;
    let target = window.scrollY;
    let raf = 0;

    const isInsideStickyDeck = (): boolean => {
      const decks = document.querySelectorAll<HTMLElement>('[data-sticky-deck="true"]');
      const vh = window.innerHeight;
      for (const d of decks) {
        const r = d.getBoundingClientRect();
        // Active while pinned: top has reached <= 0 and bottom is still beyond ~85% viewport
        if (r.top <= 4 && r.bottom >= vh * 0.85) return true;
      }
      return false;
    };

    const hasScrollableParent = (el: HTMLElement | null): boolean => {
      let node = el;
      while (node && node !== document.body && node !== document.documentElement) {
        const oy = window.getComputedStyle(node).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && node.scrollHeight > node.clientHeight + 2) {
          return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.5) {
        current = target;
        window.scrollTo(0, current);
        raf = 0;
        return;
      }
      current += diff * 0.14;
      window.scrollTo(0, current);
      raf = window.requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (hasScrollableParent(e.target as HTMLElement | null)) return;
      if (!isInsideStickyDeck()) {
        // Native 1:1 scroll everywhere outside sticky decks — cancel any residual glide
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
        current = window.scrollY;
        target = window.scrollY;
        return;
      }
      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      // Gently slow down wheel inside sticky decks so cards & morphs feel deliberate
      target = Math.max(0, Math.min(maxScroll(), target + delta * 0.55));
      if (!raf) {
        current = window.scrollY;
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!raf) {
        current = window.scrollY;
        target = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
