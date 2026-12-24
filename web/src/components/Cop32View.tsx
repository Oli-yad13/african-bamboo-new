'use client';

import React, { useEffect, useState } from 'react';
import { useSite } from './SiteProvider';
import { MediaImage } from './MediaImage';

const COP_DATE = new Date('2027-11-08T09:00:00+03:00').getTime();
const TIERS = ['Supporter', 'Partner', 'Champion'];

const WHY_SPONSOR = [
  { label: 'Visibility', title: 'Be seen at COP32', text: 'Your brand on the pavilion and its programme, in front of leaders, investors and media.' },
  { label: 'Impact', title: 'Back real impact', text: 'Your support reaches the smallholder farmers and enterprises behind every beam.' },
  { label: 'Legacy', title: 'A lasting legacy', text: 'After COP32 the pavilion moves to a permanent site, with sponsors recognized there too.' }
];

export function Cop32View() {
  const { showToast } = useSite();
  const [countdown, setCountdown] = useState({ days: '--', hours: '--', mins: '--', secs: '--' });
  const [tier, setTier] = useState('Partner');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', org: '', email: '' });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, COP_DATE - Date.now());
      setCountdown({
        days: String(Math.floor(diff / 86400000)),
        hours: String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0'),
        mins: String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'),
        secs: String(Math.floor((diff % 60000) / 1000)).padStart(2, '0')
      });
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Pledge interest recorded (demo)');
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: 'var(--paper)', background: '#0E110E', overflow: 'hidden' }}>
      {/* Layer 1: Full-page background scoped strictly inside /cop-32 (never bleeds over footer!) */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <MediaImage slotKey="cop32_host" eager />

        {/* Layer 2: Soft atmospheric dark gradients for consistent readability top-to-bottom */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(14,17,14,0.58) 0%, rgba(14,17,14,0.72) 40%, rgba(14,17,14,0.86) 75%, rgba(14,17,14,0.95) 100%)'
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 75% 20%, rgba(35,61,46,0.32) 0%, transparent 55%)'
          }}
        />

        {/* Layer 3: Subtle minimalist architectural line illustration overlay */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.14 }}
          aria-hidden="true"
        >
          <g fill="none" stroke="#FAF8F1" strokeWidth="1">
            {/* Gentle pavilion canopy arch lines */}
            <path d="M-80 280 Q360 120 720 260 T1520 210" />
            <path d="M-80 310 Q360 150 720 290 T1520 240" opacity="0.6" />
            <path d="M-80 340 Q360 180 720 320 T1520 270" opacity="0.35" />
            {/* Slender vertical bamboo culm hairlines */}
            <line x1="160" y1="0" x2="160" y2="900" strokeDasharray="3 8" opacity="0.35" />
            <line x1="1280" y1="0" x2="1280" y2="900" strokeDasharray="3 8" opacity="0.35" />
            {/* Subtle elevation contour rings */}
            <ellipse cx="1090" cy="640" rx="280" ry="120" opacity="0.28" />
            <ellipse cx="1090" cy="640" rx="190" ry="82" opacity="0.2" />
            <ellipse cx="1090" cy="640" rx="100" ry="44" opacity="0.16" />
          </g>
        </svg>
      </div>

      {/* Layer 4: Foreground COP 32 Content */}
      <div
        className="ab-container"
        style={{
          position: 'relative',
          zIndex: 1,
          paddingTop: 'calc(var(--header-h) + 84px)',
          paddingBottom: 'clamp(80px,10vw,132px)'
        }}
      >
        {/* Hero */}
        <div style={{ marginBottom: '72px' }}>
          <div className="font-mono-label" style={{ color: 'rgba(245,244,239,0.78)', marginBottom: '16px' }}>
            COP32 · Addis Ababa · November 2027
          </div>
          <h1 style={{ fontSize: 'clamp(36px,5.6vw,74px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.04, margin: '0 0 22px', maxWidth: '940px' }}>
            Help us build the <span className="font-serif-it">Bamboo Cloud Pavilion</span>.
          </h1>
          <p style={{ fontSize: '18px', color: 'rgba(245,244,239,0.86)', maxWidth: '680px', lineHeight: 1.65, margin: '0 0 38px' }}>
            A pavilion made from Ethiopian highland bamboo, bringing African climate solutions together under one canopy at COP32.
          </p>

          {/* Live Countdown */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            {[
              ['Days', countdown.days],
              ['Hours', countdown.hours],
              ['Minutes', countdown.mins],
              ['Seconds', countdown.secs]
            ].map(([label, val]) => (
              <div
                key={label}
                style={{
                  minWidth: '112px',
                  padding: '18px 22px',
                  borderRadius: '14px',
                  border: '1px solid rgba(245,244,239,0.22)',
                  background: 'rgba(14,17,14,0.44)',
                  backdropFilter: 'blur(8px)'
                }}
              >
                <div style={{ fontSize: '34px', fontWeight: 300, fontVariantNumeric: 'tabular-nums' }}>{val}</div>
                <div className="font-mono-label" style={{ fontSize: '9.5px', color: 'rgba(245,244,239,0.68)', marginTop: '4px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* The Pavilion */}
        <div style={{ padding: '56px 0', borderTop: '1px solid rgba(245,244,239,0.16)', borderBottom: '1px solid rgba(245,244,239,0.16)', marginBottom: '64px' }}>
          <div className="grid-2" style={{ alignItems: 'center', gap: '40px' }}>
            <div>
              <div className="font-mono-label" style={{ color: 'rgba(245,244,239,0.65)', marginBottom: '12px' }}>The pavilion</div>
              <h2 style={{ fontSize: 'clamp(28px,3.6vw,44px)', fontWeight: 300, letterSpacing: '-0.025em', margin: '0 0 16px', maxWidth: '780px' }}>
                From a farmer’s hillside to the world’s climate stage.
              </h2>
              <p style={{ fontSize: '16px', color: 'rgba(245,244,239,0.82)', maxWidth: '720px', lineHeight: 1.7, margin: '0 0 32px' }}>
                Every beam starts as bamboo grown by smallholder farmers on restored highland slopes. At COP32, the pavilion becomes a meeting place where the people doing the work share what it takes to restore land and build green value chains.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: '20px' }}>
                {[
                  ['8 to 19 Nov', 'COP32, 2027'],
                  ['Addis Ababa', 'Ethiopia hosts'],
                  ['100%', 'Native highland bamboo']
                ].map(([val, sub]) => (
                  <div key={val} style={{ borderLeft: '1px solid rgba(245,244,239,0.24)', paddingLeft: '16px' }}>
                    <div style={{ fontSize: '22px', fontWeight: 300 }}>{val}</div>
                    <div className="font-mono-label" style={{ fontSize: '9.5px', color: 'rgba(245,244,239,0.64)', marginTop: '4px' }}>{sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid rgba(245,244,239,0.2)', background: '#FAF8F1', boxShadow: '0 24px 60px -24px rgba(0,0,0,0.5)' }}>
              <img
                src="/images/sketches/05-bamboo-pavilion.jpg"
                alt="Isometric ink sketch of the COP32 Bamboo Cloud Pavilion canopy built from engineered highland bamboo beams"
                loading="lazy"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </div>

        {/* Why Sponsor */}
        <div style={{ marginBottom: '72px' }}>
          <div className="font-mono-label" style={{ color: 'rgba(245,244,239,0.65)', marginBottom: '12px' }}>Why sponsor</div>
          <h2 style={{ fontSize: 'clamp(28px,3.6vw,44px)', fontWeight: 300, letterSpacing: '-0.025em', margin: '0 0 32px' }}>
            Put your name on African climate action.
          </h2>
          <div className="grid-3" style={{ gap: '20px' }}>
            {WHY_SPONSOR.map(item => (
              <div
                key={item.label}
                style={{
                  padding: '28px',
                  borderRadius: '14px',
                  border: '1px solid rgba(245,244,239,0.18)',
                  background: 'rgba(14,17,14,0.46)',
                  backdropFilter: 'blur(8px)'
                }}
              >
                <div className="font-mono-label" style={{ color: '#A4D2B0', fontSize: '9.5px', marginBottom: '10px' }}>{item.label}</div>
                <h3 style={{ fontSize: '20px', fontWeight: 400, margin: '0 0 10px' }}>{item.title}</h3>
                <p style={{ fontSize: '14.5px', color: 'rgba(245,244,239,0.82)', lineHeight: 1.65, margin: 0 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Make a Pledge */}
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <div className="font-mono-label" style={{ color: 'rgba(245,244,239,0.68)', marginBottom: '12px' }}>Sponsor the pavilion</div>
            <h2 style={{ fontSize: 'clamp(28px,3.4vw,42px)', fontWeight: 300, margin: '0 0 14px' }}>Make a pledge.</h2>
            <p style={{ fontSize: '15px', color: 'rgba(245,244,239,0.82)', lineHeight: 1.65, margin: '0 0 28px', maxWidth: '500px' }}>
              Pledges fund the pavilion: design development and engineering, engineered bamboo and fabrication, logistics and installation, the program, and documentation and legacy.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {TIERS.map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTier(t)}
                  style={{
                    textAlign: 'left',
                    padding: '22px',
                    borderRadius: '14px',
                    border: tier === t ? '1px solid var(--ivory)' : '1px solid rgba(245,244,239,0.2)',
                    background: tier === t ? 'rgba(245,244,239,0.14)' : 'rgba(14,17,14,0.46)',
                    backdropFilter: 'blur(8px)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '20px', fontWeight: 400 }}>{t}</span>
                    <span className="font-mono-label" style={{ fontSize: '10px', opacity: 0.76 }}>[AMOUNT]</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: '32px',
              border: '1px solid rgba(245,244,239,0.22)',
              borderRadius: '16px',
              background: 'rgba(14,17,14,0.56)',
              backdropFilter: 'blur(10px)'
            }}
          >
            {submitted ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div className="font-mono-label" style={{ color: 'var(--ivory)' }}>Pledge interest received</div>
                <p style={{ color: 'rgba(245,244,239,0.82)', lineHeight: 1.6, margin: 0 }}>
                  Thank you, {form.name}. Your <strong>{tier}</strong> pledge for the Bamboo Cloud Pavilion has been logged locally. Connect a live backend (Formspree, Resend, or HubSpot) before launch.
                </p>
                <button type="button" onClick={() => setSubmitted(false)} className="btn-pill-ghost" style={{ alignSelf: 'flex-start' }}>Submit another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div className="font-mono-label" style={{ color: 'rgba(245,244,239,0.72)', marginBottom: '4px' }}>Selected level · {tier} [AMOUNT]</div>
                <input required placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="field-input dark-field" />
                <input required placeholder="Organization" value={form.org} onChange={e => setForm({ ...form, org: e.target.value })} className="field-input dark-field" />
                <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="field-input dark-field" />
                <button type="submit" className="btn-pill-light" style={{ alignSelf: 'flex-start', marginTop: '6px' }}>Send my pledge →</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
