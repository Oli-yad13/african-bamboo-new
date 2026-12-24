'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { BrandLogoMark, BrandWordmark } from './BrandLogo';
import { useSite } from './SiteProvider';

export function SiteFooter() {
  const { openMediaDrawer } = useSite();
  const pathname = usePathname();
  const isDarkPage = pathname === '/cop-32';

  return (
    <footer
      id="site-footer"
      style={{
        background: '#0F140E',
        color: 'var(--paper)',
        padding: '0 0 42px',
        position: 'relative',
        zIndex: 2
      }}
    >
      {/* Mathematically exact top crop (2000x378 of 2000x686); dark-theme blend on /cop-32 avoids harsh white band */}
      <div
        aria-label="African Bamboo"
        style={{
          width: '100%',
          aspectRatio: '2000 / 378',
          background: isDarkPage ? '#0F140E' : '#F5F4EF',
          lineHeight: 0,
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        <img
          src="/images/footer-bamboo-banner.jpg"
          alt="Highland bamboo grove rising from the footer spelling African Bamboo in negative space"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            filter: isDarkPage ? 'brightness(0.86) contrast(1.06)' : undefined
          }}
        />
        {isDarkPage && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, #0E110E 0%, rgba(14,17,14,0.35) 36%, rgba(15,20,14,0) 70%, #0F140E 100%)',
              pointerEvents: 'none'
            }}
          />
        )}
      </div>

      <div className="ab-container" style={{ paddingTop: '52px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))',
            gap: '40px',
            paddingBottom: '56px',
            borderBottom: '1px solid rgba(245,244,239,0.12)'
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <BrandLogoMark inverted size={32} />
              <BrandWordmark size={17} />
            </div>
            <p style={{ fontSize: '13.5px', color: 'rgba(245,244,239,0.72)', lineHeight: 1.6, maxWidth: '280px', margin: '0 0 12px' }}>
              Building nature-based economies that create higher-value markets.
            </p>
            <p className="font-mono-label" style={{ color: 'rgba(245,244,239,0.48)', margin: 0, fontSize: '10px' }}>
              Addis Ababa, Ethiopia · [CONTACT EMAIL]
            </p>
          </div>

          <div>
            <div className="font-mono-label" style={{ color: 'rgba(245,244,239,0.42)', marginBottom: '16px', fontSize: '10px' }}>About</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: 'rgba(245,244,239,0.82)' }}>
              <li><Link href="/about-us">About us</Link></li>
              <li><Link href="/our-approach">Our approach</Link></li>
              <li><Link href="/our-projects">Our projects</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-mono-label" style={{ color: 'rgba(245,244,239,0.42)', marginBottom: '16px', fontSize: '10px' }}>Our solutions</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: 'rgba(245,244,239,0.82)' }}>
              <li><Link href="/solutions/1">Community-Led Agroforestry</Link></li>
              <li><Link href="/solutions/2">Bio-waste to Healthy Soils</Link></li>
              <li><Link href="/solutions/3">Bio-composite Manufacturing</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-mono-label" style={{ color: 'rgba(245,244,239,0.42)', marginBottom: '16px', fontSize: '10px' }}>Explore</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: 'rgba(245,244,239,0.82)' }}>
              <li><Link href="/insights">Insights</Link></li>
              <li><Link href="/cop-32">COP 32</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-mono-label" style={{ color: 'rgba(245,244,239,0.42)', marginBottom: '16px', fontSize: '10px' }}>Connect</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: 'rgba(245,244,239,0.82)' }}>
              <li><Link href="/contact-us">Contact us</Link></li>
              <li><a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
              <li>
                <button
                  type="button"
                  onClick={openMediaDrawer}
                  style={{ padding: 0, fontSize: '12px', color: 'rgba(245,244,239,0.52)', textDecoration: 'underline', textUnderlineOffset: '4px' }}
                >
                  Media slots
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '12px',
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(245,244,239,0.46)'
          }}
        >
          <span>© 2026 African Bamboo</span>
          <span>Eastern Afromontane Arc · Ethiopia · Netherlands</span>
        </div>
      </div>
    </footer>
  );
}
