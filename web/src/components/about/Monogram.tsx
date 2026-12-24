import { initials } from "@/content/about";

/** A quiet stand-in where the team's photo is still to come. */
export function Monogram({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center bg-mist font-display font-light tracking-[-0.04em] text-mute shadow-[inset_0_0_0_1px_var(--rule)] ${className}`}
    >
      {initials(name)}
    </span>
  );
}
