"use client";

import type { ElementType } from "react";
import { useOnce } from "./useOnce";

/**
 * A heading whose words rise out of a mask once, on enter. The text is real
 * text for readers and search; the masks are presentational.
 * `immediate` plays once on load in pure CSS (page intros), so the first
 * paint never waits for script.
 */
export function Reveal({
  as: Tag = "h2",
  children,
  className = "",
  id,
  immediate,
}: {
  as?: ElementType;
  children: string;
  className?: string;
  id?: string;
  immediate?: boolean;
}) {
  const [ref, state] = useOnce<HTMLElement>();
  const words = children.split(/\s+/).filter(Boolean);
  return (
    <Tag ref={immediate ? undefined : ref} id={id} data-reveal={immediate ? "intro" : state} className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className="reveal-line" style={{ "--i": i } as React.CSSProperties}>
              <span>{w}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
