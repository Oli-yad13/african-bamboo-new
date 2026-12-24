import Link from "next/link";
import type { Solution } from "@/content/site";
import { Pic } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { Uncover } from "@/components/fx/Uncover";

/** The two other solutions: a wide one and a tall one, offset. */
export function OtherSolutions({ others }: { others: Solution[] }) {
  return (
    <section aria-labelledby="others-title" className="wrap band">
      <Reveal id="others-title" className="display t-h2 max-w-[14ch]">
        Explore our other solutions.
      </Reveal>
      <ul className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-14 lg:grid-cols-12">
        {others.map((o, i) => (
          <li key={o.id} className={i === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:mt-[clamp(5rem,12vw,11rem)]"}>
            <Link href={`/solutions/${o.id}`} className="group block rounded-[var(--radius-photo)]">
              <Uncover className={i === 0 ? "aspect-[4/3]" : "aspect-[4/3] lg:aspect-[4/5]"}>
                <Pic
                  img={o.photo}
                  sizes={i === 0 ? "(min-width: 1472px) 52rem, (min-width: 1024px) 56vw, 100vw" : "(min-width: 1472px) 37rem, (min-width: 1024px) 40vw, 100vw"}
                  className="transition-[scale] duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.04]"
                />
              </Uncover>
              <div className="mt-6 flex items-start justify-between gap-6">
                <div>
                  <p className="kicker">
                    <span className="node" aria-hidden="true" />
                    {o.kicker}
                  </p>
                  <h3 className="display mt-3 max-w-[22ch] text-[clamp(1.6rem,2.4vw,2.3rem)] leading-[1.1] tracking-[-0.03em]">{o.title}</h3>
                </div>
                <span
                  aria-hidden="true"
                  className="btn-arrow mt-1 shrink-0 bg-night text-paper transition-colors duration-300 group-hover:bg-sky group-hover:text-night"
                >
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8h9.5M8.5 3.8 12.7 8l-4.2 4.2" />
                  </svg>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
