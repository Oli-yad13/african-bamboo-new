'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE_CONTENT } from '@/lib/content';
import { MediaImage } from './MediaImage';
import { ClosingCTA } from './ClosingCTA';
import { AfromontaneMap } from './AfromontaneMap';
import { ValueChainBlueprint } from './ValueChainBlueprint';
import { ProjectSpotlightDeck } from './ProjectSpotlightDeck';
import { ApproachScrollDeck } from './ApproachScrollDeck';
import { HeroBambooParallax } from './HeroBambooParallax';
import { HighlandWatershedPlate } from './DraftingPlatesA';

const PARTNER_CATS = ['All', 'Institutional', 'Research', 'Finance', 'Industry'];

export function HomeView() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [spotIdx, setSpotIdx] = useState(0);
  const [partnerCat, setPartnerCat] = useState('All');
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    const onScroll = () => setInHero(window.scrollY < 140);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % SITE_CONTENT.heroSlides.length), 6200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setSpotIdx(i => (i + 1) % SITE_CONTENT.projects.length), 6500);
    return () => clearInterval(t);
  }, [spotIdx]);

  const currentSpot = SITE_CONTENT.projects[spotIdx];
  const filteredPartners =
    partnerCat === 'All'
      ? SITE_CONTENT.partners
      : SITE_CONTENT.partners.filter(p => p.cat === partnerCat);

  return (
    <div>
      {/* 1. Single Full-Bleed Background Photo Hero with Centered Text */}
      <section
        style={{
          position: 'relative',
          minHeight: '94vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          background: 'var(--obsidian)',
          color: 'var(--paper)',
          overflow: 'hidden',
          paddingTop: 'calc(var(--header-h) + clamp(28px, 4.5vh, 52px) + 20px)',
          paddingBottom: '500px'
        }}
      >
        {/* Single calm full-bleed background photo */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <MediaImage slotKey="hero_01" eager />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(14,17,14,0.58) 0%, rgba(14,17,14,0.44) 48%, rgba(14,17,14,0.88) 100%)'
            }}
          />
        </div>

        <div className="ab-container" style={{ textAlign: 'center', maxWidth: '940px', position: 'relative', zIndex: 2 }}>
          <h1
            style={{
              fontSize: 'clamp(34px, 4.9vw, 68px)',
              fontWeight: 300,
              letterSpacing: '-0.036em',
              lineHeight: 1.04,
              margin: '0 auto 18px',
              maxWidth: '880px'
            }}
          >
            We build <span className="font-serif-it">nature-based economies</span> that create higher-value markets in the Eastern Afromontane Arc.
          </h1>

          <p
            style={{
              fontSize: 'clamp(15px, 1.25vw, 18px)',
              color: 'rgba(245,244,239,0.88)',
              maxWidth: '580px',
              lineHeight: 1.55,
              margin: '0 auto 26px'
            }}
          >
            Nature-first landscapes. Restored highland bamboo, biochar soils, and structural composites.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
            <Link href="/our-approach" className="btn-pill-light">See our approach →</Link>
            <Link href="/contact-us" className="btn-pill-ghost">Contact us</Link>
          </div>
        </div>

        {/* Three white cylindrical bamboo stems — completely STILL (outside .hero-sheet-pull bounce!) */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '18px',
            transform: 'translateX(-50%)',
            zIndex: 1,
            width: 'min(96vw, 1040px)',
            pointerEvents: 'none'
          }}
        >
          <HeroBambooParallax />
        </div>
      </section>

      {/* Unified Moving Entity: ONLY the center folder tab + Thesis section pull up while in Hero */}
      <div className={`hero-sheet-pull${inHero ? ' is-bouncing' : ''}`} style={{ marginTop: '-76px', position: 'relative', zIndex: 3 }}>
        {/* Center folder tab rising cleanly out of the next section and widening outward */}
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
          <div
            style={{
              width: 'min(76vw, 720px)',
              background: '#FAF8F1',
              borderTopLeftRadius: '26px',
              borderTopRightRadius: '26px',
              padding: '26px clamp(24px, 5vw, 56px) 18px',
              boxShadow: '0 -14px 40px -22px rgba(0,0,0,0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <div className="font-mono-label" style={{ color: 'var(--umber)', fontSize: '9.5px', letterSpacing: '0.16em' }}>
              Eastern Afromontane Arc · Scroll to explore
            </div>
          </div>
        </div>

        {/* 2. Calm Editorial Thesis Band — spans full width connecting seamlessly beneath the center folder tab */}
        <section style={{ background: '#FAF8F1', borderBottom: '1px solid var(--rule)', padding: 'clamp(76px, 11vh, 124px) 0 clamp(56px, 6.5vw, 84px)' }}>
          <div className="ab-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '28px', alignItems: 'baseline' }}>
            <div className="font-mono-label" style={{ color: 'var(--moss)' }}>Thesis · Since 2012</div>
            <p style={{ fontSize: 'clamp(20px,2.3vw,29px)', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1.38, margin: 0, gridColumn: 'span 2' }}>
              Stretching across Ethiopia, Kenya, Rwanda, and Tanzania, the Eastern Afromontane Arc holds one of the world’s largest underused native bamboo resources. We build the <span className="font-serif-it">technology, land systems, and community infrastructure</span> that let restoration pay for itself.
            </p>
          </div>
          <div className="ab-container" style={{ marginTop: '38px' }}>
            <HighlandWatershedPlate />
          </div>
        </section>
      </div>

      {/* 2b. Vertically Pull-and-Stack Value Chain Deck (uses the 3 approved isometric sketches!) */}
      <ValueChainBlueprint />

      {/* 3. Scroll-Driven Sticky Our Approach Switcher (01 -> 02 -> 03) */}
      <ApproachScrollDeck />

      {/* 4. Deep Moss — All 3 Solutions Visible Side-by-Side (No Carousel, Interactive Hover) */}
      <section data-reveal style={{ padding: 'clamp(80px,9vw,128px) 0', background: 'var(--moss)', color: 'var(--ivory)' }}>
        <div className="ab-container">
          <div style={{ maxWidth: '680px', marginBottom: '48px' }}>
            <div className="font-mono-label" style={{ color: 'rgba(250,248,241,0.72)', marginBottom: '12px' }}>Our solutions</div>
            <h2 style={{ fontSize: 'clamp(32px,4.2vw,54px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.06, margin: 0 }}>
              Three solutions, <span className="font-serif-it">one nature-based economy</span>.
            </h2>
          </div>

          <div className="grid-3" style={{ gap: '28px', alignItems: 'stretch' }}>
            {SITE_CONTENT.solutions.map((s, idx) => (
              <Link
                key={s.id}
                href={`/solutions/${s.id}`}
                className="peek-card"
                style={{
                  transform: idx === 0 ? 'rotate(-1.3deg)' : idx === 1 ? 'rotate(0.8deg)' : 'rotate(1.4deg)',
                  background: 'var(--ivory)',
                  color: 'var(--ink)',
                  padding: '22px',
                  borderRadius: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 'none',
                  width: '100%'
                }}
              >
                <div className="photo-frame" style={{ aspectRatio: '16 / 10', borderRadius: '10px', overflow: 'hidden', marginBottom: '18px' }}>
                  <MediaImage slotKey={s.slot} />
                </div>
                <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '8px' }}>{s.code}</div>
                <h3 style={{ fontSize: '21px', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.22, margin: '0 0 10px' }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--umber)', lineHeight: 1.62, margin: '0 0 18px', flex: 1 }}>
                  {s.shortIntro}
                </p>
                <span className="font-mono-label" style={{ color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Eastern Afromontane Arc Corridor Map */}
      <AfromontaneMap dark />

      {/* 5b. Impact at Scale Proof Strip */}
      <section data-reveal style={{ background: 'var(--obsidian)', color: 'var(--paper)', padding: 'clamp(44px,5vw,64px) 0', borderBottom: '1px solid rgba(245,244,239,0.1)' }}>
        <div className="ab-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '28px' }}>
            {[
              ['~8,000', 'Smallholder farmers'],
              ['70', 'Cooperatives'],
              ['400+', 'Women- & youth-led MSMEs'],
              ['4,500+', 'Jobs created (50% women)'],
              ['4.2M ha', 'Native range (Ethiopia 67%)']
            ].map(([val, label]) => (
              <div key={label} style={{ borderLeft: '1px solid rgba(245,244,239,0.18)', paddingLeft: '18px' }}>
                <div style={{ fontSize: 'clamp(28px,3.2vw,42px)', fontWeight: 300, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>{val}</div>
                <div className="font-mono-label" style={{ fontSize: '9.5px', color: 'rgba(245,244,239,0.62)', marginTop: '6px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Pinned Horizontal Stacking Project Spotlight Deck */}
      <ProjectSpotlightDeck />

      {/* 7. 3-Pathway Partner With Us Gateway */}
      <section data-reveal style={{ padding: 'clamp(68px,8vw,108px) 0', background: 'var(--linen)', borderTop: '1px solid var(--rule)' }}>
        <div className="ab-container">
          <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '12px' }}>Partner with us</div>
          <h2 style={{ fontSize: 'clamp(30px,3.8vw,46px)', fontWeight: 300, letterSpacing: '-0.03em', margin: '0 0 38px' }}>
            Three ways to <span className="font-serif-it">build with us</span>
          </h2>
          <div className="grid-3" style={{ borderTop: '1px solid var(--rule)', borderLeft: '1px solid var(--rule)' }}>
            {[
              { num: '01', title: 'Carbon buyers', desc: 'Secure high-integrity removal and landscape permanence credits across the Eastern Afromontane Arc.', role: 'Carbon buyer' },
              { num: '02', title: 'Development partners', desc: 'Co-design regenerative agroforestry, cooperative capacity, and soil health programs.', role: 'Development partner' },
              { num: '03', title: 'Financiers & investors', desc: 'Back scalable industrial bio-composites, biochar processing, and rural value chains.', role: 'Financier' }
            ].map(card => (
              <Link
                key={card.num}
                href={`/contact-us?role=${encodeURIComponent(card.role)}`}
                className="editorial-card"
                style={{ padding: '36px 30px', borderRight: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '24px' }}
              >
                <div>
                  <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '12px' }}>{card.num}</div>
                  <h3 style={{ fontSize: '25px', fontWeight: 400, letterSpacing: '-0.02em', margin: '0 0 10px' }}>{card.title}</h3>
                  <p style={{ fontSize: '14.5px', color: 'var(--umber)', lineHeight: 1.65, margin: 0 }}>{card.desc}</p>
                </div>
                <span className="font-mono-label" style={{ color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
                  Connect →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Filterable 31-Partner Grid */}
      <section data-reveal style={{ padding: 'clamp(76px,9vw,116px) 0', background: 'var(--paper)' }}>
        <div className="ab-container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', marginBottom: '30px' }}>
            <div>
              <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '10px' }}>Ecosystem &amp; partners</div>
              <h2 style={{ fontSize: 'clamp(28px,3.4vw,42px)', fontWeight: 300, letterSpacing: '-0.03em', margin: 0 }}>
                {filteredPartners.length} of {SITE_CONTENT.partners.length} institutional, research &amp; industry partners
              </h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {PARTNER_CATS.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setPartnerCat(cat)}
                  className="font-mono-label"
                  style={{
                    padding: '7px 14px',
                    borderRadius: '9999px',
                    border: '1px solid var(--rule)',
                    background: partnerCat === cat ? 'var(--ink)' : 'transparent',
                    color: partnerCat === cat ? 'var(--paper)' : 'var(--ink)',
                    fontSize: '10px',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(215px,1fr))', borderTop: '1px solid var(--rule)', borderLeft: '1px solid var(--rule)' }}>
            {filteredPartners.map(p => (
              <div
                key={p.name}
                className="partner-tile"
                style={{ padding: '22px 18px', borderRight: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px' }}
              >
                <div style={{ fontSize: '14.5px', fontWeight: 500, letterSpacing: '-0.01em' }}>{p.name}</div>
                <div className="font-mono-label" style={{ fontSize: '9px', color: 'var(--umber)' }}>{p.cat}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </div>
  );
}
