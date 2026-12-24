'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SITE_CONTENT } from '@/lib/content';
import { MediaImage } from './MediaImage';

export function ProjectSpotlightDeck() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    let raf = 0;
    const update = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScroll = el.offsetHeight - window.innerHeight;
      if (totalScroll <= 0) return;
      setProgress(Math.min(1, Math.max(0, -rect.top / totalScroll)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isMobile]);

  const projects = SITE_CONTENT.projects;
  const activeIdx = progress < 0.36 ? 0 : progress < 0.72 ? 1 : 2;

  if (isMobile) {
    return (
      <section style={{ padding: '56px 0', background: 'var(--paper)' }}>
        <div className="ab-container" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {projects.map((p, idx) => (
            <Link
              key={p.id}
              href="/our-projects"
              className="photo-frame dark-frame"
              style={{
                minHeight: '72vh',
                padding: '28px',
                borderRadius: '18px',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                color: 'var(--ivory)'
              }}
            >
              <MediaImage slotKey={p.slot} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14,17,14,0.2) 0%, rgba(14,17,14,0.88) 100%)', zIndex: 1 }} />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <div className="font-mono-label" style={{ color: 'rgba(250,248,241,0.78)', fontSize: '9.5px', marginBottom: '6px' }}>
                  0{idx + 1} / 03 · {p.location}
                </div>
                <h3 style={{ fontSize: '28px', fontWeight: 300, margin: '0 0 8px' }}>{p.title}</h3>
                <p style={{ fontSize: '14.5px', color: 'rgba(250,248,241,0.86)', margin: 0, lineHeight: 1.55 }}>{p.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    );
  }

  // Pull-and-stack full-page sheets (next card strictly off-screen until scrolled)
  return (
    <section
      ref={wrapperRef}
      data-sticky-deck="true"
      style={{
        position: 'relative',
        height: '340vh',
        background: 'var(--paper)'
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          paddingTop: 'calc(var(--header-h) + 12px)',
          paddingBottom: '16px',
          paddingLeft: 'clamp(14px, 1.8vw, 28px)',
          paddingRight: 'clamp(14px, 1.8vw, 28px)',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div
          style={{
            position: 'relative',
            flex: 1,
            width: '100%',
            borderRadius: '20px',
            overflow: 'hidden'
          }}
        >
          {projects.map((p, idx) => {
            // Card 01 stays stationary at x=0; Card 02 pulls in cleanly from 100vw -> 0; Card 03 pulls in cleanly from 100vw -> 0
            let tx = 0;
            let dim = 0;

            if (idx === 1) {
              const t = Math.min(1, Math.max(0, (progress - 0.14) / 0.34));
              tx = (1 - t) * 100;
            } else if (idx === 2) {
              const t = Math.min(1, Math.max(0, (progress - 0.56) / 0.34));
              tx = (1 - t) * 100;
            }

            if (idx === 0) {
              dim = Math.min(0.45, Math.max(0, (progress - 0.14) / 0.34) * 0.45);
            } else if (idx === 1) {
              dim = Math.min(0.45, Math.max(0, (progress - 0.56) / 0.34) * 0.45);
            }

            return (
              <div
                key={p.id}
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: idx + 1,
                  transform: `translate3d(${tx}%, 0, 0)`,
                  willChange: 'transform',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: idx > 0 ? '-24px 0 60px rgba(0,0,0,0.45)' : 'none'
                }}
              >
                <div className="photo-frame dark-frame" style={{ position: 'absolute', inset: 0 }}>
                  <MediaImage slotKey={p.slot} />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `linear-gradient(180deg, rgba(14,17,14,${0.26 + dim}) 0%, rgba(14,17,14,${0.86 + dim * 0.2}) 100%)`,
                      zIndex: 1
                    }}
                  />
                </div>

                {/* Top quiet header inside the full-page sheet */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    height: '100%',
                    padding: 'clamp(28px, 4vw, 60px)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    color: 'var(--ivory)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
                    <span className="font-mono-label" style={{ color: 'rgba(250,248,241,0.82)' }}>
                      Project Spotlight · 0{idx + 1} / 03
                    </span>
                    <Link href="/our-projects" className="font-mono-label" style={{ color: 'var(--ivory)', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
                      All our projects →
                    </Link>
                  </div>

                  <div style={{ maxWidth: '820px' }}>
                    <div className="font-mono-label" style={{ color: 'rgba(250,248,241,0.78)', marginBottom: '12px' }}>
                      {p.location}
                    </div>
                    <h2 style={{ fontSize: 'clamp(34px, 5vw, 68px)', fontWeight: 300, letterSpacing: '-0.032em', lineHeight: 1.04, margin: '0 0 18px' }}>
                      {p.title}
                    </h2>
                    <p style={{ fontSize: 'clamp(16px, 1.35vw, 19px)', color: 'rgba(250,248,241,0.88)', lineHeight: 1.62, margin: '0 0 28px', maxWidth: '680px' }}>
                      {p.description}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
                      <Link href={`/solutions/${p.solutionId}`} className="btn-pill-light">
                        See Solution 0{p.solutionId} →
                      </Link>
                      {p.figures.map(f => (
                        <span key={f} className="font-mono-label" style={{ fontSize: '10px', color: 'rgba(250,248,241,0.82)' }}>
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Subtle bottom progress hairline */}
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '3px', background: 'rgba(250,248,241,0.18)', zIndex: 10 }}>
            <div style={{ height: '100%', width: `${((activeIdx + 1) / 3) * 100}%`, background: 'var(--ivory)', transition: 'width 0.35s ease' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
