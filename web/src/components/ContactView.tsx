'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSite } from './SiteProvider';

const ROLES = [
  { label: 'Carbon buyer', team: 'Climate & Voluntary Carbon Desk', extraLabel: 'Volume and vintage of credits you are looking for' },
  { label: 'Development partner', team: 'Landscape Programs & Cooperatives', extraLabel: 'Program, region or theme of interest' },
  { label: 'Financier', team: 'Capital & Strategic Finance', extraLabel: 'Type and size of investment you are considering' },
  { label: 'Other / Collaborator', team: 'Partnerships & Communications', extraLabel: 'Area of collaboration' }
];

export function ContactView() {
  const searchParams = useSearchParams();
  const { showToast } = useSite();
  const [role, setRole] = useState(ROLES[0]);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', org: '', email: '', extra: '', message: '' });

  useEffect(() => {
    const param = searchParams.get('role');
    if (param) {
      const match = ROLES.find(r => r.label.toLowerCase() === param.toLowerCase());
      if (match) setRole(match);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Inquiry queued (demo mode)');
  };

  return (
    <div style={{ paddingTop: 'calc(var(--header-h) + 48px)', paddingBottom: 'clamp(72px,9vw,120px)', background: 'var(--paper)' }}>
      <div className="ab-container">
        <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '14px' }}>Contact us</div>
        <h1 style={{ fontSize: 'clamp(34px,5vw,64px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.05, margin: '0 0 18px', maxWidth: '820px' }}>
          Let’s build a <span className="font-serif-it">nature-based economy</span> together.
        </h1>
        <p style={{ fontSize: '17px', color: 'var(--umber)', maxWidth: '640px', lineHeight: 1.65, margin: '0 0 40px' }}>
          Tell us who you are and what you are looking for. The right person on our team will get back to you.
        </p>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <div className="font-mono-label" style={{ color: 'var(--umber)', marginBottom: '12px' }}>I am a...</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '36px' }}>
              {ROLES.map(r => (
                <button
                  key={r.label}
                  type="button"
                  onClick={() => setRole(r)}
                  style={{
                    textAlign: 'left',
                    padding: '18px 20px',
                    borderRadius: '12px',
                    border: role.label === r.label ? '1px solid var(--ink)' : '1px solid var(--rule)',
                    background: role.label === r.label ? 'var(--ivory)' : 'transparent'
                  }}
                >
                  <div style={{ fontSize: '16px', fontWeight: 500 }}>{r.label}</div>
                  <div className="font-mono-label" style={{ fontSize: '9.5px', color: 'var(--moss)', marginTop: '4px' }}>Routes to → {r.team}</div>
                </button>
              ))}
            </div>

            <div style={{ padding: '24px', borderRadius: '14px', border: '1px solid var(--rule)', background: 'var(--linen)' }}>
              <div className="font-mono-label" style={{ color: 'var(--umber)', marginBottom: '12px' }}>What happens next</div>
              <ol style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14.5px', color: 'var(--ink)', lineHeight: 1.6 }}>
                <li>We route your message to the right team.</li>
                <li>Someone replies within [RESPONSE TIME].</li>
                <li>We set up a call to explore the fit.</li>
              </ol>
              <div className="font-mono-label" style={{ color: 'var(--umber)', fontSize: '9.5px', marginTop: '16px' }}>Direct: [CONTACT EMAIL]</div>
            </div>
          </div>

          <div style={{ padding: '32px', background: 'var(--ivory)', border: '1px solid var(--rule)', borderRadius: '16px' }}>
            {submitted ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div className="font-mono-label" style={{ color: 'var(--moss)' }}>Inquiry logged (demo)</div>
                <p style={{ fontSize: '15px', color: 'var(--ink)', lineHeight: 1.65, margin: 0 }}>
                  Thank you, {form.name}. Your message has been routed to <strong>{role.team}</strong>. Connect a live form endpoint (Formspree, Resend, or HubSpot) before production launch.
                </p>
                <button type="button" onClick={() => setSubmitted(false)} className="btn-dark" style={{ alignSelf: 'flex-start' }}>Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '4px' }}>{role.team}</div>
                <input required placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="field-input" />
                <input required placeholder="Organization" value={form.org} onChange={e => setForm({ ...form, org: e.target.value })} className="field-input" />
                <input required type="email" placeholder="Work email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="field-input" />
                <input placeholder={role.extraLabel} value={form.extra} onChange={e => setForm({ ...form, extra: e.target.value })} className="field-input" />
                <textarea required rows={4} placeholder="How can we work together?" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="field-input" />
                <button type="submit" className="btn-dark" style={{ alignSelf: 'flex-start', marginTop: '6px' }}>Send message →</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
