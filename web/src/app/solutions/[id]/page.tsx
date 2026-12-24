import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE_CONTENT } from '@/lib/content';
import { MediaImage } from '@/components/MediaImage';
import { ClosingCTA } from '@/components/ClosingCTA';
import { CadastralDMRVPlate, SoilCarbonTrajectoryPlate, ExplodedLaminationPlate } from '@/components/DraftingPlatesB';

export function generateStaticParams() {
  return SITE_CONTENT.solutions.map(s => ({ id: String(s.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const solution = SITE_CONTENT.solutions.find(s => String(s.id) === id);
  if (!solution) return { title: 'Solution Not Found' };
  return {
    title: solution.title,
    description: solution.shortIntro
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const currentIdx = SITE_CONTENT.solutions.findIndex(s => String(s.id) === id);
  if (currentIdx === -1) notFound();
  const solution = SITE_CONTENT.solutions[currentIdx];
  const prevSolution = currentIdx > 0 ? SITE_CONTENT.solutions[currentIdx - 1] : null;
  const nextSolution = currentIdx < SITE_CONTENT.solutions.length - 1 ? SITE_CONTENT.solutions[currentIdx + 1] : null;

  return (
    <div>
      <section style={{ position: 'relative', minHeight: '66vh', display: 'flex', alignItems: 'flex-end', background: 'var(--obsidian)', color: 'var(--ivory)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <MediaImage slotKey={solution.slot} eager />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(14,17,14,0.5) 0%, rgba(14,17,14,0.88) 100%)' }} />
        </div>
        <div className="ab-container" style={{ position: 'relative', zIndex: 2, paddingTop: '140px', paddingBottom: 'clamp(44px,6vw,72px)' }}>
          <div className="font-mono-label" style={{ color: 'rgba(250,248,241,0.75)', marginBottom: '12px' }}>{solution.code}</div>
          <h1 style={{ fontSize: 'clamp(32px,5vw,64px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.06, margin: '0 0 18px', maxWidth: '920px' }}>
            {solution.title}
          </h1>
          <p style={{ fontSize: '18px', color: 'rgba(250,248,241,0.86)', maxWidth: '680px', lineHeight: 1.6, margin: '0 0 28px' }}>
            {solution.shortIntro}
          </p>

          {/* Direct 1-click Solution Switcher (no navbar needed!) */}
          <nav aria-label="Switch solution" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', paddingTop: '20px', borderTop: '1px solid rgba(250,248,241,0.18)' }}>
            {SITE_CONTENT.solutions.map(s => {
              const active = s.id === solution.id;
              return (
                <Link
                  key={s.id}
                  href={`/solutions/${s.id}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 16px',
                    borderRadius: '9999px',
                    fontSize: '12.5px',
                    fontWeight: active ? 500 : 400,
                    background: active ? 'var(--ivory)' : 'rgba(250,248,241,0.08)',
                    color: active ? 'var(--ink)' : 'rgba(250,248,241,0.85)',
                    border: active ? '1px solid var(--ivory)' : '1px solid rgba(250,248,241,0.28)',
                    textDecoration: 'none',
                    transition: 'background 0.2s ease, border-color 0.2s ease'
                  }}
                >
                  <span className="font-mono-label" style={{ fontSize: '10px', opacity: active ? 0.7 : 0.65 }}>
                    0{s.id}
                  </span>
                  <span>{s.title}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Overview + Approved Sketch */}
      <section style={{ padding: 'clamp(64px,8vw,104px) 0', background: 'var(--paper)', borderBottom: '1px solid var(--rule)' }}>
        <div className="ab-container grid-2" style={{ alignItems: 'center', gap: '48px' }}>
          <div>
            <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '14px' }}>Overview</div>
            <p style={{ fontSize: '17.5px', color: 'var(--ink)', lineHeight: 1.75, margin: '0 0 28px' }}>
              {solution.fullIntro}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', paddingTop: '18px', borderTop: '1px solid var(--rule)' }}>
              {SITE_CONTENT.solutions.map(s => (
                <Link
                  key={s.id}
                  href={`/solutions/${s.id}`}
                  className="font-mono-label"
                  style={{
                    fontSize: '10px',
                    color: s.id === solution.id ? 'var(--ink)' : 'var(--umber)',
                    textDecoration: s.id === solution.id ? 'underline' : 'none',
                    textUnderlineOffset: '5px'
                  }}
                >
                  {s.code}
                </Link>
              ))}
            </div>
          </div>

          <div style={{ width: '100%' }}>
            {solution.id === 1 && <CadastralDMRVPlate />}
            {solution.id === 2 && <SoilCarbonTrajectoryPlate />}
            {solution.id === 3 && <ExplodedLaminationPlate />}
          </div>
        </div>
      </section>

      {solution.benchmarks && solution.benchmarks.length > 0 && (
        <section style={{ padding: 'clamp(56px,7vw,88px) 0', background: 'var(--linen)', borderBottom: '1px solid var(--rule)' }}>
          <div className="ab-container">
            <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '12px' }}>Engineering benchmarks</div>
            <h2 style={{ fontSize: 'clamp(26px,3.2vw,40px)', fontWeight: 300, letterSpacing: '-0.025em', margin: '0 0 32px' }}>
              Industrial performance gains
            </h2>
            <div className="grid-3" style={{ borderTop: '1px solid var(--rule)', borderLeft: '1px solid var(--rule)' }}>
              {solution.benchmarks.map(b => (
                <div key={b.label} style={{ padding: '26px', borderRight: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)', background: 'var(--ivory)' }}>
                  <div style={{ fontSize: '30px', fontWeight: 300, fontVariantNumeric: 'tabular-nums', color: 'var(--ink)' }}>{b.value}</div>
                  <div style={{ fontSize: '14px', fontWeight: 500, marginTop: '6px' }}>{b.label}</div>
                  {b.note && <div style={{ fontSize: '12.5px', color: 'var(--umber)', marginTop: '4px' }}>{b.note}</div>}
                  {typeof b.pct === 'number' && (
                    <div style={{ height: '3px', background: 'var(--linen)', borderRadius: '3px', marginTop: '14px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${b.pct}%`, background: 'var(--moss)' }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Delivery Mechanisms — Balanced Zero-Orphan Editorial Layout */}
      <section style={{ padding: 'clamp(68px,8vw,112px) 0', background: 'var(--paper)' }}>
        <div className="ab-container">
          <div style={{ maxWidth: '680px', marginBottom: '44px' }}>
            <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '12px' }}>Delivery mechanisms</div>
            <h2 style={{ fontSize: 'clamp(28px,3.8vw,46px)', fontWeight: 300, letterSpacing: '-0.03em', margin: 0 }}>
              {solution.mechanisms.length} steps to <span className="font-serif-it">durable impact</span>
            </h2>
          </div>

          <div className="ab-steps-grid">
            {solution.mechanisms.map((m, idx) => {
              const total = solution.mechanisms.length;
              // Balanced edge-to-edge rhythm with ZERO orphan rows:
              // 5 steps -> 2 wide + 3 even | 6 steps -> 3 + 3 | 7 steps -> 1 featured + 3 + 3
              const isFeature = total === 7 && idx === 0;
              const isWide = total === 5 && idx < 2;
              const cls = `ab-step-card${isFeature ? ' is-feature' : isWide ? ' is-wide' : ''}`;
              return (
                <div key={m.slot} className={cls}>
                  <div className="photo-frame" style={{ aspectRatio: isFeature ? '16 / 9' : isWide ? '16 / 9' : '16 / 10', borderRadius: '10px', overflow: 'hidden', width: '100%' }}>
                    <MediaImage slotKey={m.slot} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: isFeature ? '12px' : '10px' }}>
                    <div className="font-mono-label" style={{ color: 'var(--moss)', fontSize: '9.5px' }}>
                      Step {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                    </div>
                    <h3 style={{ fontSize: isFeature ? 'clamp(22px, 2.6vw, 30px)' : '20px', fontWeight: isFeature ? 300 : 400, letterSpacing: '-0.02em', lineHeight: 1.2, margin: 0 }}>{m.title}</h3>
                    <p style={{ fontSize: isFeature ? '15.5px' : '14px', color: 'var(--umber)', lineHeight: 1.65, margin: 0 }}>{m.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Previous / Next Solution Transition Band */}
      <section style={{ background: 'var(--linen)', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
        <div className="ab-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          <Link
            href={prevSolution ? `/solutions/${prevSolution.id}` : '/our-approach'}
            style={{
              padding: 'clamp(28px, 4vw, 44px) 24px clamp(28px, 4vw, 44px) 0',
              borderRight: '1px solid var(--rule)',
              textDecoration: 'none',
              color: 'var(--ink)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
          >
            <span className="font-mono-label" style={{ fontSize: '10px', color: 'var(--umber)' }}>
              ← {prevSolution ? `Previous · Solution 0${prevSolution.id}` : 'Overview'}
            </span>
            <span style={{ fontSize: 'clamp(20px, 2.4vw, 28px)', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              {prevSolution ? prevSolution.title : 'Our Approach'}
            </span>
          </Link>

          <Link
            href={nextSolution ? `/solutions/${nextSolution.id}` : '/our-projects'}
            style={{
              padding: 'clamp(28px, 4vw, 44px) 0 clamp(28px, 4vw, 44px) 28px',
              textDecoration: 'none',
              color: 'var(--ink)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              alignItems: 'flex-end',
              textAlign: 'right'
            }}
          >
            <span className="font-mono-label" style={{ fontSize: '10px', color: 'var(--moss)' }}>
              {nextSolution ? `Next · Solution 0${nextSolution.id}` : 'Explore further'} →
            </span>
            <span style={{ fontSize: 'clamp(20px, 2.4vw, 28px)', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              {nextSolution ? nextSolution.title : 'Our Projects'}
            </span>
          </Link>
        </div>
      </section>

      <ClosingCTA />
    </div>
  );
}
