import type { Metadata } from "next";
import Link from "next/link";
import { approach } from "@/content/site";
import { photos, sketches } from "@/content/media";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/fx/Reveal";
import { Turn } from "@/components/approach/Turn";
import { Projects } from "@/components/approach/Projects";
import { Uncover } from "@/components/fx/Uncover";
import { Pic } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our approach",
  description: approach.intro,
};

/**
 * Each chapter's photographs, problem then solution, and its faint sketch.
 * Never repeated on this page: the projects below show farmers-grove (the
 * same scene as photos.sidama), biochar and the factory; the closing band
 * shows the ridges. The fibre strands stand beside the closing statement.
 */
const staging = [
  { problem: photos.sidamaFarmers, solution: photos.groveSlope, sketch: sketches.agroforestry },
  { problem: { ...photos.farmerCap, pos: "50% 28%" }, solution: { ...photos.kilnFeeding, pos: "50% 55%" }, sketch: sketches.biochar },
  { problem: photos.splitting, solution: photos.boardsTable, sketch: sketches.press },
];

export default function OurApproachPage() {
  return (
    <>
      <section aria-labelledby="approach-title" className="mist-still">
        <div className="wrap pt-[calc(var(--header-h)+clamp(3rem,8vw,7rem))] pb-[clamp(2rem,4vw,3.5rem)]">
          <div className="grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-8 lg:grid-cols-12 lg:items-end">
            <Reveal as="h1" id="approach-title" immediate className="display t-page lg:col-span-5">
              Our approach
            </Reveal>
            <p
              className="intro-fade display text-[clamp(1.4rem,2.2vw,2.1rem)] leading-[1.3] tracking-[-0.02em] text-pretty lg:col-span-7"
              style={{ "--d": "0.5s" } as React.CSSProperties}
            >
              {approach.intro}
            </p>
          </div>
          <nav aria-label="The three pathways" className="mt-[clamp(3rem,6vw,5rem)] border-t border-rule">
            <ol className="grid sm:grid-cols-3">
              {approach.steps.map((step) => (
                <li key={step.n} className="border-b border-rule sm:border-b-0">
                  <Link
                    href={`#step-${step.n}`}
                    className="group flex min-h-11 items-center gap-3 py-4 pr-4 font-medium text-night transition-colors hover:text-sky-deep"
                  >
                    <span className="node text-sky-deep" aria-hidden="true" />
                    <span>
                      {step.n}. {step.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {approach.steps.map((step, i) => (
        <Turn
          key={step.n}
          n={step.n}
          title={step.title}
          sketch={staging[i].sketch}
          problem={{ ...step.problem, photo: staging[i].problem }}
          solution={{ title: step.solution.title, text: step.text, extra: "extra" in step.solution ? step.solution.extra : undefined, photo: staging[i].solution }}
        />
      ))}

      <section data-header-dark aria-label="How the pathways fit together" className="on-night band">
        <div className="wrap grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-12 lg:grid-cols-12 lg:items-center">
          <p className="display text-[clamp(1.8rem,3.4vw,3.3rem)] leading-[1.12] tracking-[-0.03em] text-balance lg:col-span-7">
            {approach.closing}
          </p>
          <Uncover className="aspect-[4/3] lg:col-span-5 lg:aspect-square">
            <Pic img={photos.fibreStrands} sizes="(min-width: 1472px) 37rem, (min-width: 1024px) 40vw, 100vw" />
          </Uncover>
        </div>
      </section>

      <Projects />
      <CtaBand />
    </>
  );
}
