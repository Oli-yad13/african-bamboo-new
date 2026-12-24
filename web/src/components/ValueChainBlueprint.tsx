'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface BlueprintStage {
  num: string;
  tab: string;
  title: string;
  italicAccent: string;
  image: string;
  alt: string;
  summary: string;
  input: string;
  process: string;
  output: string;
  standard: string;
  href: string;
  cta: string;
}

const STAGES: BlueprintStage[] = [
  {
    num: '01',
    tab: 'Restored Plot',
    title: 'Stitching the',
    italicAccent: '0.5 ha highland plot',
    image: '/images/sketches/01-agroforestry-loop.jpg',
    alt: 'Isometric ink sketch of a 0.5 ha plot stitched from eroded soil to bamboo and indigenous trees holding water',
    summary:
      'Smallholder farmers, youth, and women bring native highland bamboo and indigenous trees back into existing crop and livestock systems — turning eroded plots into mapped, monitored carbon and timber landscapes.',
    input: 'Fragmented ~0.5 ha degraded plots',
    process: 'Site-specific planting models, nurseries & DMRV mapping',
    output: 'Food, timber & certified forest carbon credits',
    standard: 'Verra VM0047 (ARR)',
    href: '/solutions/1',
    cta: 'Explore Solution 01 →'
  },
  {
    num: '02',
    tab: 'Biochar Loop',
    title: 'Closing the',
    italicAccent: 'residue-to-soil loop',
    image: '/images/sketches/02-biochar-cycle.jpg',
    alt: 'Isometric ink sketch of bamboo residue fed into a biochar kiln, looping soil carbon back to a thriving bamboo shoot',
    summary:
      'Selective harvesting of up to 25% restores agroforest health while local enterprises convert green waste in closed-loop retort pyrolysis kilns into affordable biofertilizer for acidic highland soils.',
    input: 'Bamboo green waste & forest residues',
    process: 'Closed-loop retort pyrolysis & local enterprise blending',
    output: 'Biochar biofertilizer & measurable soil organic carbon',
    standard: 'Isometric durable removal',
    href: '/solutions/2',
    cta: 'Explore Solution 02 →'
  },
  {
    num: '03',
    tab: 'Structural Beam',
    title: 'Pressing culms into',
    italicAccent: 'structural beams',
    image: '/images/sketches/03-scrimber-press.jpg',
    alt: 'Isometric ink sketch of raw highland bamboo pressed into a structural beam with -50% energy and 2x output',
    summary:
      'Proprietary dry thermal modification and high-pressure pressing turn native highland bamboo into certified structural composites — creating the commercial demand that lets restoration pay for itself.',
    input: 'Highland bamboo culms',
    process: '2× press throughput · −50% energy · −33% resin',
    output: 'High-performance scrimber boards & licensed IP',
    standard: 'European certification standards',
    href: '/solutions/3',
    cta: 'Explore Solution 03 →'
  }
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function ValueChainBlueprint() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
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
      setProgress(clamp01(-rect.top / scrollable));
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

  const cardBody = (stage: BlueprintStage) => (
    <div
      className="grid-2"
      style={{
        alignItems: 'center',
        gap: 'clamp(24px, 4vw, 48px)',
        height: '100%'
      }}
    >
      <div
        style={{
          borderRadius: '16px',
          overflow: 'hidden',
          background: '#FAF8F1',
          border: '1px solid var(--rule)',
          boxShadow: '0 14px 36px -22px rgba(20,21,18,0.18)'
        }}
      >
        <img
          src={stage.image}
          alt={stage.alt}
          style={{ width: '100%', height: 'auto', display: 'block', aspectRatio: '4 / 3', objectFit: 'cover' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="font-mono-label" style={{ color: 'var(--moss)', fontSize: '10.5px' }}>
          {stage.num} / 03 · {stage.tab}
        </div>
        <h3 style={{ fontSize: 'clamp(28px, 3.2vw, 44px)', fontWeight: 300, letterSpacing: '-0.025em', lineHeight: 1.08, margin: 0 }}>
          {stage.title} <span className="font-serif-it">{stage.italicAccent}</span>
        </h3>
        <p style={{ fontSize: '16px', color: 'var(--umber)', lineHeight: 1.68, margin: 0 }}>
          {stage.summary}
        </p>

        <div style={{ borderTop: '1px solid var(--rule)', marginTop: '4px' }}>
          {[
            ['Input', stage.input],
            ['Process', stage.process],
            ['Output', stage.output],
            ['Standard', stage.standard]
          ].map(([k, v]) => (
            <div
              key={k}
              style={{
                display: 'grid',
                gridTemplateColumns: '84px 1fr',
                gap: '12px',
                padding: '9px 0',
                borderBottom: '1px solid var(--rule)',
                alignItems: 'baseline'
              }}
            >
              <span className="font-mono-label" style={{ color: 'var(--umber)', fontSize: '9.5px' }}>{k}</span>
              <span style={{ fontSize: '13.5px', color: 'var(--ink)' }}>{v}</span>
            </div>
          ))}
        </div>

        <Link href={stage.href} className="font-mono-label" style={{ alignSelf: 'flex-start', marginTop: '6px', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
          {stage.cta}
        </Link>
      </div>
    </div>
  );

  // Mobile fallback: clean vertical stack
  if (isMobile) {
    return (
      <section style={{ background: '#FAF8F1', borderBottom: '1px solid var(--rule)', padding: '64px 0' }}>
        <div className="ab-container">
          <div style={{ marginBottom: '32px' }}>
            <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '10px' }}>From plot to market</div>
            <h2 style={{ fontSize: 'clamp(28px, 6vw, 40px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.08, margin: 0 }}>
              Trace the <span className="font-serif-it">nature-based value chain</span>.
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {STAGES.map(stage => (
              <div
                key={stage.num}
                style={{
                  background: 'var(--paper)',
                  border: '1px solid var(--rule)',
                  borderRadius: '20px',
                  padding: '22px'
                }}
              >
                {cardBody(stage)}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Pull-up progress for Card 02 and Card 03 (leaves an 18px top peek strip of previous cards!)
  const p2 = easeOutCubic(clamp01((progress - 0.10) / 0.36));
  const p3 = easeOutCubic(clamp01((progress - 0.54) / 0.36));

  const cardY = (idx: number) => {
    if (idx === 0) return '0px';
    if (idx === 1) return `calc(${(1 - p2) * 116}% + ${p2 * 18}px)`;
    return `calc(${(1 - p3) * 116}% + ${p3 * 36}px)`;
  };
  const cardVisible = (idx: number) => {
    if (idx === 0) return true;
    if (idx === 1) return p2 > 0.002;
    return p3 > 0.002;
  };
  const cardScale = (idx: number) => {
    if (idx === 0) return 1 - p2 * 0.025 - p3 * 0.025;
    if (idx === 1) return 1 - p3 * 0.025;
    return 1;
  };
  const activeStep = p3 > 0.5 ? 2 : p2 > 0.5 ? 1 : 0;

  return (
    <section
      ref={wrapperRef}
      data-sticky-deck="true"
      style={{
        position: 'relative',
        height: '330vh',
        background: '#FAF8F1',
        borderBottom: '1px solid var(--rule)'
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflow: 'hidden'
        }}
      >
        <div style={{ width: '100%', maxWidth: 'min(96vw, 1460px)', margin: '0 auto', padding: '0 clamp(16px, 2.5vw, 32px)' }}>
          {/* Compact header row with live step indicator */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', marginBottom: '18px' }}>
            <div>
              <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '8px' }}>
                From plot to market · Scroll to stack
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 46px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.06, margin: 0 }}>
                Trace the <span className="font-serif-it">nature-based value chain</span>.
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              {STAGES.map((s, i) => (
                <span
                  key={s.num}
                  className="font-mono-label"
                  style={{
                    fontSize: '10.5px',
                    color: i === activeStep ? 'var(--moss)' : 'var(--umber)',
                    opacity: i === activeStep ? 1 : 0.45,
                    borderBottom: i === activeStep ? '1.5px solid var(--moss)' : '1.5px solid transparent',
                    paddingBottom: '4px',
                    transition: 'opacity 0.25s ease, color 0.25s ease'
                  }}
                >
                  {s.num} {s.tab}
                </span>
              ))}
            </div>
          </div>

          {/* Vertically Stacked Pull-Up Card Deck — clipped cleanly so next cards never peek before scrolling */}
          <div style={{ position: 'relative', height: 'min(76vh, 660px)', overflow: 'hidden', borderRadius: '24px' }}>
            {STAGES.map((stage, idx) => (
              <div
                key={stage.num}
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: idx + 1,
                  transformOrigin: 'top center',
                  transform: `translate3d(0, ${cardY(idx)}, 0) scale(${cardScale(idx)})`,
                  opacity: cardVisible(idx) ? 1 : 0,
                  pointerEvents: idx === activeStep ? 'auto' : 'none',
                  background: idx === 1 ? '#F3F1E8' : idx === 2 ? '#FFFFFF' : 'var(--paper)',
                  border: '1px solid var(--rule)',
                  borderRadius: '24px',
                  padding: 'clamp(30px, 3.6vw, 52px)',
                  boxShadow: idx === 0
                    ? '0 14px 40px -24px rgba(20,21,18,0.18)'
                    : '0 -18px 48px -20px rgba(20,21,18,0.28)',
                  willChange: 'transform, opacity',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}
              >
                {cardBody(stage)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
