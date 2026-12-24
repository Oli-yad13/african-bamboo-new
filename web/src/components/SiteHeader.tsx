'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandLogoMark, BrandWordmark } from './BrandLogo';
import { useSite } from './SiteProvider';

const HERO_ROUTES = ['/', '/our-approach', '/about-us', '/cop-32'];

export function SiteHeader() {
  const pathname = usePathname();
  const { announcementDismissed, dismissAnnouncement } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isCop32 = pathname === '/cop-32';
  const hasHeroHeader =
    HERO_ROUTES.includes(pathname) || pathname.startsWith('/solutions/');
  const isHome = pathname === '/';

  useEffect(() => {
    document.body.dataset.theme = isCop32 ? 'dark' : 'light';
  }, [isCop32]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const overHero = hasHeroHeader && !scrolled;
  const headerClass = [
    overHero ? 'over-hero' : '',
    scrolled ? 'scrolled' : '',
    isCop32 ? 'dark-surface' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header id="site-header" className={headerClass}>
        {isHome && !announcementDismissed && (
          <div id="top-announcement">
            <div className="ab-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', paddingTop: '9px', paddingBottom: '9px' }}>
              <span className="font-mono-label" style={{ fontSize: '10px', opacity: 0.92 }}>
                COP 32 · Addis Ababa · 8 November 2027 — Bamboo Cloud Pavilion
              </span>
              <Link href="/cop-32" className="font-mono-label" style={{ fontSize: '10px', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                Join the Pavilion →
              </Link>
              <button
                type="button"
                onClick={dismissAnnouncement}
                aria-label="Dismiss announcement"
                style={{ fontSize: '15px', lineHeight: 1, opacity: 0.72, padding: '0 4px' }}
              >
                ×
              </button>
            </div>
          </div>
        )}

        <div className="header-inner ab-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 'var(--header-h)', gap: '16px' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexShrink: 0 }} aria-label="African Bamboo Home">
            <BrandLogoMark inverted={overHero || isCop32} size={32} />
            <span className="brand-wordmark-desktop">
              <BrandWordmark size={17} />
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link href="/our-approach" className={`nav-link${pathname === '/our-approach' ? ' active' : ''}`}>Our Approach</Link>
            <div className="nav-dropdown-wrap">
              <Link href="/solutions/1" className={`nav-link${pathname.startsWith('/solutions') ? ' active' : ''}`}>Solutions ▾</Link>
              <div className="nav-dropdown">
                <Link href="/solutions/1">01 · Community-Led Agroforestry</Link>
                <Link href="/solutions/2">02 · Bio-waste to Healthy Soils</Link>
                <Link href="/solutions/3">03 · Bio-composite Manufacturing</Link>
              </div>
            </div>
            <Link href="/our-projects" className={`nav-link${pathname === '/our-projects' ? ' active' : ''}`}>Projects</Link>
            <Link href="/about-us" className={`nav-link${pathname === '/about-us' ? ' active' : ''}`}>About</Link>
            <Link href="/insights" className={`nav-link${pathname === '/insights' ? ' active' : ''}`}>Insights</Link>
            <Link href="/cop-32" className={`nav-link${pathname === '/cop-32' ? ' active' : ''}`}>COP 32</Link>
            <Link href="/contact-us" className="btn-header-cta">Contact us</Link>
          </nav>

          <button
            type="button"
            className="mobile-menu-btn font-mono-label"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={mobileOpen ? 'open' : ''} aria-hidden={!mobileOpen}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" onClick={() => setMobileOpen(false)} style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <BrandLogoMark inverted size={32} />
            <BrandWordmark size={17} />
          </Link>
          <button type="button" onClick={() => setMobileOpen(false)} className="font-mono-label" style={{ padding: '8px 14px', border: '1px solid rgba(245,244,239,0.28)', borderRadius: '8px' }}>
            Close
          </button>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '18px', margin: '36px 0' }} aria-label="Mobile navigation">
          <Link href="/" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="/our-approach" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Our Approach</Link>
          <Link href="/solutions/1" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>01 · Agroforestry</Link>
          <Link href="/solutions/2" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>02 · Biofertilizer</Link>
          <Link href="/solutions/3" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>03 · Bio-composites</Link>
          <Link href="/our-projects" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Our Projects</Link>
          <Link href="/about-us" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>About Us</Link>
          <Link href="/insights" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Insights</Link>
          <Link href="/cop-32" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>COP 32</Link>
          <Link href="/contact-us" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Contact Us</Link>
        </nav>

        <div className="font-mono-label" style={{ opacity: 0.5 }}>
          Addis Ababa, Ethiopia · Netherlands
        </div>
      </div>
    </>
  );
}
