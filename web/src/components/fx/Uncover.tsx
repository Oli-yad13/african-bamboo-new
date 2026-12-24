"use client";

import { useOnce } from "./useOnce";

/** A photo frame that opens from a smaller window once, with the image settling inside. */
export function Uncover({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [ref, state] = useOnce<HTMLDivElement>({ margin: "0px 0px -8% 0px" });
  return (
    <div ref={ref} data-uncover={state} className={`photo relative ${className}`}>
      {children}
    </div>
  );
}
