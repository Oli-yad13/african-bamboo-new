'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import eastAfricaData from '@/data/east-africa-map.json';

interface CorridorNode {
  id: string;
  country: string;
  region: string;
  label: string;
  latLon: string;
  elevation: string;
  status: 'Active Hub' | 'Manufacturing' | 'Regional Corridor';
  metric: string;
  detail: string;
  image: string;
  imageAlt: string;
  linkedHref: string;
  linkedLabel: string;
}

const PINS = eastAfricaData.pins as Record<string, { x: number; y: number }>;

const NODES: CorridorNode[] = [
  {
    id: 'addis',
    country: 'Ethiopia',
    region: 'Central Highlands',
    label: 'Addis Ababa · HQ & COP32',
    latLon: '9.03° N, 38.74° E',
    elevation: '2,355 m',
    status: 'Active Hub',
    metric: 'Since 2012 · Pilot plant 2013',
    detail: 'Headquarters, R&D origin, and host city for the Bamboo Cloud Pavilion at COP32 (8–19 November 2027).',
    image: 'https://images.unsplash.com/photo-1637594976068-5eed79a13212?auto=format&fit=crop&w=1000&q=78',
    imageAlt: 'Ethiopian highlands escarpment near Addis Ababa',
    linkedHref: '/cop-32',
    linkedLabel: 'Explore COP32 Pavilion →'
  },
  {
    id: 'oromia',
    country: 'Ethiopia',
    region: 'Sidama & Oromia',
    label: 'Oromia & Sidama · Agroforestry',
    latLon: '6.85° N, 38.49° E',
    elevation: '1,900–2,800 m',
    status: 'Active Hub',
    metric: '~8,000 farmers · 70 cooperatives',
    detail: 'Community-led agroforestry integrating native highland bamboo and indigenous trees on smallholder plots (~0.5 ha avg). Standard: Verra VM0047 (ARR).',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1000&q=78',
    imageAlt: 'Terraced green agroforestry landscape in Oromia and Sidama',
    linkedHref: '/solutions/1',
    linkedLabel: 'See Solution 01 →'
  },
  {
    id: 'hawassa',
    country: 'Ethiopia',
    region: 'Sidama Region',
    label: 'Hawassa · Manufacturing & Biochar',
    latLon: '7.06° N, 38.48° E',
    elevation: '1,708 m',
    status: 'Manufacturing',
    metric: '2× press output · −50% energy',
    detail: 'Industrial scrimber bio-composite manufacturing platform and closed-loop retort biochar pyrolysis for acidic highland soils (Isometric registry).',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1000&q=78',
    imageAlt: 'Engineered natural fiber and bamboo processing workshop',
    linkedHref: '/solutions/3',
    linkedLabel: 'See Solution 03 →'
  },
  {
    id: 'kenya',
    country: 'Kenya',
    region: 'Mount Kenya & Rift',
    label: 'Kenya · Highland Corridor',
    latLon: '0.15° S, 37.31° E',
    elevation: '1,800–3,000 m',
    status: 'Regional Corridor',
    metric: 'Expansion corridor',
    detail: 'Part of the 4.2M ha Eastern Afromontane Arc range. Includes RVO SBIR Affordable Bamboo Housing Project engagement.',
    image: 'https://images.unsplash.com/photo-1590586186864-6ca0cff58786?auto=format&fit=crop&w=1000&q=78',
    imageAlt: 'Dense green East African highland bamboo forest',
    linkedHref: '/our-projects',
    linkedLabel: 'View our projects →'
  },
  {
    id: 'rwanda',
    country: 'Rwanda',
    region: 'Albertine Rift',
    label: 'Rwanda · Regional Corridor',
    latLon: '1.94° S, 30.06° E',
    elevation: '1,500–2,500 m',
    status: 'Regional Corridor',
    metric: 'Expansion corridor',
    detail: 'Highland bamboo landscape corridor targeted for cross-border agroforestry, cooperative replication, and market linkage.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=78',
    imageAlt: 'Fertile highland soil and young green seedlings',
    linkedHref: '/about-us',
    linkedLabel: 'Read our story →'
  },
  {
    id: 'tanzania',
    country: 'Tanzania',
    region: 'Southern Highlands',
    label: 'Tanzania · Southern Arc',
    latLon: '8.90° S, 33.46° E',
    elevation: '1,600–2,600 m',
    status: 'Regional Corridor',
    metric: 'Expansion corridor',
    detail: 'Southern anchor of the Eastern Afromontane biodiversity hotspot, scaling restorative bamboo value chains beyond Ethiopia.',
    image: 'https://images.unsplash.com/photo-1610824224972-db9878a2fe2c?auto=format&fit=crop&w=1000&q=78',
    imageAlt: 'Natural highland bamboo and timber grain texture',
    linkedHref: '/about-us',
    linkedLabel: 'Read our story →'
  }
];

