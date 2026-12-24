import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SiteProvider } from '@/components/SiteProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ScrollChoreography } from '@/components/ScrollChoreography';
import { PageTransition } from '@/components/PageTransition';
import { BambooScrollThread } from '@/components/BambooScrollThread';
import { SmoothScroll } from '@/components/SmoothScroll';

export const metadata: Metadata = {
  title: {
    default: 'African Bamboo — Nature-Based Economies in the Eastern Afromontane Arc',
    template: '%s — African Bamboo'
  },
  description:
    'Building nature-based economies that create higher-value markets across the Eastern Afromontane Arc through regenerative agroforestry, forest-residue-based biofertilizer, and bio-composites.',
  openGraph: {
    type: 'website',
    title: 'African Bamboo — Nature-Based Economies in the Eastern Afromontane Arc',
    description:
      'Regenerative agroforestry, forest-residue-based biofertilizer, and industrial bio-composite manufacturing across the Eastern Afromontane Arc.'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'African Bamboo — Nature-Based Economies',
    description: 'Building nature-based economies that create higher-value markets in the Eastern Afromontane Arc.'
  }
};

export const viewport: Viewport = {
  themeColor: '#071A36'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=Nunito:wght@300;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#app-root" className="skip-link">Skip to content</a>
        <SiteProvider>
          <ScrollChoreography />
          <SmoothScroll />
          <BambooScrollThread />
          <SiteHeader />
          <main id="app-root">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
        </SiteProvider>
      </body>
    </html>
  );
}
