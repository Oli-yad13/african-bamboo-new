'use client';

import React, { useRef, useState } from 'react';

interface PeekCarouselProps {
  label: string;
  count: number;
  children: React.ReactNode;
}

export function PeekCarousel({ label, count, children }: PeekCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const dragState = useRef<{ down: boolean; startX: number; scrollStart: number }>({
    down: false,
    startX: 0,
    scrollStart: 0
  });

  const pad = (n: number) => String(n).padStart(2, '0');
  const getStep = () => {
    const el = trackRef.current?.firstElementChild as HTMLElement | null;
    return el ? el.getBoundingClientRect().width + 24 : 360;
  };

  const handleScroll = () => {
    if (!trackRef.current) return;
    const idx = Math.min(count - 1, Math.max(0, Math.round(trackRef.current.scrollLeft / getStep())));
    setActiveIdx(idx);
  };

  const scrollByStep = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * getStep(), behavior: 'smooth' });
  };

  return (
    <div>
      <div
        ref={trackRef}
        className="peek-track"
        tabIndex={0}
        aria-label={label}
        onScroll={handleScroll}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') { e.preventDefault(); scrollByStep(1); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByStep(-1); }
        }}
        onMouseDown={e => {
          if (!trackRef.current) return;
          dragState.current = { down: true, startX: e.pageX, scrollStart: trackRef.current.scrollLeft };
        }}
        onMouseUp={() => { dragState.current.down = false; }}
        onMouseLeave={() => { dragState.current.down = false; }}
        onMouseMove={e => {
          if (!dragState.current.down || !trackRef.current) return;
          e.preventDefault();
          trackRef.current.scrollLeft = dragState.current.scrollStart - (e.pageX - dragState.current.startX);
        }}
      >
        {children}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', marginTop: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, maxWidth: '380px' }}>
          <span className="font-mono-label" style={{ color: 'rgba(250,248,241,0.8)', minWidth: '58px' }}>
            {pad(activeIdx + 1)} / {pad(count)}
          </span>
          <div style={{ flex: 1, height: '2px', background: 'rgba(250,248,241,0.2)', overflow: 'hidden', borderRadius: '2px' }}>
            <div style={{ height: '100%', width: `${((activeIdx + 1) / count) * 100}%`, background: 'var(--ivory)', transition: 'width 0.3s ease' }} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            aria-label="Previous slide"
            className="font-mono-label"
            style={{ width: '40px', height: '40px', borderRadius: '9999px', border: '1px solid rgba(250,248,241,0.32)', color: 'var(--ivory)', fontSize: '14px' }}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            aria-label="Next slide"
            className="font-mono-label"
            style={{ width: '40px', height: '40px', borderRadius: '9999px', border: '1px solid rgba(250,248,241,0.32)', color: 'var(--ivory)', fontSize: '14px' }}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