const COUNTRY_LABELS: Array<{ name: string; x: number; y: number; focus: boolean }> = [
  { name: 'ETHIOPIA · 67%', x: 256, y: 184, focus: true },
  { name: 'KENYA', x: 280, y: 334, focus: true },
  { name: 'RWANDA', x: 60, y: 398, focus: true },
  { name: 'TANZANIA', x: 214, y: 496, focus: true },
  { name: 'UGANDA', x: 146, y: 320, focus: false },
  { name: 'SOMALIA', x: 422, y: 246, focus: false },
  { name: 'S. SUDAN', x: 120, y: 210, focus: false }
];

export function AfromontaneMap({ dark = true }: { dark?: boolean }) {
  const [activeId, setActiveId] = useState<string>('oromia');
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [zoomMode, setZoomMode] = useState<'arc' | 'ethiopia'>('arc');

  const visibleNodes = NODES;

  const displayedId = hoverId || activeId;
  const active = NODES.find(n => n.id === displayedId) || visibleNodes[0] || NODES[0];
  const activeIndex = NODES.findIndex(n => n.id === active.id);

  const stepNode = (delta: -1 | 1) => {
    const next = NODES[(activeIndex + delta + NODES.length) % NODES.length];
    setActiveId(next.id);
    setHoverId(null);
  };

  const bg = dark ? 'var(--obsidian)' : 'var(--ivory)';
  const fg = dark ? 'var(--paper)' : 'var(--ink)';
  const muted = dark ? 'rgba(245,244,239,0.58)' : 'var(--umber)';
  const border = dark ? 'rgba(245,244,239,0.16)' : 'var(--rule)';
  const contextFill = dark ? 'rgba(245,244,239,0.025)' : 'rgba(20,21,18,0.03)';
  const contextStroke = dark ? 'rgba(245,244,239,0.1)' : 'rgba(20,21,18,0.1)';
  const focusFill = dark ? 'rgba(130,185,146,0.09)' : 'rgba(35,61,46,0.09)';
  const focusActiveFill = dark ? 'rgba(130,185,146,0.22)' : 'rgba(35,61,46,0.2)';
  const focusStroke = dark ? 'rgba(245,244,239,0.34)' : 'rgba(20,21,18,0.34)';
  const accentGreen = dark ? '#A4D2B0' : '#233D2E';
  const accentClay = dark ? '#D4B48C' : '#7D6044';

  const viewBox = zoomMode === 'ethiopia' ? '155 48 310 270' : `0 0 ${eastAfricaData.width} ${eastAfricaData.height}`;

  // Build real projected corridor arc path through the exact geographic pins
  const arcPath = `M ${PINS.addis.x} ${PINS.addis.y} L ${PINS.hawassa.x} ${PINS.hawassa.y} L ${PINS.oromia.x} ${PINS.oromia.y} Q 282 280 ${PINS.kenya.x} ${PINS.kenya.y} Q 200 388 ${PINS.rwanda.x} ${PINS.rwanda.y} Q 158 470 ${PINS.tanzania.x} ${PINS.tanzania.y}`;

  return (
    <section
      data-reveal
      style={{
        background: bg,
        color: fg,
        padding: 'clamp(76px,9vw,124px) 0',
        borderTop: `1px solid ${border}`,
        borderBottom: `1px solid ${border}`
      }}
    >
      <div className="ab-container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', marginBottom: '28px' }}>
          <div style={{ maxWidth: '700px' }}>
            <div className="font-mono-label" style={{ color: dark ? accentGreen : 'var(--moss)', marginBottom: '12px' }}>
              Eastern Afromontane Arc · Natural Earth 50m Projection
            </div>
            <h2 style={{ fontSize: 'clamp(30px,4vw,52px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.06, margin: 0 }}>
              4.2 million hectares across <span className="font-serif-it">four highland nations</span>.
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <button
              type="button"
              onClick={() => setZoomMode('arc')}
              className="font-mono-label"
              style={{
                padding: '7px 12px',
                borderRadius: '9999px',
                border: `1px solid ${zoomMode === 'arc' ? fg : border}`,
                background: zoomMode === 'arc' ? fg : 'transparent',
                color: zoomMode === 'arc' ? bg : fg,
                fontSize: '9.5px'
              }}
            >
              Full Arc
            </button>
            <button
              type="button"
              onClick={() => { setZoomMode('ethiopia'); setActiveId('oromia'); }}
              className="font-mono-label"
              style={{
                padding: '7px 12px',
                borderRadius: '9999px',
                border: `1px solid ${zoomMode === 'ethiopia' ? fg : border}`,
                background: zoomMode === 'ethiopia' ? fg : 'transparent',
                color: zoomMode === 'ethiopia' ? bg : fg,
                fontSize: '9.5px'
              }}
            >
              Ethiopia Focus
            </button>
          </div>
        </div>

        {/* Real Projected East Africa Map */}
        <div className="grid-2" style={{ alignItems: 'stretch', gap: '36px' }}>
          {/* Real Projected East Africa Map */}
          <div
            style={{
              position: 'relative',
              borderRadius: '20px',
              border: `1px solid ${border}`,
              background: dark
                ? 'radial-gradient(circle at 52% 36%, rgba(35,61,46,0.28) 0%, rgba(14,17,14,0.72) 74%)'
                : 'radial-gradient(circle at 52% 36%, rgba(235,233,225,0.7) 0%, var(--paper) 75%)',
              padding: '16px',
              overflow: 'hidden'
            }}
          >
            {/* Telemetry pill */}
            <div
              className="font-mono-label"
              style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                padding: '6px 10px',
                borderRadius: '9999px',
                border: `1px solid ${border}`,
                background: dark ? 'rgba(14,17,14,0.78)' : 'rgba(250,248,241,0.9)',
                fontSize: '9px',
                color: fg,
                backdropFilter: 'blur(6px)',
                pointerEvents: 'none',
                zIndex: 2
              }}
            >
              {active.latLon} · {active.elevation}
            </div>

            {/* Compass rose */}
            <div
              style={{
                position: 'absolute',
                top: '16px',
                right: '18px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px',
                color: muted,
                pointerEvents: 'none',
                zIndex: 2
              }}
            >
              <span className="font-mono-label" style={{ fontSize: '9px' }}>N</span>
              <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
                <path d="M10 2 L14 14 L10 11 L6 14 Z" fill="currentColor" opacity="0.72" />
                <line x1="10" y1="11" x2="10" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.4" />
              </svg>
            </div>

            <svg
              viewBox={viewBox}
              style={{ width: '100%', height: 'auto', display: 'block', transition: 'view-box 0.4s ease' }}
              role="img"
              aria-label="Real projected East Africa map highlighting Ethiopia, Kenya, Rwanda, and Tanzania"
            >
              <defs>
                <pattern id="ne-graticule" width="54" height="54" patternUnits="userSpaceOnUse">
                  <path d="M 54 0 L 0 0 0 54" fill="none" stroke={dark ? 'rgba(245,244,239,0.038)' : 'rgba(20,21,18,0.04)'} strokeWidth="0.9" />
                </pattern>
              </defs>
              <rect width={eastAfricaData.width} height={eastAfricaData.height} fill="url(#ne-graticule)" />

              {/* Context neighboring nations first */}
              {eastAfricaData.countries.filter(c => !c.focus).map(c => (
                <path
                  key={c.id}
                  d={c.d}
                  fill={contextFill}
                  stroke={contextStroke}
                  strokeWidth="0.9"
                />
              ))}

              {/* Focus 4 Afromontane nations */}
              {eastAfricaData.countries.filter(c => c.focus).map(c => {
                const isSelected = active.country === c.name;
                return (
                  <path
                    key={c.id}
                    d={c.d}
                    fill={isSelected ? focusActiveFill : focusFill}
                    stroke={isSelected ? (c.name === 'Ethiopia' ? accentGreen : accentClay) : focusStroke}
                    strokeWidth={isSelected ? 1.8 : 1.15}
                    style={{ transition: 'fill 0.28s ease, stroke 0.28s ease', cursor: 'pointer' }}
                    onClick={() => {
                      const match = NODES.find(n => n.country === c.name);
                      if (match) setActiveId(match.id);
                    }}
                  />
                );
              })}

              {/* Animated dashed Bamboo Corridor spine through real coordinates */}
              <path
                d={arcPath}
                fill="none"
                stroke={accentGreen}
                strokeWidth="2"
                strokeDasharray="6 6"
                opacity="0.82"
              >
                <animate attributeName="stroke-dashoffset" from="24" to="0" dur="3.5s" repeatCount="indefinite" />
              </path>

              {/* Country labels */}
              <g fontFamily="var(--font-mono), monospace" letterSpacing="0.14em">
                {COUNTRY_LABELS.map(lbl => {
                  if (zoomMode === 'ethiopia' && !['ETHIOPIA · 67%', 'SOMALIA', 'S. SUDAN'].includes(lbl.name)) return null;
                  return (
                    <text
                      key={lbl.name}
                      x={lbl.x}
                      y={lbl.y}
                      fontSize={lbl.focus ? 10 : 7.5}
                      fill={lbl.focus ? (active.country === lbl.name.split(' ')[0] || (lbl.name.startsWith('ETHIOPIA') && active.country === 'Ethiopia') ? fg : muted) : muted}
                      opacity={lbl.focus ? 0.92 : 0.45}
                    >
                      {lbl.name}
                    </text>
                  );
                })}
              </g>

              {/* Exact projected corridor pins */}
              {visibleNodes.map(node => {
                const pt = PINS[node.id];
                if (!pt) return null;
                const isActive = node.id === displayedId;
                const dotColor = node.status === 'Regional Corridor' ? accentClay : accentGreen;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${pt.x},${pt.y})`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveId(node.id)}
                    onMouseEnter={() => setHoverId(node.id)}
                    onMouseLeave={() => setHoverId(null)}
                    role="button"
                    tabIndex={0}
                    aria-label={node.label}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(node.id);
                      }
                    }}
                  >
                    {isActive && (
                      <>
                        <circle r="15" fill={dotColor} opacity="0.16" />
                        <circle r="10" fill="none" stroke={dotColor} strokeWidth="1.3" opacity="0.7">
                          <animate attributeName="r" from="7" to="22" dur="1.9s" repeatCount="indefinite" />
                          <animate attributeName="opacity" from="0.8" to="0" dur="1.9s" repeatCount="indefinite" />
                        </circle>
                      </>
                    )}
                    <circle r={isActive ? 6 : 4.2} fill={dotColor} stroke={bg} strokeWidth="1.8" />
                  </g>
                );
              })}
            </svg>

            {/* Bottom legend & attribution */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginTop: '8px', paddingTop: '12px', borderTop: `1px solid ${border}` }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                <span className="font-mono-label" style={{ fontSize: '9px', color: muted, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '9999px', background: accentGreen, display: 'inline-block' }} /> Active hub / factory
                </span>
                <span className="font-mono-label" style={{ fontSize: '9px', color: muted, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '9999px', background: accentClay, display: 'inline-block' }} /> Regional corridor
                </span>
              </div>
              <span className="font-mono-label" style={{ fontSize: '8.5px', color: muted }}>
                Natural Earth 50m · {zoomMode === 'ethiopia' ? '~250 km' : '~500 km'}
              </span>
            </div>
          </div>

          {/* Right: Flush-Aligned Dossier Card with Node Image in Lower Half */}
          <div
            style={{
              borderRadius: '20px',
              border: `1px solid ${border}`,
              background: dark ? 'rgba(255,255,255,0.035)' : 'var(--paper)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ padding: '28px 30px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {visibleNodes.map(n => {
                  const isSelected = n.id === activeId;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setActiveId(n.id)}
                      onMouseEnter={() => setHoverId(n.id)}
                      onMouseLeave={() => setHoverId(null)}
                      className="font-mono-label"
                      style={{
                        padding: '5px 10px',
                        borderRadius: '9999px',
                        border: `1px solid ${isSelected ? fg : border}`,
                        background: isSelected ? fg : 'transparent',
                        color: isSelected ? bg : muted,
                        fontSize: '9px',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {n.country === 'Ethiopia' ? n.label.split(' · ')[0] : n.country}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <span className="font-mono-label" style={{ color: active.status === 'Regional Corridor' ? accentClay : accentGreen, fontSize: '9.5px' }}>
                  {active.country} · {active.region}
                </span>
                <span className="font-mono-label" style={{ color: muted, fontSize: '9.5px' }}>
                  {active.metric}
                </span>
              </div>
              <h3 style={{ fontSize: 'clamp(24px,2.6vw,32px)', fontWeight: 300, letterSpacing: '-0.025em', lineHeight: 1.15, margin: 0 }}>
                {active.label}
              </h3>
              <p style={{ fontSize: '14.5px', color: dark ? 'rgba(245,244,239,0.82)' : 'var(--umber)', lineHeight: 1.65, margin: 0 }}>
                {active.detail}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: `1px solid ${border}`, flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    type="button"
                    aria-label="Previous corridor"
                    onClick={() => stepNode(-1)}
                    className="font-mono-label"
                    style={{ width: '30px', height: '30px', borderRadius: '9999px', border: `1px solid ${border}`, color: fg, fontSize: '12px' }}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next corridor"
                    onClick={() => stepNode(1)}
                    className="font-mono-label"
                    style={{ width: '30px', height: '30px', borderRadius: '9999px', border: `1px solid ${border}`, color: fg, fontSize: '12px' }}
                  >
                    →
                  </button>
                  <span className="font-mono-label" style={{ color: muted, fontSize: '9px' }}>
                    {String(activeIndex + 1).padStart(2, '0')} / {String(NODES.length).padStart(2, '0')}
                  </span>
                </div>

                <Link href={active.linkedHref} className="font-mono-label" style={{ color: fg, textDecoration: 'underline', textUnderlineOffset: '4px' }}>
                  {active.linkedLabel}
                </Link>
              </div>
            </div>

            {/* Lower-half node image filling card bottom cleanly */}
            <div style={{ position: 'relative', flex: '1 1 240px', minHeight: '220px', background: '#FAF8F1', borderTop: `1px solid ${border}`, overflow: 'hidden' }}>
              <img
                key={active.id}
                src={active.image}
                alt={active.imageAlt}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'opacity 0.35s ease' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
