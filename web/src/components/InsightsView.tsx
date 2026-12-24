'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { SITE_CONTENT, type ArticleItem } from '@/lib/content';
import { useSite } from './SiteProvider';
import { ClosingCTA } from './ClosingCTA';

export function InsightsView() {
  const { openDetailDrawer, closeDetailDrawer } = useSite();
  const [articleType, setArticleType] = useState('All');
  const [pressQuery, setPressQuery] = useState('');

  const articleTypes = useMemo(() => ['All', ...Array.from(new Set(SITE_CONTENT.articles.map(a => a.type)))], []);
  const filteredArticles = useMemo(
    () => articleType === 'All' ? SITE_CONTENT.articles : SITE_CONTENT.articles.filter(a => a.type === articleType),
    [articleType]
  );

  const filteredNews = useMemo(() => {
    const q = pressQuery.trim().toLowerCase();
    return SITE_CONTENT.news.filter(n => !q || n.outlet.toLowerCase().includes(q) || n.title.toLowerCase().includes(q));
  }, [pressQuery]);

  const openArticle = (a: ArticleItem) => {
    openDetailDrawer(
      <div style={{ padding: '28px 28px 60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <span className="font-mono-label" style={{ color: 'var(--moss)' }}>{a.type} · {a.date}</span>
          <button type="button" onClick={closeDetailDrawer} className="font-mono-label" style={{ padding: '8px 14px', border: '1px solid var(--rule)', borderRadius: '8px' }}>Close</button>
        </div>
        <h2 style={{ fontSize: '26px', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 16px' }}>{a.title}</h2>
        <p style={{ fontSize: '15.5px', color: 'var(--umber)', lineHeight: 1.75, margin: '0 0 24px' }}>{a.summary}</p>
        <Link href={`/solutions/${a.solutionId}`} onClick={closeDetailDrawer} className="btn-dark">Related solution →</Link>
      </div>
    );
  };

  return (
    <div style={{ paddingTop: 'calc(var(--header-h) + 28px)' }}>
      <section style={{ padding: 'clamp(48px,7vw,92px) 0', background: 'var(--paper)', borderBottom: '1px solid var(--rule)' }}>
        <div className="ab-container">
          <div className="font-mono-label" style={{ color: 'var(--moss)', marginBottom: '14px' }}>Insights &amp; press</div>
          <h1 style={{ fontSize: 'clamp(34px,5vw,66px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.05, margin: '0 0 20px', maxWidth: '900px' }}>
            Knowledge hub &amp; <span className="font-serif-it">press archive</span>.
          </h1>
          <p style={{ fontSize: '17px', color: 'var(--umber)', maxWidth: '680px', lineHeight: 1.65, margin: 0 }}>
            Field briefings, research notes, and {SITE_CONTENT.news.length} press mentions covering African Bamboo.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section style={{ padding: 'clamp(64px,8vw,100px) 0', background: 'var(--paper)' }}>
        <div className="ab-container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', marginBottom: '28px' }}>
            <h2 style={{ fontSize: 'clamp(26px,3.2vw,40px)', fontWeight: 300, letterSpacing: '-0.025em', margin: 0 }}>
              Featured articles ({SITE_CONTENT.articles.length})
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {articleTypes.map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setArticleType(t)}
                  className="font-mono-label"
                  style={{
                    padding: '7px 14px',
                    borderRadius: '9999px',
                    border: '1px solid var(--rule)',
                    background: articleType === t ? 'var(--ink)' : 'transparent',
                    color: articleType === t ? 'var(--paper)' : 'var(--ink)',
                    fontSize: '10px'
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3" style={{ borderTop: '1px solid var(--rule)', borderLeft: '1px solid var(--rule)' }}>
            {filteredArticles.map(a => (
              <button
                key={a.title}
                type="button"
                onClick={() => openArticle(a)}
                style={{
                  textAlign: 'left',
                  padding: '28px 24px',
                  borderRight: '1px solid var(--rule)',
                  borderBottom: '1px solid var(--rule)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div className="font-mono-label" style={{ color: 'var(--moss)', fontSize: '9.5px' }}>{a.type} · {a.date}</div>
                <h3 style={{ fontSize: '20px', fontWeight: 400, letterSpacing: '-0.015em', lineHeight: 1.25, margin: 0 }}>{a.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--umber)', lineHeight: 1.6, margin: 0, flex: 1 }}>{a.summary}</p>
                <span className="font-mono-label" style={{ fontSize: '10px', textDecoration: 'underline', textUnderlineOffset: '4px' }}>Read briefing →</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Press Archive */}
      <section style={{ padding: 'clamp(64px,8vw,100px) 0', background: 'var(--linen)', borderTop: '1px solid var(--rule)' }}>
        <div className="ab-container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: 'clamp(26px,3.2vw,40px)', fontWeight: 300, letterSpacing: '-0.025em', margin: 0 }}>
              Press archive ({filteredNews.length})
            </h2>
            <input
              type="search"
              value={pressQuery}
              onChange={e => setPressQuery(e.target.value)}
              placeholder="Filter by outlet or title..."
              className="field-input"
              style={{ maxWidth: '300px', background: 'var(--paper)' }}
            />
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="press-table">
              <thead>
                <tr>
                  <th>Outlet</th>
                  <th>Headline</th>
                  <th>Date</th>
                  <th>Link</th>
                </tr>
              </thead>
              <tbody>
                {filteredNews.map((n, idx) => (
                  <tr key={`${n.outlet}-${idx}`}>
                    <td style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{n.outlet}</td>
                    <td>{n.title}</td>
                    <td className="font-mono-label" style={{ fontSize: '10px', color: 'var(--umber)', whiteSpace: 'nowrap' }}>{n.date}</td>
                    <td className="font-mono-label" style={{ fontSize: '10px', whiteSpace: 'nowrap' }}>
                      {n.url ? (
                        <a href={n.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                          Open ↗
                        </a>
                      ) : (
                        <span style={{ color: 'var(--umber)' }}>Archived</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </div>
  );
}
