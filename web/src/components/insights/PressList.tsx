import type { PressItem } from "@/content/insights";
import { ToConfirm } from "@/components/ui";

/**
 * Press, as a typographic list: outlet, title, date. An entry links out only
 * where the article was found on the outlet's site; otherwise it is plain text.
 */
export function PressList({ items }: { items: PressItem[] }) {
  return (
    <ul className="border-t border-rule">
      {items.map((p, i) => {
        const title = p.title ?? <ToConfirm />;
        return (
          <li
            key={`${p.outlet}-${i}`}
            className="grid gap-x-8 gap-y-1.5 border-b border-rule py-6 sm:grid-cols-[minmax(9rem,12rem)_1fr_auto] sm:items-baseline"
          >
            <span className="t-small font-medium text-sky-deep">{p.outlet}</span>
            <span className="font-display text-[clamp(1.15rem,1.5vw,1.4rem)] leading-snug tracking-[-0.015em] text-pretty">
              {p.href && p.title ? (
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="link">
                  {title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                title
              )}
            </span>
            <span className="t-small text-mute tabular-nums sm:text-right">{p.date ?? <ToConfirm />}</span>
          </li>
        );
      })}
    </ul>
  );
}
