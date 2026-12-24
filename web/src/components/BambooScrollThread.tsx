'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const NODE_PCTS = [10, 22, 34, 46, 58, 70, 82, 93];
const LEAF_MARKS = [
  { pct: 22, scale: 0.92 },
  { pct: 46, scale: 1.05 },
  { pct: 70, scale: 0.96 },
  { pct: 86, scale: 0.85 }
];

/**
 * Thicker, botanically realistic Deep Moss (#233D2E) growing bamboo culm
 * scroll guide along the right viewport edge (all routes, desktop >1024px).
 * - Multi-stop cylindrical shading + subtle fiber grain + crisp ivory halo.
 * - Sculpted double-ridge flared bamboo internode collars.
 * - Layered overlapping pointed bamboo shoot sheaths riding the growing tip.
 * - 3-leaf botanical clusters unfurling naturally as you scroll upward.
 */
export function BambooScrollThread() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      if (maxScroll <= 10) {
        setProgress(0);
        return;
      }
      setProgress(Math.max(0, Math.min(1, window.scrollY / maxScroll)));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    const timer = window.setTimeout(update, 350);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const pct = progress * 100;
  const stalkStyle: React.CSSProperties = {
    height: `calc(54px + ${progress} * (100vh - 54px))`
  };

  return (
    <div className="ab-grow-guide" aria-hidden="true">
      <div className="ab-grow-stalk-wrap" style={stalkStyle}>
        {/* Flush-width, layered botanical bamboo shoot tip (exact same 18px volume as culm shaft) */}
        <svg
          className="ab-grow-shoot"
          viewBox="0 0 24 58"
          width="24"
          height="58"
          fill="none"
        >
          {/* Left wrapping culm sheath — hugs the 18px shaft cleanly from x=3 */}
          <path
            d="M 12 3 C 8 15 4 30 3 56 L 12 56 Z"
            fill="#192D21"
            stroke="rgba(250,248,241,0.88)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Right wrapping culm sheath — hugs the 18px shaft cleanly to x=21 */}
          <path
            d="M 12 3 C 16 15 20 30 21 56 L 12 56 Z"
            fill="#233D2E"
            stroke="rgba(250,248,241,0.88)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Mid overlapping sheath seam curving organically across the cylinder */}
          <path
            d="M 12 4 C 10 18 7 32 7 50 Q 12 53 17 50 C 17 32 14 18 12 4 Z"
            fill="#2F543D"
            stroke="rgba(250,248,241,0.62)"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          {/* Delicate inner budding tip spear */}
          <path
            d="M 12 4 C 10.6 14 10 24 10.4 34 Q 12 36 13.6 34 C 14 24 13.4 14 12 4 Z"
            fill="#3E6B4F"
            stroke="rgba(250,248,241,0.5)"
            strokeWidth="0.65"
          />
          {/* Vertical fibrous sheath striations for realistic botanical surface */}
          <path d="M 6.5 34 L 5.8 54" stroke="rgba(250,248,241,0.22)" strokeWidth="0.65" strokeLinecap="round" />
          <path d="M 9.2 22 L 8.8 52" stroke="rgba(250,248,241,0.26)" strokeWidth="0.65" strokeLinecap="round" />
          <path d="M 14.8 22 L 15.2 52" stroke="rgba(14,26,19,0.34)" strokeWidth="0.65" strokeLinecap="round" />
          <path d="M 17.5 34 L 18.2 54" stroke="rgba(14,26,19,0.3)" strokeWidth="0.65" strokeLinecap="round" />
          {/* Flush node-collar wrap seams joining shoot seamlessly into culm */}
          <path d="M 3.6 46 Q 12 50 20.4 46" stroke="rgba(250,248,241,0.68)" strokeWidth="1" strokeLinecap="round" />
          <path d="M 5.4 34 Q 12 37.5 18.6 34" stroke="rgba(250,248,241,0.48)" strokeWidth="0.85" strokeLinecap="round" />
        </svg>

        {/* Thick cylindrical Deep Moss bamboo culm shaft with realistic fiber & waxy surface */}
        <div className="ab-grow-shaft">
          <span className="ab-grow-shine" />
          <span className="ab-grow-grain" />
          <span className="ab-grow-texture" />
        </div>
      </div>

      {/* Double-ridge flared bamboo internode collars */}
      {NODE_PCTS.map(n => {
        const visible = pct >= n;
        return (
          <svg
            key={n}
            className={`ab-grow-node${visible ? ' is-visible' : ''}`}
            style={{ bottom: `${n}vh` }}
            viewBox="0 0 30 14"
            width="28"
            height="13"
            fill="none"
          >
            {/* Flared lower sheath ring */}
            <path
              d="M 2 9 Q 15 13 28 9 L 27 5 Q 15 8 3 5 Z"
              fill="#192C21"
              stroke="#FAF8F1"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            {/* Upper bright ridge collar */}
            <path
              d="M 3 5 Q 15 8 27 5 L 25 2 Q 15 4 5 2 Z"
              fill="#355C45"
              stroke="#FAF8F1"
              strokeWidth="0.95"
              strokeLinejoin="round"
            />
          </svg>
        );
      })}

      {/* Realistic 3-leaf drooping lanceolate bamboo clusters */}
      {LEAF_MARKS.map(m => {
        const visible = pct >= m.pct;
        return (
          <svg
            key={m.pct}
            className={`ab-grow-leaf${visible ? ' is-visible' : ''}`}
            style={{ bottom: `${m.pct}vh`, ['--leaf-scale' as string]: m.scale }}
            viewBox="0 0 58 34"
            width="54"
            height="32"
            fill="none"
          >
            {/* Delicate arching woody twig */}
            <path d="M 56 20 Q 40 16 22 14" stroke="#FAF8F1" strokeWidth="3.0" strokeLinecap="round" />
            <path d="M 56 20 Q 40 16 22 14" stroke="#1E3427" strokeWidth="1.5" strokeLinecap="round" />
            {/* Upper slender leaf */}
            <path
              d="M 28 14 C 21 6 12 3 4 4 C 10 10 18 14 28 14 Z"
              fill="#233D2E"
              stroke="#FAF8F1"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            <path d="M 25 13 Q 15 8 7 5" stroke="rgba(250,248,241,0.42)" strokeWidth="0.7" strokeLinecap="round" />
            {/* Middle hero drooping leaf */}
            <path
              d="M 24 14 C 15 13 7 16 1 22 C 9 22 18 19 24 14 Z"
              fill="#2F533D"
              stroke="#FAF8F1"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            <path d="M 21 15 Q 11 17 4 21" stroke="rgba(250,248,241,0.45)" strokeWidth="0.7" strokeLinecap="round" />
            {/* Lower shorter drooping leaf */}
            <path
              d="M 35 16 C 28 18 22 23 18 31 C 25 29 32 23 35 16 Z"
              fill="#1C3225"
              stroke="#FAF8F1"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
          </svg>
        );
      })}
    </div>
  );
}
