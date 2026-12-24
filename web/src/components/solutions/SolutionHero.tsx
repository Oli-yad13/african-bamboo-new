import type { Solution } from "@/content/site";
import { Kicker, Pic } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";

/** A navy intro with the solution's photograph standing tall beside it. */
export function SolutionHero({ solution }: { solution: Solution }) {
  return (
    <section data-header-dark aria-labelledby="solution-title" className="on-night relative isolate overflow-hidden">
      <div className="wrap grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-10 pt-[calc(var(--header-h)+clamp(2.5rem,7vw,5rem))] pb-[clamp(1.25rem,3vw,2.5rem)] lg:min-h-[100svh] lg:grid-cols-12 lg:pt-[calc(var(--header-h)+1.5rem)]">
        <div className="flex flex-col justify-end lg:col-span-6 lg:pb-[clamp(1rem,4vw,3.5rem)]">
          <Kicker className="intro-fade [--d:0.1s]">{solution.kicker}</Kicker>
          <Reveal
            as="h1"
            id="solution-title"
            immediate
            className="display mt-6 max-w-[16ch] text-[clamp(2.5rem,4.8vw,4.9rem)] leading-[1.02] tracking-[-0.042em]"
          >
            {solution.title}
          </Reveal>
          <p className="intro-fade t-lede mt-8 max-w-[44ch] text-night-mute [--d:0.7s]">{solution.lede}</p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-photo)] bg-night-deep sm:aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[34rem]">
          <div className="intro-settle absolute inset-0">
            <Pic img={solution.photo} priority sizes="(min-width: 1472px) 44rem, (min-width: 1024px) 48vw, 100vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
