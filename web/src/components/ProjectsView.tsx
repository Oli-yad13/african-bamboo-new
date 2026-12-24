'use client';

import React from 'react';
import Link from 'next/link';
import { SITE_CONTENT, type ProjectItem } from '@/lib/content';
import { MediaImage } from './MediaImage';
import { useSite } from './SiteProvider';
import { ClosingCTA } from './ClosingCTA';
import { AfromontaneMap } from './AfromontaneMap';

export function ProjectsView() {
  const { openDetailDrawer, closeDetailDrawer } = useSite();

  const openDossier = (p: ProjectItem) => {
    openDetailDrawer(
      <div style={{ padding: '28px 28px 60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <span className="font-mono-label" style={{ color: 'var(--moss)' }}>{p.code} · {p.location}</span>
          <button type="button" onClick={closeDetailDrawer} className="font-mono-label" style={{ padding: '8px 14px', border: '1px solid var(--rule)', borderRadius: '8px' }}>Close</button>
        </div>

        <div className="photo-frame" style={{ aspectRatio: '16 / 10', borderRadius: '12px', overflow: 'hidden', marginBottom: '22px' }}>
          <MediaImage slotKey={p.slot} />
        </div>

        <h2 style={{ fontSize: '28px', fontWeight: 300, letterSpacing: '-0.025em', lineHeight: 1.15, margin: '0 0 12px' }}>{p.title}</h2>
        <p style={{ fontSize: '15px', color: 'var(--umber)', lineHeight: 1.65, margin: '0 0 22px' }}>{p.description}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '24px' }}>
          {p.figures.map(f => (
            <div key={f} style={{ padding: '12px 16px', background: 'var(--linen)', borderRadius: '10px', border: '1px solid var(--rule)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
              {f}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid var(--rule)', paddingTop: '18px', fontSize: '14px' }}>
          <div><span className="font-mono-label" style={{ color: 'var(--umber)', marginRight: '8px' }}>Registry:</span> {p.registry || '—'}</div>
          <div><span className="font-mono-label" style={{ color: 'var(--umber)', marginRight: '8px' }}>Strategic Partners:</span> {p.strategicPartners || '—'}</div>
          <div><span className="font-mono-label" style={{ color: 'var(--umber)', marginRight: '8px' }}>Commercial Partners:</span> {p.commercialPartners || 'Pending'}</div>
          <div><span className="font-mono-label" style={{ color: 'var(--umber)', marginRight: '8px' }}>Funders:</span> {p.funders || 'Pending disclosure'}</div>
        </div>

        <div style={{ marginTop: '28px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link href={`/solutions/${p.solutionId}`} onClick={closeDetailDrawer} className="btn-dark">Related solution →</Link>
          <Link href="/contact-us" onClick={closeDetailDrawer} className="font-mono-label" style={{ display: 'inline-flex', alignItems: 'center', padding: '12px 18px', border: '1px solid var(--rule)', borderRadius: '9999px' }}>Inquire</Link>
        </div>
      </div>
    );
  };

  return (
    <div>
      {/* Full-bleed atmospheric Ethiopian Highlands hero */}
      <section style={{ position: 'relative', minHeight: '62vh', display: 'flex', alignItems: 'flex-end', background: 'var(--obsidian)', color: 'var(--ivory)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <MediaImage slotKey="hero_02" eager />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14,17,14,0.48) 0%, rgba(14,17,14,0.84) 100%)' }} />
        </div>
        <div className="ab-container" style={{ position: 'relative', zIndex: 2, paddingTop: '140px', paddingBottom: 'clamp(44px,6vw,72px)' }}>
          <div className="font-mono-label" style={{ color: 'rgba(250,248,241,0.75)', marginBottom: '14px' }}>Our projects</div>
          <h1 style={{ fontSize: 'clamp(34px,5vw,66px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.05, margin: '0 0 20px', maxWidth: '900px' }}>
            Active landscapes &amp; <span className="font-serif-it">industrial dossiers</span>.
          </h1>
          <p style={{ fontSize: '17px', color: 'rgba(250,248,241,0.84)', maxWidth: '680px', lineHeight: 1.65, margin: 0 }}>
            Click any project card to inspect full registry notes, figures, strategic partners, and funder placeholders.
          </p>
        </div>
      </section>

      {/* Impact at Scale strip */}
      <section style={{ background: 'var(--obsidian)', color: 'var(--paper)', padding: '36px 0' }}>
        <div className="ab-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '24px' }}>
          {[
            ['~8,000', 'Smallholder farmers'],
            ['70', 'Cooperatives'],
            ['400+', 'MSMEs engaged'],
            ['4,500+', 'Jobs supported'],
            ['x', 'Total tCO₂e (pending)']
          ].map(([val, label]) => (
            <div key={label}>
              <div style={{ fontSize: 'clamp(28px,3vw,38px)', fontWeight: 300, fontVariantNumeric: 'tabular-nums' }}>{val}</div>
              <div className="font-mono-label" style={{ fontSize: '9.5px', color: 'rgba(245,244,239,0.6)', marginTop: '4px' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Registries & Program Partners Strip */}
      <section style={{ background: 'var(--linen)', borderBottom: '1px solid var(--rule)', padding: '36px 0' }}>
        <div className="ab-container">
          <div className="font-mono-label" style={{ color: 'var(--umber)', fontSize: '9.5px', marginBottom: '18px' }}>
            Registries, Standards &amp; Strategic Partners
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 32px', alignItems: 'center' }}>
            {['Verra VM0047 (ARR)', 'Isometric', 'DEG', 'RVO (Impact Clusters)', 'P4G', 'SECA', 'Saint-Gobain'].map(name => (
              <span key={name} style={{ fontSize: '15px', fontWeight: 500, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Project Cards */}
      <section style={{ padding: 'clamp(64px,8vw,108px) 0', background: 'var(--paper)' }}>
        <div className="ab-container grid-3" style={{ gap: '28px' }}>
          {SITE_CONTENT.projects.map(p => (
            <button
              key={p.id}
              type="button"
              onClick={() => openDossier(p)}
              className="project-card"
              style={{
                textAlign: 'left',
                border: '1px solid var(--rule)',
                borderRadius: '16px',
                overflow: 'hidden',
                background: 'var(--ivory)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease'
              }}
            >
              <div className="photo-frame" style={{ aspectRatio: '4 / 3', width: '100%' }}>
                <MediaImage slotKey={p.slot} />
              </div>
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                <div className="font-mono-label" style={{ color: 'var(--moss)', fontSize: '9.5px' }}>{p.code} · {p.location}</div>
                <h2 style={{ fontSize: '22px', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.2, margin: 0 }}>{p.title}</h2>
                <p style={{ fontSize: '14px', color: 'var(--umber)', lineHeight: 1.6, margin: 0, flex: 1 }}>{p.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                  {p.chips.map(c => (
                    <span key={c} className="font-mono-label" style={{ fontSize: '9px', padding: '4px 9px', borderRadius: '9999px', background: 'var(--linen)', color: 'var(--ink)' }}>{c}</span>
                  ))}
                </div>
                <span className="font-mono-label" style={{ marginTop: '12px', textDecoration: 'underline', textUnderlineOffset: '4px' }}>Open dossier →</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Cooperative Aggregation & DMRV Overview */}
      <section data-reveal style={{ background: 'var(--paper)', borderBottom: '1px solid var(--rule)', padding: 'clamp(56px,7vw,88px) 0' }}>
        <div className="ab-container grid-2" style={{ alignItems: 'center', gap: '40px' }}>
          <div>
            <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '10px' }}>Community infrastructure</div>
            <h2 style={{ fontSize: 'clamp(26px,3.2vw,40px)', fontWeight: 300, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '0 0 14px' }}>
              Aggregating fragmented plots into <span className="font-serif-it">bankable cooperatives</span>.
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--umber)', lineHeight: 1.68, margin: 0 }}>
              Every plot is mapped and digitized through DMRV tracking, linking ~8,000 smallholder farmers across 70 cooperatives directly to verified carbon and structural bamboo markets.
            </p>
          </div>
          <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid var(--rule)', background: '#FAF8F1', boxShadow: '0 20px 48px -28px rgba(20,21,18,0.2)' }}>
            <img
              src="/images/sketches/06-cooperative-aggregation.jpg"
              alt="Isometric ink sketch of bamboo farm tiles converging toward a central weighing depot and DMRV map table"
              loading="lazy"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </section>

      <AfromontaneMap dark={false} />

      <ClosingCTA />
    </div>
  );
}
