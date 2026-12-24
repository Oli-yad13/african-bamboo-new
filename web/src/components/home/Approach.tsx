import Image from "next/image";
import { approach } from "@/content/site";
import { photos, sketches, type Img } from "@/content/media";
import { Btn, Pic } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { Uncover } from "@/components/fx/Uncover";

/* Each step with its photograph, and how much room the photograph takes. */
const staging: { img: Img; text: string; frame: string; sizes: string }[] = [
  {
    img: photos.groveSlope,
    text: "lg:col-span-5",
    frame: "aspect-[3/2] lg:col-span-7",
    sizes: "(min-width: 1024px) 52vw, 100vw",
  },
  {
    img: photos.kilnFeeding,
    text: "lg:col-span-6",
    frame: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] lg:col-span-5 lg:col-start-8",
    sizes: "(min-width: 1024px) 36vw, 100vw",
  },
  {
    img: photos.fibreStrands,
    text: "lg:col-span-5",
    frame: "aspect-[16/10] lg:col-span-7",
    sizes: "(min-width: 1024px) 52vw, 100vw",
  },
];

/**
 * The three pathways as a standing culm: one stem down the left, a node
 * where each step begins. Steps read top to bottom, one hectare to one board.
 * The agroforestry sketch sits faintly in the open ground between the
 * heading and its link (wide screens only, where that ground exists).
 */
export function Approach() {
  return (
    <section aria-labelledby="approach" className="relative isolate overflow-hidden band">
      <Image
        src={sketches.agroforestry.src}
        alt=""
        width={sketches.agroforestry.w}
        height={sketches.agroforestry.h}
        sizes="30rem"
        className="pointer-events-none absolute top-[clamp(1rem,3vw,3rem)] left-[38%] -z-10 hidden w-[30rem] opacity-[0.08] lg:block"
      />

      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal id="approach" className="display t-h2 lg:col-span-7">
            Our approach
          </Reveal>
          <div className="lg:col-span-5 lg:justify-self-end">
            <Btn href="/our-approach" variant="ghost">
              Learn more about our approach
            </Btn>
          </div>
        </div>

        <ol className="relative mt-[clamp(3.5rem,7vw,6.5rem)]">
          {/* The stem. */}
          <span aria-hidden="true" className="absolute top-3 bottom-0 left-0 w-[1.5px] bg-rule" />
          {approach.steps.map((step, i) => {
            const s = staging[i];
            return (
              <li
                key={step.n}
                className={`relative grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-8 pl-[clamp(2.25rem,5vw,4.5rem)] lg:grid-cols-12 lg:items-start ${
                  i ? "mt-[clamp(4rem,8vw,8rem)]" : ""
                }`}
              >
                <div className={`relative ${s.text} lg:sticky lg:top-[calc(var(--header-h)+2rem)]`}>
                  <p className="flex items-center gap-4 text-sky-deep">
                    <span
                      aria-hidden="true"
                      className="absolute top-[calc(clamp(3rem,5vw,4.75rem)/2)] right-[calc(100%+0.75rem)] flex w-[calc(clamp(2.25rem,5vw,4.5rem)-0.75rem)] -translate-y-1/2 items-center"
                    >
                      <span className="h-[1.5px] flex-1 bg-current" />
                      <span className="node" />
                    </span>
                    <span className="display text-[clamp(3rem,5vw,4.75rem)] leading-none text-night">
                      <span className="sr-only">Step </span>
                      {step.n}
                    </span>
                  </p>
                  <h3 className="t-h3 mt-6 text-[clamp(1.5rem,2.2vw,2rem)]">{step.title}</h3>
                  <p className="prose-line mt-4 text-mute">{step.text}</p>
                </div>
                <Uncover className={s.frame}>
                  <Pic img={s.img} sizes={s.sizes} />
                </Uncover>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
