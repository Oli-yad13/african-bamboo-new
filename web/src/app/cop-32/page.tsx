import type { Metadata } from "next";
import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { PledgeForm } from "@/components/PledgeForm";
import { PageIntro } from "@/components/PageIntro";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { Panel } from "@/components/Panel";
import { SKETCH_H, SKETCH_W, sketches } from "@/content/site";
import { illustrations } from "@/content/illustrations";

/* This page comes from the previous build, not from the client brief of
   17 Dec 2026. Keep it until African Bamboo confirms the pavilion details. */

export const metadata: Metadata = {
  title: "COP 32 pavilion",
  description:
    "Help build the Bamboo Cloud Pavilion: Ethiopian highland bamboo bringing African climate solutions together under one canopy at COP32 in Addis Ababa.",
};

const funds = [
  "Design development and engineering",
  "Engineered bamboo and fabrication",
  "Logistics and installation",
  "The program",
  "Documentation and legacy",
];

const reasons = [
  {
    title: "Be seen at COP32",
    text: "Your name on the pavilion and its program, in front of leaders, investors and media.",
  },
  {
    title: "Back the work behind it",
    text: "Your support reaches the smallholder farmers and enterprises behind every beam.",
  },
  {
    title: "Leave something standing",
    text: "After COP32 the pavilion moves to a permanent site, where sponsors are recognized too.",
  },
];

/* The artist's pavilion drawing, once it is in public/; the earlier sketch until then. */
const drawn = existsSync(path.join(process.cwd(), "public", illustrations.pavilion.src));
const pavilion = drawn
  ? illustrations.pavilion
  : { src: sketches.pavilion.src, alt: sketches.pavilion.alt, w: SKETCH_W, h: SKETCH_H };

export default function CopPage() {
  return (
    <>
      <PageIntro
        title="Help us build the Bamboo Cloud Pavilion"
        lede="A pavilion made from Ethiopian highland bamboo, bringing African climate solutions together under one canopy at COP32 in Addis Ababa."
        action={
          <a href="#pledge" className="pill">
            Make a pledge
          </a>
        }
      >
        <Image
          src={pavilion.src}
          alt={pavilion.alt}
          width={pavilion.w}
          height={pavilion.h}
          sizes="(min-width: 1480px) 84rem, 100vw"
          loading="eager"
          fetchPriority="high"
          className="mt-[clamp(1.5rem,4vw,3.5rem)] -mb-[clamp(1.5rem,5vw,4.5rem)] -ml-[14%] h-auto w-[128%] max-w-none mix-blend-multiply sm:mx-auto sm:w-full sm:max-w-[84rem]"
        />
      </PageIntro>

      <StoryThread>
        <section aria-labelledby="hillside" className="pt-[clamp(1.5rem,3vw,3rem)] pb-[clamp(3.5rem,7vw,6.5rem)]">
          <div className="wrap grid gap-x-10 gap-y-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Chapter n={1}>From the hillside</Chapter>
              <h2 id="hillside" className="serif t-h2 mt-4 max-w-[16ch]">
                From a farmer’s hillside to the world’s climate stage
              </h2>
              <p className="t-lede mt-6 max-w-[46ch] text-mute">
                Every beam starts as bamboo grown by smallholder farmers on restored highland slopes. At COP32, the
                pavilion becomes a meeting place where the people doing the work share what it takes to restore
                land and build green value chains.
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Chapter n={2} className="mb-4">
                Why take part
              </Chapter>
              <dl className="card bg-cloud px-[clamp(1.25rem,2.5vw,2.25rem)]">
                {reasons.map((r) => (
                  <div
                    key={r.title}
                    className="grid gap-x-8 gap-y-1.5 border-b border-rule py-[clamp(1.25rem,2.2vw,1.85rem)] last:border-b-0 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                  >
                    <dt className="t-h3 font-normal">{r.title}</dt>
                    <dd className="text-mute sm:pt-0.5">{r.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <Panel id="pledge" aria-labelledby="pledge-title" className="mb-[clamp(2.5rem,5vw,4rem)] scroll-mt-24">
          <div className="wrap band grid gap-x-10 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Chapter n={3}>Your pledge</Chapter>
              <h2 id="pledge-title" className="serif t-h2 mt-4 max-w-[13ch]">
                Put your name on African climate action
              </h2>
              <p className="mt-8 text-night-mute">Pledges fund the pavilion:</p>
              <ul className="mt-3 max-w-[30rem] border-t border-night-line">
                {funds.map((f) => (
                  <li key={f} className="flex items-center gap-4 border-b border-night-line py-3.5">
                    <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 shrink-0 text-lime" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3.5 10.5c1.6 1.2 3 2.7 4.1 4.4C9.6 10.6 12.6 7 16.5 4.6" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="on-paper rounded-[clamp(1rem,2vw,1.5rem)] bg-paper p-[clamp(1.25rem,3vw,2.75rem)] text-ink shadow-[0_24px_60px_-30px_rgb(0_0_0/0.55)] lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
              <PledgeForm />
            </div>
          </div>
        </Panel>
      </StoryThread>
    </>
  );
}
