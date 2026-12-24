/* Small data drawings for the ruled cards. Each one is drawn from the
   figure it sits beside, never from an invented value. */

/**
 * A grid of dots, one per unit. `filled` dots are inked, the rest outlined:
 * 70 dots for 70 cooperatives, or half of them inked for "50% women".
 */
export function DotGrid({
  count,
  filled = count,
  cols = 14,
  className = "",
}: {
  count: number;
  filled?: number;
  cols?: number;
  className?: string;
}) {
  const gap = 10;
  const r = 3.1;
  const rows = Math.ceil(count / cols);
  const w = (cols - 1) * gap + r * 2 + 2;
  const h = (rows - 1) * gap + r * 2 + 2;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${w} ${h}`} className={`block h-auto w-full max-w-[16rem] ${className}`}>
      {Array.from({ length: count }, (_, i) => {
        const cx = (i % cols) * gap + r + 1;
        const cy = Math.floor(i / cols) * gap + r + 1;
        const on = i < filled;
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            className={on ? "fill-current" : "fill-none stroke-current"}
            strokeWidth={on ? 0 : 0.9}
            opacity={on ? 1 : 0.45}
          />
        );
      })}
    </svg>
  );
}

/** "−50%" → 0.5, "+50%" → 1.5, "2× standard" → 2. The industrial standard is 1. */
export function ratioOf(value: string) {
  const v = value.replace("−", "-").trim();
  const x = v.match(/^([\d.]+)\s*×/);
  if (x) return Number(x[1]);
  const p = v.match(/^([+-])\s*([\d.]+)\s*%/);
  if (p) return 1 + (p[1] === "-" ? -1 : 1) * (Number(p[2]) / 100);
  return null;
}

/**
 * Two bars on one scale: the industrial standard, outlined, and our
 * process, filled. Drawn from the benchmark's own value.
 */
export function Scale({ value, max = 2 }: { value: string; max?: number }) {
  const ratio = ratioOf(value);
  if (ratio == null) return null;
  const pct = (n: number) => `${Math.min(100, (n / max) * 100)}%`;
  return (
    <div aria-hidden="true" className="mt-6 space-y-2.5">
      <div className="flex items-center gap-3">
        <span className="t-small w-20 shrink-0 text-mute">Standard</span>
        <span className="relative h-2.5 flex-1">
          <span className="absolute inset-y-0 left-0 rounded-full border border-current opacity-60" style={{ width: pct(1) }} />
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="t-small w-20 shrink-0 text-mute">Ours</span>
        <span className="relative h-2.5 flex-1">
          <span className="absolute inset-y-0 left-0 rounded-full bg-current" style={{ width: pct(ratio) }} />
        </span>
      </div>
    </div>
  );
}
