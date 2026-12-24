'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollChoreography() {
  const pathname = usePathname();
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const updateRail = () => {
      if (!railRef.current) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      railRef.current.style.transform = `scaleX(${pct / 100})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateRail);
    };
    updateRail();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(document.querySelectorAll('#app-root [data-reveal]'));
    if (reduced || !('IntersectionObserver' in window) || els.length === 0) {
      els.forEach(el => el.classList.add('is-revealed'));
      return;
    }
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    els.forEach(el => {
      el.classList.remove('is-revealed');
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  return <div ref={railRef} id="scroll-rail" aria-hidden="true" />;
}
