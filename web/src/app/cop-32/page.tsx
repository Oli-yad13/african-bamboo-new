import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { PledgeForm } from "@/components/PledgeForm";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { Panel } from "@/components/Panel";
import { LeafShadow } from "@/components/LeafShadow";
import { Ink } from "@/components/pages/Ink";
import { PhotoBand } from "@/components/pages/PhotoBand";
import { BeamJourney, type Step } from "@/components/cop/BeamJourney";
import { FundedTimeline, type Phase } from "@/components/cop/FundedTimeline";
import { TierPicker } from "@/components/cop/TierPicker";
import { photos, SKETCH_H, SKETCH_W, sketches } from "@/content/site";
import { illustrations } from "@/content/illustrations";

/* This page comes from the previous build, not from the client brief of
   17 Dec 2026. Keep it until African Bamboo confirms the pavilion details. */

export const metadata: Metadata = {
  title: "COP 32 pavilion",
  description:
    "Help build the Bamboo Cloud Pavilion: Ethiopian highland bamboo bringing African climate solutions together under one canopy at COP32 in Addis Ababa.",
};

/* How a beam gets to Addis Ababa. The words are the page's own and the
   client's (home page, the three gaps). The pavilion itself is the drawing
   at the top of the page, so the last stop is said, not drawn again. */
