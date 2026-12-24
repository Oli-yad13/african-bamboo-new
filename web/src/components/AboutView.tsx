'use client';

import React, { useMemo, useState } from 'react';
import { SITE_CONTENT, type TeamMember } from '@/lib/content';
import { useSite } from './SiteProvider';
import { ClosingCTA } from './ClosingCTA';
import { VerticalCulmTimelinePlate, ResearchMeridianArcPlate } from './DraftingPlatesB';

export function AboutView() {
  const { openDetailDrawer, closeDetailDrawer } = useSite();
  const [query, setQuery] = useState('');
  const [dept, setDept] = useState('All');

  const depts = useMemo(() => ['All', ...Array.from(new Set(SITE_CONTENT.team.map(t => t.dept)))], []);

  const filteredTeam = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SITE_CONTENT.team.filter(t => {
      const matchDept = dept === 'All' || t.dept === dept;
      const matchQuery = !q || t.name.toLowerCase().includes(q) || t.role.toLowerCase().includes(q) || t.dept.toLowerCase().includes(q);
      return matchDept && matchQuery;
    });
  }, [query, dept]);

  const openBio = (m: TeamMember) => {
    openDetailDrawer(
      <div style={{ padding: '28px 28px 60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <span className="font-mono-label" style={{ color: 'var(--moss)' }}>{m.dept}</span>
          <button type="button" onClick={closeDetailDrawer} className="font-mono-label" style={{ padding: '8px 14px', border: '1px solid var(--rule)', borderRadius: '8px' }}>Close</button>
        </div>
        <div style={{ width: '64px', height: '64px', borderRadius: '9999px', background: 'var(--moss)', color: 'var(--ivory)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: '18px', marginBottom: '18px' }}>
          {m.initials}
        </div>
        <h2 style={{ fontSize: '28px', fontWeight: 300, letterSpacing: '-0.02em', margin: '0 0 6px' }}>{m.name}</h2>
        <div className="font-mono-label" style={{ color: 'var(--umber)', marginBottom: '20px' }}>{m.role}</div>
        <p style={{ fontSize: '15.5px', color: 'var(--ink)', lineHeight: 1.75, margin: 0 }}>{m.bio}</p>
      </div>
    );
  };

  return (
    <div>
      {/* Dark Hero */}
      <section style={{ background: 'var(--obsidian)', color: 'var(--paper)', paddingTop: 'calc(var(--header-h) + 76px)', paddingBottom: 'clamp(64px,8vw,108px)' }}>
        <div className="ab-container">
          <div className="font-mono-label" style={{ color: 'rgba(245,244,239,0.68)', marginBottom: '16px' }}>About us</div>
          <h1 style={{ fontSize: 'clamp(34px,5.4vw,72px)', fontWeight: 300, letterSpacing: '-0.032em', lineHeight: 1.04, margin: '0 0 24px', maxWidth: '980px' }}>
            Unlocking the <span className="font-serif-it">4.2 million hectare</span> Eastern Afromontane restoration opportunity.
          </h1>
          <p style={{ fontSize: '17px', color: 'rgba(245,244,239,0.78)', maxWidth: '640px', lineHeight: 1.65, margin: 0 }}>
            Since 2012, African Bamboo has built the industrial technology, land stewardship systems, and cooperative networks turning highland bamboo into higher-value markets.
          </p>
        </div>
      </section>

      {/* 4 Countries Corridor Strip */}
      <section style={{ background: 'var(--linen)', padding: '32px 0', borderBottom: '1px solid var(--rule)' }}>
        <div className="ab-container grid-4" style={{ gap: '24px' }}>
          <div><div style={{ fontSize: '24px', fontWeight: 300 }}>Ethiopia (67%)</div><div className="font-mono-label" style={{ color: 'var(--umber)', marginTop: '4px' }}>4.2M ha native range</div></div>
          <div><div style={{ fontSize: '24px', fontWeight: 300 }}>Kenya</div><div className="font-mono-label" style={{ color: 'var(--umber)', marginTop: '4px' }}>Regional corridor</div></div>
          <div><div style={{ fontSize: '24px', fontWeight: 300 }}>Rwanda</div><div className="font-mono-label" style={{ color: 'var(--umber)', marginTop: '4px' }}>Regional corridor</div></div>
          <div><div style={{ fontSize: '24px', fontWeight: 300 }}>Tanzania</div><div className="font-mono-label" style={{ color: 'var(--umber)', marginTop: '4px' }}>Regional corridor</div></div>
        </div>
      </section>

      {/* Our Story (Verbatim 6 paragraphs + sticky metrics rail) */}
      <section data-reveal style={{ background: 'var(--paper)', padding: 'clamp(72px,8.5vw,116px) 0', borderBottom: '1px solid var(--rule)' }}>
        <div className="ab-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '48px', alignItems: 'start' }}>
          <div style={{ maxWidth: '280px' }}>
            <div className="font-mono-label" style={{ color: 'var(--umber)' }}>Our Story · Since 2012</div>
            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ paddingTop: '14px', borderTop: '1px solid var(--rule)' }}>
                <strong style={{ fontSize: '30px', fontWeight: 300, fontVariantNumeric: 'tabular-nums' }}>~8,000</strong>
                <div className="font-mono-label" style={{ color: 'var(--umber)', fontSize: '9.5px', marginTop: '2px' }}>Smallholder farmers</div>
              </div>
              <div style={{ paddingTop: '14px', borderTop: '1px solid var(--rule)' }}>
                <strong style={{ fontSize: '30px', fontWeight: 300, fontVariantNumeric: 'tabular-nums' }}>70</strong>
                <div className="font-mono-label" style={{ color: 'var(--umber)', fontSize: '9.5px', marginTop: '2px' }}>Cooperatives</div>
              </div>
              <div style={{ paddingTop: '14px', borderTop: '1px solid var(--rule)' }}>
                <strong style={{ fontSize: '30px', fontWeight: 300, fontVariantNumeric: 'tabular-nums' }}>400+</strong>
                <div className="font-mono-label" style={{ color: 'var(--umber)', fontSize: '9.5px', marginTop: '2px' }}>Women- &amp; youth-led MSMEs</div>
              </div>
              <div style={{ paddingTop: '14px', borderTop: '1px solid var(--rule)' }}>
                <strong style={{ fontSize: '30px', fontWeight: 300, fontVariantNumeric: 'tabular-nums' }}>4,500+</strong>
                <div className="font-mono-label" style={{ color: 'var(--umber)', fontSize: '9.5px', marginTop: '2px' }}>Jobs created (50% women)</div>
              </div>
              <VerticalCulmTimelinePlate style={{ marginTop: '18px' }} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', fontSize: '16.5px', color: 'rgba(20,21,18,0.88)', lineHeight: 1.76, maxWidth: '760px', gridColumn: 'span 2' }}>
            <p style={{ margin: 0 }}>Stretching across Ethiopia, Kenya, Rwanda, and Tanzania, the Afromontane Arc is one of the most underused natural resources in the world. Ethiopia alone holds 67% of it, a vast highland bamboo resource that has earned almost nothing for the communities who live right beside it.</p>
            <p style={{ margin: 0 }}>When we started African Bamboo in 2012, we saw that the problem was never the bamboo. What was missing was everything around it: the technology to turn it into something valuable, the systems to manage the land well, and the community infrastructure to do it at scale.</p>
            <p style={{ margin: 0 }}>So we set out to build those pieces, starting with the technology. We developed our own IP and manufacturing process to turn highland bamboo into high-performance structural materials that are stronger than tropical hardwood, pass European certification standards, and use 50% less energy than conventional alternatives. That commercial engine is what makes the rest of our work possible, because it creates real demand for the resource and lets our restoration and livelihood work pay for itself over time instead of depending on grants.</p>
            <p style={{ margin: 0 }}>At the same time, we went to work on the land. Through agroforestry, we help smallholder farmers bring native bamboo and indigenous trees back into their crop and livestock systems, restoring the Eastern Afromontane biodiversity hotspot one plot at a time. This rebuilds soil health, protects watersheds, and slows the degradation of the highlands. Even the leftovers have value, because the residue from managing bamboo becomes biochar-based biofertilizer instead of being burned, which turns a waste problem into healthier soil, better harvests, and a new source of income.</p>
            <p style={{ margin: 0 }}>Today, our work reaches about 8,000 smallholder farmers in 70 cooperatives across Oromia and Sidama, and half of them are women. More than 400 women- and youth-led businesses work at every step of our value chain, and together we have created over 4,500 jobs, half of them held by women.</p>
            <p style={{ margin: 0 }}>We’re now ready to grow beyond Ethiopia and across the Afromontane Arc. That means more hectares under active care, deeper ownership by the communities we work with, and long-term partners, including carbon buyers, who want to move at the speed this landscape deserves.</p>
          </div>
        </div>
      </section>

      {/* North to South Knowledge and Experience Exchange */}
      <section data-reveal style={{ background: 'var(--linen)', padding: 'clamp(68px,8vw,108px) 0', borderBottom: '1px solid var(--rule)' }}>
        <div className="ab-container grid-2" style={{ alignItems: 'start', gap: 'clamp(36px, 5vw, 72px)' }}>
          {/* Natural scrolling left column with unique sketch 04 + timeline + fine-line art (no sticky!) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--rule)', background: '#FAF8F1', boxShadow: '0 24px 56px -28px rgba(20,21,18,0.18)' }}>
              <img
                src="/images/sketches/04-afromontane-exchange.jpg"
                alt="Isometric ink sketch of two figures exchanging research notebooks and highland bamboo samples across a valley ridge"
                loading="lazy"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>

            <div style={{ borderTop: '1px solid var(--rule)' }}>
              {[
                ['2013', 'Pilot plant opened in Addis Ababa'],
                ['U. Hamburg', 'PhD thesis on East African bamboo (2020)'],
                ['UBC', 'Associate engineering on scrimber line'],
                ['Hochschule Rosenheim', 'Decking & wall cladding market research']
              ].map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '126px 1fr',
                    gap: '12px',
                    padding: '12px 0',
                    borderBottom: '1px solid var(--rule)',
                    alignItems: 'baseline'
                  }}
                >
                  <span className="font-mono-label" style={{ color: 'var(--moss)', fontSize: '9.5px' }}>{k}</span>
                  <span style={{ fontSize: '13.5px', color: 'var(--ink)' }}>{v}</span>
                </div>
              ))}
            </div>

            <p className="font-mono-label" style={{ color: 'var(--umber)', fontSize: '9px', margin: 0, lineHeight: 1.5 }}>
              Past intern spotlight cards (photo, university, year, quote) pending final archive assets.
            </p>
            <ResearchMeridianArcPlate style={{ marginTop: '6px' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="font-mono-label" style={{ color: 'var(--moss)' }}>North to South Knowledge and Experience Exchange</div>
            <h2 style={{ fontSize: 'clamp(28px,3.6vw,44px)', fontWeight: 300, letterSpacing: '-0.025em', margin: 0 }}>A decade of learning across borders.</h2>
            <p style={{ fontSize: '15px', color: 'var(--umber)', lineHeight: 1.7, margin: 0 }}>Our team has been shaped by more than a decade of learning across borders. It started with an exchange that brought young researchers from the Global North to work alongside us in Ethiopia, and it has grown into the experienced, global team that runs our projects today.</p>
            <p style={{ fontSize: '15px', color: 'var(--umber)', lineHeight: 1.7, margin: 0 }}>When we opened our pilot plant in Addis Ababa in 2013, we didn’t have all the answers. So, we did something unusual for a young Ethiopian company: we opened our doors to students and young researchers from universities in the Global North, and asked them to figure it out with us, side by side with our Ethiopian team, smallholder farmers, and local enterprises.</p>
            <div style={{ borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
              <div style={{ padding: '18px 0', borderBottom: '1px solid var(--rule)' }}>
                <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '4px' }}>University of Hamburg · PhD 2020</div>
                <h3 style={{ fontSize: '18px', fontWeight: 500, margin: '0 0 6px' }}>Goran Schmidt</h3>
                <p style={{ fontSize: '14px', color: 'var(--umber)', lineHeight: 1.6, margin: 0 }}>As a master’s student at the University of Hamburg, he spent his research testing Ethiopian highland bamboo: how strong it was, and how to turn it into a reliable raw material, and his work kept growing until it became a doctoral thesis in 2020 on industrialized bamboo in East Africa, and on the production process behind our scrimber composite.</p>
              </div>
              <div style={{ padding: '18px 0', borderBottom: '1px solid var(--rule)' }}>
                <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '4px' }}>University of British Columbia · Associate Engineer</div>
                <h3 style={{ fontSize: '18px', fontWeight: 500, margin: '0 0 6px' }}>Felix Böck</h3>
                <p style={{ fontSize: '14px', color: 'var(--umber)', lineHeight: 1.6, margin: 0 }}>Other researchers soon joined the exchange, including Felix Böck from the University of British Columbia, who worked with us as an associate engineer on manufacturing.</p>
              </div>
              <div style={{ padding: '18px 0' }}>
                <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '4px' }}>Germany · Market Research</div>
                <h3 style={{ fontSize: '18px', fontWeight: 500, margin: '0 0 6px' }}>Hochschule Rosenheim</h3>
                <p style={{ fontSize: '14px', color: 'var(--umber)', lineHeight: 1.6, margin: 0 }}>A team at Hochschule Rosenheim in Germany mapped out the market for bamboo decking and wall cladding.</p>
              </div>
            </div>
            <p style={{ fontSize: '15px', color: 'var(--ink)', lineHeight: 1.7, margin: 0 }}>The exchange went both ways: they brought research capacity and fresh eyes, and they left with hands-on experience of building a green industry from the ground up in Africa. And the work they did in those early years laid the groundwork for the technology we use today.</p>
          </div>
        </div>
      </section>

      {/* Team Directory */}
      <section data-reveal style={{ padding: 'clamp(68px,8vw,108px) 0', background: 'var(--paper)' }}>
        <div className="ab-container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', marginBottom: '28px' }}>
            <div>
              <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '10px' }}>Our team</div>
              <h2 style={{ fontSize: 'clamp(28px,3.6vw,44px)', fontWeight: 300, letterSpacing: '-0.03em', margin: 0 }}>
                {filteredTeam.length} of {SITE_CONTENT.team.length} named team members
              </h2>
            </div>
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search name, role, or team..."
              className="field-input"
              style={{ maxWidth: '300px' }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
            {depts.map(d => (
              <button
                key={d}
                type="button"
                onClick={() => setDept(d)}
                className="font-mono-label"
                style={{
                  padding: '7px 14px',
                  borderRadius: '9999px',
                  border: '1px solid var(--rule)',
                  background: dept === d ? 'var(--ink)' : 'transparent',
                  color: dept === d ? 'var(--paper)' : 'var(--ink)',
                  fontSize: '10px'
                }}
              >
                {d}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))', borderTop: '1px solid var(--rule)', borderLeft: '1px solid var(--rule)' }}>
            {filteredTeam.map(m => (
              <button
                key={m.name}
                type="button"
                onClick={() => openBio(m)}
                className="editorial-card"
                style={{
                  textAlign: 'left',
                  padding: '24px 20px',
                  borderRight: '1px solid var(--rule)',
                  borderBottom: '1px solid var(--rule)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}
              >
                <div style={{ width: '42px', height: '42px', borderRadius: '9999px', background: 'var(--linen)', color: 'var(--moss)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: '12px', marginBottom: '8px' }}>
                  {m.initials}
                </div>
                <div style={{ fontSize: '16px', fontWeight: 500 }}>{m.name}</div>
                <div style={{ fontSize: '13px', color: 'var(--umber)' }}>{m.role}</div>
                <div className="font-mono-label" style={{ fontSize: '9px', color: 'var(--moss)', marginTop: '6px' }}>{m.dept} · Read bio →</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Support Team */}
      <section data-reveal style={{ padding: 'clamp(56px,7vw,88px) 0', background: 'var(--linen)', borderTop: '1px solid var(--rule)' }}>
        <div className="ab-container">
          <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '10px' }}>Support team</div>
          <h2 style={{ fontSize: 'clamp(26px,3vw,36px)', fontWeight: 300, letterSpacing: '-0.02em', margin: '0 0 24px' }}>
            Essential operations across our sites
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {SITE_CONTENT.supportTeam.map(name => (
              <span key={name} style={{ padding: '10px 16px', borderRadius: '9999px', background: 'var(--paper)', border: '1px solid var(--rule)', fontSize: '14px' }}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Advisors */}
      <section data-reveal style={{ padding: 'clamp(64px,8vw,100px) 0', background: 'var(--paper)', borderTop: '1px solid var(--rule)' }}>
        <div className="ab-container">
          <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '10px' }}>Advisors</div>
          <h2 style={{ fontSize: 'clamp(26px,3.2vw,40px)', fontWeight: 300, letterSpacing: '-0.025em', margin: '0 0 32px' }}>
            {SITE_CONTENT.advisors.length} strategic advisors
          </h2>
          <div className="grid-4" style={{ gap: '20px' }}>
            {SITE_CONTENT.advisors.map(a => (
              <div
                key={a.name}
                style={{
                  padding: '28px 24px',
                  border: '1px solid var(--rule)',
                  borderRadius: '14px',
                  background: 'var(--ivory)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div className="font-mono-label" style={{ color: 'var(--moss)', fontSize: '9px' }}>{a.tag}</div>
                <h3 style={{ fontSize: '20px', fontWeight: 500, margin: 0, lineHeight: 1.25 }}>{a.name}</h3>
                <p style={{ fontSize: '13.5px', color: 'var(--umber)', lineHeight: 1.65, margin: 0 }}>{a.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </div>
  );
}
