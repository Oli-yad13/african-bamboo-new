/** The curved pen arrow from the drawings, pointing up at what a note describes. */
export function HandArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" fill="none" aria-hidden="true" className={className}>
      <path
        d="M44 34c-9 1.5-19-1-25.5-7.5C13 21 10.6 14 10.4 6.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4.6 12.2 10.3 5l5.6 7.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
