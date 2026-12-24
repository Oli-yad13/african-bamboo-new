'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

/**
 * Tactile cotton-paper page transition: subtle 360ms crossfade + gentle
 * 10px upward drift whenever navigating between routes.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="ab-page-turn">
      {children}
    </div>
  );
}
