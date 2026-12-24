import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONTENT } from '@/lib/content';
import { MediaImage } from '@/components/MediaImage';
import { ClosingCTA } from '@/components/ClosingCTA';
import { SoilStrataComparisonPlate, BiocharLatticePlate } from '@/components/DraftingPlatesA';
import { VascularFiberBundlePlate } from '@/components/DraftingPlatesB';

export const metadata: Metadata = {
  title: 'Our Approach',
  description: 'Three integrated pathways turning degraded highland ecosystems into resilient nature-based economies.'
};

const PORTFOLIO = [
  ['01 · Forest Carbon', 'Verra VM0047 (ARR) native bamboo and indigenous tree integration.'],
  ['02 · Soil Carbon & Biochar', 'Isometric durable carbon removal from closed-loop pyrolysis.'],
  ['03 · Biofertilizer Market', 'Circular nutrient loop lowering input costs for highland farms.'],
  ['04 · Natural Fiber IP', 'Low-carbon engineered scrimber boards and licensing platform.']
];

export default function OurApproachPage() {
  return (
    <div style={{ paddingTop: 'calc(var(--header-h) + 28px)', background: 'var(--paper)' }}>
      {/* Editorial Intro */}
      <section style={{ padding: 'clamp(56px,7vw,96px) 0', borderBottom: '1px solid var(--rule)' }}>
        <div className="ab-container">
          <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '14px' }}>Our approach</div>
          <h1 style={{ fontSize: 'clamp(36px,5.2vw,70px)', fontWeight: 300, letterSpacing: '-0.032em', lineHeight: 1.04, margin: '0 0 22px', maxWidth: '960px' }}>
            Three pathways forming one <span className="font-serif-it">diversified, de-risked</span> value chain.
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--umber)', maxWidth: '720px', lineHeight: 1.65, margin: 0 }}>
            We build agroforestry-to-market value chains that integrate regenerative agroforestry, forest and soil carbon, biofertilizer and manufacturing technology into independently bankable pathways.
          </p>
        </div>
      </section>

      {/* Hairline Magazine Chapters */}
      <section style={{ padding: 'clamp(56px,7vw,96px) 0' }}>
        <div className="ab-container" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(72px,8vw,112px)' }}>
          {SITE_CONTENT.approach.map((item, idx) => (
            <article
              key={item.num}
              data-reveal
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'clamp(32px, 4vw, 64px)',
                paddingTop: idx === 0 ? 0 : 'clamp(56px,6vw,84px)',
                borderTop: idx === 0 ? 'none' : '1px solid var(--rule)',
                alignItems: 'start'
              }}
            >
              {/* Left chapter header + fine-line art (no sticky!) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div>
                  <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '10px' }}>Pathway {item.num}</div>
                  <h2 style={{ fontSize: 'clamp(28px,3.4vw,44px)', fontWeight: 300, letterSpacing: '-0.028em', lineHeight: 1.08, margin: 0 }}>
                    {item.title}
                  </h2>
                </div>

                <div style={{ width: '100%' }}>
                  {idx === 0 && <SoilStrataComparisonPlate />}
                  {idx === 1 && <BiocharLatticePlate />}
                  {idx === 2 && <VascularFiberBundlePlate />}
                </div>
              </div>

              {/* Right clean Problem -> Solution hairline comparison + field photo */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                <div style={{ paddingTop: '18px', borderTop: '1px solid var(--rule)' }}>
                  <div className="font-mono-label" style={{ color: 'var(--clay)', marginBottom: '10px', fontSize: '9.5px' }}>
                    01 · Problem — {item.problemTitle}
                  </div>
                  <p style={{ fontSize: '16px', color: 'var(--ink)', lineHeight: 1.72, margin: 0 }}>
                    {item.problemText}
                  </p>
                </div>

                <div style={{ paddingTop: '18px', borderTop: '1px solid var(--rule)' }}>
                  <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '10px', fontSize: '9.5px' }}>
                    02 · Solution — {item.solutionLabel.replace(/:$/, '')}
                  </div>
                  {item.solutionParagraphs.map((p, i) => (
                    <p key={i} style={{ fontSize: '16px', color: 'var(--ink)', lineHeight: 1.72, margin: i === 0 ? 0 : '12px 0 0' }}>
                      {p}
                    </p>
                  ))}
                </div>

                <div className="photo-frame" style={{ aspectRatio: '16 / 9', borderRadius: '14px', overflow: 'hidden' }}>
                  <MediaImage slotKey={item.slot} />
                </div>

                <Link href={`/solutions/${idx + 1}`} className="btn-dark" style={{ alignSelf: 'flex-start' }}>
                  Explore Solution 0{idx + 1} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Integrated Portfolio Matrix */}
      <section data-reveal style={{ background: 'var(--ivory)', borderTop: '1px solid var(--rule)', padding: 'clamp(68px,8vw,108px) 0' }}>
        <div className="ab-container">
          <div style={{ maxWidth: '880px', marginBottom: '44px' }}>
            <div className="font-mono-label" style={{ color: 'var(--umber)', marginBottom: '12px' }}>Integrated Portfolio</div>
            <p style={{ fontSize: 'clamp(20px,2.4vw,29px)', fontWeight: 300, lineHeight: 1.42, margin: 0 }}>
              Our value chain integrates forest and soil carbon, biochar and low-carbon technology into independently bankable pathways for smallholder producers and anchor enterprises, together forming a diversified, de-risked investment portfolio.
            </p>
          </div>
          <div className="grid-4" style={{ borderTop: '1px solid var(--rule)', borderLeft: '1px solid var(--rule)' }}>
            {PORTFOLIO.map(([t, d]) => (
              <div key={t} style={{ padding: '28px', borderRight: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
                <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '10px' }}>{t}</div>
                <p style={{ fontSize: '14px', color: 'var(--umber)', lineHeight: 1.62, margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </div>
  );
}
