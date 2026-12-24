import { Marquee } from "@/components/fx/Marquee";
import { Reveal } from "@/components/fx/Reveal";

/** Everyone the team has worked with, drifting past in their own colours. */
export function Partners() {
  return (
    <section aria-labelledby="partners" className="band overflow-hidden">
      <div className="wrap">
        <Reveal id="partners" className="display t-h2">
          We’ve worked with
        </Reveal>
      </div>
      <Marquee className="mt-[clamp(2.5rem,5vw,4rem)]" />
    </section>
  );
}