const steps: Step[] = [
  {
    label: "On the hillside",
    route: "the hillside",
    ink: "plot",
    text: "Every beam starts as bamboo grown by smallholder farmers on restored highland slopes.",
  },
  {
    label: "At the cooperative",
    route: "the cooperative",
    ink: "cooperative",
    text: "Smallholder farmers, youth and women are organized into community-led producer groups that can be financed.",
  },
  {
    label: "At the press",
    route: "the press",
    ink: "press",
    text: "We developed the IP and manufacturing processes to produce high-performance structural materials from highland bamboo.",
  },
  {
    label: "On the stage",
    route: "the stage",
    text: "At COP32, the pavilion becomes a meeting place where the people doing the work share what it takes to restore land and build green value chains.",
  },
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

const phases: Phase[] = [
  {
    title: "Before COP32",
    tone: "blue",
    items: [
      { name: "Design development and engineering" },
      { name: "Engineered bamboo and fabrication" },
      { name: "Logistics and installation" },
    ],
  },
  { title: "At COP32", tone: "red", items: [{ name: "The program" }] },
  {
    title: "After COP32",
    tone: "orange",
    items: [
      {
        name: "Documentation and legacy",
        note: (
          <>
            Permanent site: <span className="pending">to confirm</span>
          </>
        ),
      },
    ],
  },
];

/* The artist's pavilion drawing, once it is in public/; the earlier sketch until then. */
const drawn = existsSync(path.join(process.cwd(), "public", illustrations.pavilion.src));

export default function CopPage() {
  return (
    <>
      {/* The pavilion first: the headline in the open air, the drawing taking
          most of the screen beside it. */}
      <section className="wash relative isolate overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_45%,transparent_96%)]"
        >
          <LeafShadow
            variant="contour"
            className="-top-[20%] -right-[12%] h-[150%]"
            tilt={6}
            strength={0.05}
            seed={0}
          />
        </div>
        <div className="wrap cop-hero grid items-center gap-x-10 pt-[clamp(3rem,7vw,6rem)] pb-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-6 lg:col-start-1 lg:row-start-1">
            <h1 className="serif t-hero max-w-[13ch] lg:text-[clamp(3rem,4.6vw,5.4rem)] lg:leading-[1.02]">
              Help us build the Bamboo Cloud Pavilion
            </h1>
            <p className="t-lede mt-7 max-w-[40ch] text-mute">
              A pavilion made from Ethiopian highland bamboo, bringing African climate solutions together under one
              canopy at COP32 in Addis Ababa.
            </p>
            <p className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="#pledge" className="pill">
                Make a pledge
              </Link>
              <Link href="#journey" className="link inline-flex min-h-11 items-center">
                How a beam gets there
              </Link>
            </p>
          </div>
          <div className="cop-hero-art mt-[clamp(2rem,6vw,3rem)] lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:mt-0">
            {/* The sketch is trimmed to its drawing, so it fills the column with its labels whole. */}
            <div className="w-full">
              {drawn ? (
                <Ink name="pavilion" preload sizes="(min-width: 1024px) 58vw, 100vw" />
              ) : (
                <Image
                  src={sketches.pavilion.src}
                  alt={sketches.pavilion.alt}
                  width={SKETCH_W}
                  height={SKETCH_H}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  preload
                  className="h-auto w-full mix-blend-multiply"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <StoryThread>
        {/* 1. The beam's way to Addis Ababa, in the artist's drawings. */}
        <section
          id="journey"
          aria-labelledby="journey-title"
          className="scroll-mt-20 pt-[clamp(3.5rem,7vw,6.5rem)] pb-[clamp(2.5rem,5vw,4rem)]"
        >
          <BeamJourney steps={steps}>
            <div className="wrap grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Chapter n={1}>From the hillside</Chapter>
                <h2 id="journey-title" className="serif t-h2 mt-4 max-w-[18ch]">
                  From a farmer’s hillside to the world’s climate stage
                </h2>
              </div>
            </div>
          </BeamJourney>
        </section>

        {/* 2. Why take part, over the highland bamboo every beam comes from. */}
        <PhotoBand
          photo={photos.harvest}
          position="50% 45%"
          tall
          aria-labelledby="why"
          aside={
            <dl className="cop-on-photo border-b border-paper/35">
              {reasons.map((r) => (
                <div key={r.title} className="border-t border-paper/35 py-[clamp(1rem,1.8vw,1.4rem)]">
                  <dt className="text-[clamp(1.1rem,1.4vw,1.3rem)] leading-snug">{r.title}</dt>
                  <dd className="mt-1.5 max-w-[44ch] text-paper/80">{r.text}</dd>
                </div>
              ))}
            </dl>
          }
        >
          <div className="cop-on-photo">
            <Chapter n={2}>Why take part</Chapter>
            <h2 id="why" className="serif t-page mt-4 max-w-[12ch]">
              Put your name on African climate action
            </h2>
          </div>
        </PhotoBand>

        {/* 3. What the pledges pay for, in the order the build needs it. */}
        <section aria-labelledby="builds" className="band">
          <div className="wrap">
            <Chapter n={3}>What your pledge builds</Chapter>
            <h2 id="builds" className="serif t-h2 mt-4 max-w-[18ch]">
              Pledges fund the pavilion
            </h2>
            <div className="mt-[clamp(2.5rem,5vw,4.5rem)]">
              <FundedTimeline phases={phases} />
            </div>
          </div>
        </section>

        {/* 4. The pledge, on navy: the three levels and the form. */}
        <Panel id="pledge" aria-labelledby="pledge-title" className="mb-[clamp(2.5rem,5vw,4rem)] scroll-mt-24">
          <div className="wrap band grid gap-x-10 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Chapter n={4}>Your pledge</Chapter>
              <h2 id="pledge-title" className="serif t-h2 mt-4 max-w-[13ch]">
                Make a pledge
              </h2>
              <div className="mt-[clamp(2rem,4vw,3rem)] max-w-[30rem]">
                <TierPicker form="pledge-form" />
              </div>
            </div>
            <div
              id="pledge-form"
              className="on-paper self-start rounded-[clamp(1rem,2vw,1.5rem)] bg-paper p-[clamp(1.25rem,3vw,2.75rem)] text-ink shadow-[0_24px_60px_-30px_rgb(0_0_0/0.55)] lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7"
            >
              <PledgeForm />
            </div>
          </div>
        </Panel>
      </StoryThread>
    </>
  );
}
