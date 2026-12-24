'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SITE_CONTENT } from '@/lib/content';
import { MediaImage } from './MediaImage';

export function ApproachScrollDeck() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      const nextIdx = raw < 0.34 ? 0 : raw < 0.68 ? 1 : 2;
      setActiveIdx(prev => (prev === nextIdx ? prev : nextIdx));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [isMobile]);

  const currentApproach = SITE_CONTENT.approach[activeIdx];

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    const el = wrapperRef.current;
    if (!el || isMobile) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targets = [0.05, 0.5, 0.92];
    const targetTop = window.scrollY + el.getBoundingClientRect().top + scrollable * targets[idx];
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  if (isMobile) {
    return (
      <section style={{ padding: 'clamp(64px, 8vw, 96px) 0', background: 'var(--paper)' }}>
        <div className="ab-container">
          <div style={{ marginBottom: '36px' }}>
            <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '10px' }}>Our approach</div>
            <h2 style={{ fontSize: 'clamp(28px, 6vw, 40px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.08, margin: '0 0 14px' }}>
              Three integrated pathways for <span className="font-serif-it">landscape permanence</span>.
            </h2>
            <Link href="/our-approach" className="font-mono-label" style={{ textDecoration: 'underline', textUnderlineOffset: '4px', color: 'var(--ink)' }}>
              Full problem → solution matrix →
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {SITE_CONTENT.approach.map((item, idx) => (
              <div key={item.num} style={{ borderTop: '1px solid var(--rule)', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="photo-frame" style={{ aspectRatio: '4 / 3', borderRadius: '14px', overflow: 'hidden' }}>
                  <MediaImage slotKey={item.slot} />
                </div>
                <div className="font-mono-label" style={{ color: 'var(--moss)' }}>{item.num} · {item.problemTitle}</div>
                <h3 style={{ fontSize: '24px', fontWeight: 300, margin: 0 }}>{item.title}</h3>
                <p style={{ fontSize: '15px', color: 'var(--umber)', lineHeight: 1.65, margin: 0 }}>{item.solutionParagraphs[0]}</p>
                <Link href={`/solutions/${idx + 1}`} className="font-mono-label" style={{ color: 'var(--moss)', textDecoration: 'underline', textUnderlineOffset: '3px', fontSize: '10px' }}>
                  Solution 0{idx + 1} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={wrapperRef}
      data-sticky-deck="true"
      style={{
        position: 'relative',
        height: '280vh',
        background: 'var(--paper)'
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          background: 'var(--obsidian)',
          color: 'var(--ivory)'
        }}
      >
        {/* Morphing full-bleed blurred background synced to active pathway photo */}
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          {SITE_CONTENT.approach.map((item, idx) => (
            <div
              key={`bg-${item.num}`}
              style={{
                position: 'absolute',
                inset: '-48px',
                opacity: idx === activeIdx ? 1 : 0,
                transform: idx === activeIdx ? 'scale(1.06)' : 'scale(1.14)',
                filter: 'blur(36px) saturate(1.15)',
                transition: 'opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)'
              }}
            >
              <MediaImage slotKey={item.slot} />
            </div>
          ))}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(14,17,14,0.56) 0%, rgba(14,17,14,0.72) 100%)'
            }}
          />
        </div>

        <div className="ab-container" style={{ position: 'relative', zIndex: 2, paddingTop: '48px', paddingBottom: '24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', marginBottom: 'clamp(28px, 4vh, 44px)' }}>
            <div style={{ maxWidth: '660px' }}>
              <div className="font-mono-label" style={{ color: 'rgba(250,248,241,0.76)', marginBottom: '10px' }}>
                Our approach · Scroll to step through 0{activeIdx + 1} / 03
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 50px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.06, margin: 0, color: 'var(--ivory)' }}>
                Three integrated pathways for <span className="font-serif-it">landscape permanence</span>.
              </h2>
            </div>
            <Link href="/our-approach" className="font-mono-label" style={{ textDecoration: 'underline', textUnderlineOffset: '4px', color: 'rgba(250,248,241,0.9)' }}>
              Full problem → solution matrix →
            </Link>
          </div>

          <div className="grid-2" style={{ alignItems: 'center', gap: 'clamp(28px, 4vw, 56px)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid rgba(250,248,241,0.2)' }}>
              {SITE_CONTENT.approach.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    style={{
                      textAlign: 'left',
                      padding: active ? '24px 0 24px 20px' : '18px 0 18px 20px',
                      borderBottom: '1px solid rgba(250,248,241,0.2)',
                      borderLeft: active ? '2.5px solid var(--ivory)' : '2.5px solid transparent',
                      color: 'var(--ivory)',
                      opacity: active ? 1 : 0.48,
                      transition: 'opacity 0.35s ease, border-color 0.35s ease, padding 0.35s ease'
                    }}
                  >
                    <div className="font-mono-label" style={{ color: active ? 'var(--ivory)' : 'rgba(250,248,241,0.72)', marginBottom: '6px' }}>
                      {item.num} · {item.problemTitle}
                    </div>
                    <div style={{ fontSize: 'clamp(20px, 2.2vw, 29px)', fontWeight: 300, letterSpacing: '-0.02em', marginBottom: active ? '10px' : 0 }}>
                      {item.title}
                    </div>
                    <div
                      style={{
                        maxHeight: active ? '160px' : '0px',
                        opacity: active ? 1 : 0,
                        overflow: 'hidden',
                        transition: 'max-height 0.4s ease, opacity 0.35s ease'
                      }}
                    >
                      <p style={{ fontSize: '14.5px', color: 'rgba(250,248,241,0.84)', lineHeight: 1.64, margin: 0 }}>
                        {item.solutionParagraphs[0]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ position: 'relative', aspectRatio: '4 / 3', borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(250,248,241,0.22)', boxShadow: '0 28px 64px -24px rgba(0,0,0,0.55)', background: 'rgba(14,17,14,0.4)' }}>
                {SITE_CONTENT.approach.map((item, idx) => (
                  <div
                    key={item.num}
                    className="photo-frame"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      opacity: idx === activeIdx ? 1 : 0,
                      transform: idx === activeIdx ? 'scale(1)' : 'scale(1.04)',
                      transition: 'opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
                      pointerEvents: idx === activeIdx ? 'auto' : 'none'
                    }}
                  >
                    <MediaImage slotKey={item.slot} />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="font-mono-label" style={{ color: 'rgba(250,248,241,0.78)' }}>
                  {currentApproach.num} · {currentApproach.title}
                </span>
                <Link href={`/solutions/${activeIdx + 1}`} className="font-mono-label" style={{ color: 'var(--ivory)', textDecoration: 'underline', textUnderlineOffset: '3px', fontSize: '10px' }}>
                  Solution 0{activeIdx + 1} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
