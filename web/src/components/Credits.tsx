import Link from "next/link";
import { projects } from "@/content/site";
import { placeCase } from "@/content/format";

/* The two kinds of credit the projects issue, built only from the project
   records. Registry IDs and volumes wait for the client. */
const certs = [
  { project: 1, kind: "Forest carbon", note: "Afforestation, reforestation and revegetation" },
  { project: 2, kind: "Durable carbon removal", note: "Biochar returned to farm soils" },
];

/** A rubber stamp, inked by hand: the mark that closes a field record. */
function Stamp({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <defs>
        <path id="stamp-ring" d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0" />
      </defs>
      <g fill="none" stroke="currentColor">
        <path d="M60 8.5c28.6.4 51.6 23.2 51.2 51.8-.4 28.4-23.6 51.4-52 51.1C30.7 111 8.6 88 8.9 59.6 9.2 31 32 8.1 60 8.5Z" strokeWidth="2.6" />
        <path d="M60 25.5c19.4.2 34.8 15.6 34.6 34.9C94.4 79.4 79 94.7 59.8 94.5 40.6 94.3 25.3 78.8 25.5 59.6 25.7 40.6 41 25.3 60 25.5Z" strokeWidth="1.4" />
      </g>
      <text fill="currentColor" className="font-mono" fontSize="9.4" letterSpacing="2.2">
        <textPath href="#stamp-ring">AFRICAN BAMBOO · ETHIOPIA · AFRICAN BAMBOO · ETHIOPIA ·</textPath>
      </text>
      <path
        d="M44 61.5c4.2 3.4 7.6 7.6 10.4 12.4 6.4-12.6 13.8-22.8 22.6-31"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * The credits as their certificates: what a buyer actually receives, read
 * like a ledger entry, with the fields still to come shown as such.
 */
export function Credits() {
  return (
    <ul className="grid gap-[clamp(1.25rem,2.5vw,2rem)] lg:grid-cols-2">
      {certs.map((c, i) => {
        const p = projects.find((x) => x.id === c.project)!;
        const chips = p.chips.map((chip) => {
          const [k, ...rest] = chip.split(":");
          return [k.trim(), rest.join(":").trim()] as [string, string];
        });
        const rows: [string, React.ReactNode][] = [
          ["Location", placeCase(p.location)],
          ["Standard", p.registry],
          ...chips.filter(([k]) => k !== "Standard"),
          ["Registry ID", <span key="id" className="pending">to confirm</span>],
          ["Issued volume", <span key="vol" className="pending">to confirm</span>],
        ];
        return (
          <li
            key={c.kind}
            className={`on-paper relative self-start overflow-hidden rounded-[1.125rem] bg-paper text-ink shadow-[0_24px_48px_-24px_rgb(0_0_0/0.5)] ${
              i ? "lg:mt-12 lg:rotate-[0.6deg]" : "lg:-rotate-[0.5deg]"
            }`}
          >
            {/* The stub, torn along its perforation. */}
            <div className="flex items-baseline justify-between gap-4 border-b-2 border-dashed border-ink/20 px-6 py-4">
              <p className="note shrink-0 text-[var(--pen-blue)]">{c.kind}</p>
              <p className="text-right font-mono text-[0.78rem] text-mute">{p.registry}</p>
            </div>
            <div className="relative px-6 pt-5 pb-6">
              <p className="serif pr-24 text-[clamp(1.5rem,2.2vw,2rem)] leading-tight sm:pr-28">{p.title}</p>
              <p className="t-small mt-1 pr-24 text-mute sm:pr-28">{c.note}</p>
              <dl className="mt-5 font-mono text-[0.82rem]">
                {rows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-x-3 sm:grid-cols-[8.5rem_1fr] border-t border-ink/10 py-2">
                    <dt className="text-mute">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
                <Link href="/contact-us?role=Carbon%20buyer" className="link inline-flex min-h-11 items-center">
                  Ask about these credits
                </Link>
                <Link href={`/our-projects#project-${p.id}`} className="link inline-flex min-h-11 items-center">
                  Project record
                </Link>
              </p>
              <Stamp className="pointer-events-none absolute top-3 right-3 w-[5.25rem] rotate-[-14deg] text-[var(--pen-red)] opacity-75 sm:w-28" />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
