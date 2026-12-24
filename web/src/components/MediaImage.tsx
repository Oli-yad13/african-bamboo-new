'use client';

import React, { useState, useEffect } from 'react';
import { useSite } from './SiteProvider';

interface MediaImageProps {
  slotKey: string;
  eager?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function MediaImage({ slotKey, eager = false, className = 'doc-photo', style }: MediaImageProps) {
  const { mediaSlots } = useSite();
  const slot = mediaSlots[slotKey] || mediaSlots.hero_01;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [slot?.url]);

  if (!slot || failed) {
    return (
      <div className="photo-fallback-plate" style={style}>
        <span style={{ opacity: 0.65, marginBottom: '4px' }}>African Bamboo Archive</span>
        <span style={{ fontSize: '11px', lineHeight: 1.3 }}>{slot?.label || 'Field Photo'}</span>
      </div>
    );
  }

  return (
    <img
      src={slot.url}
      alt={slot.alt || slot.label}
      data-slot={slotKey}
      className={className}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
