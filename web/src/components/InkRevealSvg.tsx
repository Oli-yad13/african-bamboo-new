'use client';

import React, { useEffect, useRef, useState } from 'react';

interface InkRevealSvgProps {
  viewBox: string;
  d: string;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

/**
 * Bulletproof self-drawing single-line ink reveal using SVG native pathLength={1}.
 * Zero flash on mount, zero length-measurement race, immune to prefers-reduced-motion.
 * Draws smoothly from exact point 0 -> point 1 over 5.0 seconds once 50% visible.
 */
export function InkRevealSvg({ viewBox, d, strokeWidth = 2.2, style }: InkRevealSvgProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio >= 0.45) {
            setDrawing(true);
          } else if (e.boundingClientRect.top > window.innerHeight * 0.95 || e.boundingClientRect.bottom < 0) {
            setDrawing(false);
          }
        }
      },
      { threshold: [0, 0.45, 0.8] }
    );
    obs.observe(svg);
    return () => obs.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      fill="none"
      style={{ width: '100%', height: 'auto', display: 'block', ...style }}
      aria-hidden="true"
    >
      <path
        d={d}
        pathLength={1}
        className={`ab-ink-path${drawing ? ' is-drawing' : ''}`}
        stroke="#141512"
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
