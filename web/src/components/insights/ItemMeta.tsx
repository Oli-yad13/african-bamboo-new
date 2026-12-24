import type { HubItem } from "@/content/insights";
import { ToConfirm } from "@/components/ui";

/** Date and type of a knowledge-hub item; the bracketed format where it adds something. */
export function ItemMeta({ item, className = "" }: { item: HubItem; className?: string }) {
  return (
    <p className={`t-small flex flex-wrap items-center gap-x-3 gap-y-2 text-mute ${className}`}>
      {item.date ? <span>{item.date}</span> : <ToConfirm />}
      <span aria-hidden="true" className="h-3 w-px bg-rule" />
      <span className="font-medium text-night">{item.type}</span>
      {item.format && item.format !== item.type ? <span>· {item.format}</span> : null}
    </p>
  );
}
