"use client";

import { Children, cloneElement, isValidElement, type ElementType, type ReactElement, type ReactNode } from "react";
import { useOnce } from "./useOnce";

/** A group whose direct children rise in, one after another, once. */
export function Rise({
  as: Tag = "div",
  children,
  className = "",
  ...rest
}: { as?: ElementType; children: ReactNode; className?: string } & Record<string, unknown>) {
  const [ref, state] = useOnce<HTMLElement>();
  let i = 0;
  const kids = Children.map(children, (c) => {
    if (!isValidElement(c)) return c;
    const el = c as ReactElement<{ style?: React.CSSProperties }>;
    return cloneElement(el, { style: { ...(el.props.style ?? {}), "--i": i++ } as React.CSSProperties });
  });
  return (
    <Tag ref={ref} data-rise={state} className={className} {...rest}>
      {kids}
    </Tag>
  );
}
