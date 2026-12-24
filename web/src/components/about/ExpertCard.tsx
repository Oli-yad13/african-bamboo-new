import type { Person } from "@/content/about";
import { Pic } from "@/components/ui";
import { Monogram } from "./Monogram";

/** A key expert: name and role, opening to the bio. A native disclosure. */
export function ExpertCard({ person }: { person: Person }) {
  return (
    <details className="card group">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-4 rounded-[var(--radius-card)] p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
        {person.photo ? (
          <span className="relative size-14 shrink-0 overflow-hidden rounded-full">
            <Pic img={person.photo} sizes="3.5rem" alt="" />
          </span>
        ) : (
          <Monogram name={person.name} className="size-14 rounded-full text-[1.35rem]" />
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-medium leading-snug">{person.name}</span>
          <span className="t-small mt-0.5 block text-mute">{person.role}</span>
        </span>
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full text-sky-deep shadow-[inset_0_0_0_1px_var(--rule)] transition-transform duration-300 group-open:rotate-45"
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M8 3v10M3 8h10" />
          </svg>
        </span>
      </summary>
      <p className="px-4 pb-5 text-[0.98rem] leading-relaxed text-mute sm:px-5 sm:pl-[5.75rem]">{person.bio}</p>
    </details>
  );
}
