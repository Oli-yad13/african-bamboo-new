'use client';

import React, { useState } from 'react';
import { HeroBambooBurst } from './HeroBambooBurst';

/**
 * The 3 white cylindrical bamboo stems stay 100% still by default.
 * On hover, they gently sway like real highland bamboo catching a calm breeze
 * (pivoting cleanly from their hidden base behind the folder tab — zero glitch).
 */
export function HeroBambooParallax() {
  const [swaying, setSwaying] = useState(false);

  return (
    <div
      className={`ab-bamboo-wind${swaying ? ' is-swaying' : ''}`}
      onMouseEnter={() => setSwaying(true)}
      onMouseLeave={() => setSwaying(false)}
      style={{
        pointerEvents: 'auto',
        transformOrigin: '50% 100%',
        cursor: 'default'
      }}
    >
      <HeroBambooBurst />
    </div>
  );
}
