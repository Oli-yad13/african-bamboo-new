export function BrandLogoMark({ inverted = false, size = 34 }: { inverted?: boolean; size?: number }) {
  const bg = inverted ? '#F5F4EF' : '#071A36';
  const fg = inverted ? '#071A36' : '#F5F4EF';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="7" fill={bg} />
      <polygon points="9,0 19,0 24.5,18 14.5,21" fill={fg} />
      <polygon points="15.2,23.5 25.2,20.5 34.4,50 24.4,53" fill={fg} />
      <polygon points="25.1,55.5 35.1,52.5 38.4,64 28.4,64" fill={fg} />
      <path d="M33.5,47.5 C31.5,33.5 38.5,20 53,13 C52,27.5 45.5,39.5 33.5,47.5 Z" fill={fg} />
    </svg>
  );
}

export function BrandWordmark({ size = 18 }: { size?: number }) {
  return (
    <span
      style={{
        fontFamily: 'var(--font-brand)',
        fontSize: `${size}px`,
        lineHeight: 0.92,
        display: 'flex',
        flexDirection: 'column',
        letterSpacing: '-0.02em'
      }}
    >
      <strong style={{ fontWeight: 800 }}>African</strong>
      <span style={{ fontWeight: 300 }}>Bamboo</span>
    </span>
  );
}
