/**
 * What a pledge pays for, in the order the pavilion needs it: three things
 * before COP32, one during it, one after. A ruled line runs through them with
 * a node at each item; each stretch of the build is bracketed in the pen.
 */
export type Phase = {
  title: string;
  tone: "blue" | "red" | "orange";
  items: { name: string; note?: React.ReactNode }[];
};

export function FundedTimeline({ phases }: { phases: Phase[] }) {
  let n = 0;
  const total = phases.reduce((s, p) => s + p.items.length, 0);
  return (
    <div className="cop-timeline" style={{ "--cop-cols": total } as React.CSSProperties}>
      {phases.map((p) => {
        const start = n + 1;
        n += p.items.length;
        return (
          <section
            key={p.title}
            className="cop-phase"
            style={{ "--span": p.items.length } as React.CSSProperties}
            aria-label={p.title}
          >
            <p className="cop-phase-label note" data-tone={p.tone}>
              {p.title}
            </p>
            <ol start={start} className="cop-phase-items">
              {p.items.map((it, i) => (
                <li key={it.name} className="cop-item">
                  <span aria-hidden="true" className="cop-node" />
                  <span aria-hidden="true" className="cop-index">
                    {start + i}
                  </span>
                  <span className="t-h3 block max-w-[14ch] font-normal">{it.name}</span>
                  {it.note && <span className="t-small mt-3 block text-mute">{it.note}</span>}
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
