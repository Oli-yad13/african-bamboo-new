import Link from 'next/link';

export function ClosingCTA() {
  return (
    <section style={{ background: 'var(--linen)', borderTop: '1px solid var(--rule)', padding: 'clamp(72px,8vw,112px) 0' }}>
      <div className="ab-container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '32px' }}>
        <div style={{ maxWidth: '680px' }}>
          <div className="font-mono-label" style={{ color: 'var(--umber)', marginBottom: '14px' }}>Partner with us</div>
          <h2 style={{ fontSize: 'clamp(30px,4.2vw,52px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.08, margin: '0 0 16px' }}>
            Want to build a <span className="font-serif-it">nature-based economy</span> with us?
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--umber)', margin: 0, lineHeight: 1.6 }}>
            Tell us who you are and what you are looking for, and the right person on our team will get back to you.
          </p>
        </div>
        <Link href="/contact-us" className="btn-dark">Contact us →</Link>
      </div>
    </section>
  );
}
