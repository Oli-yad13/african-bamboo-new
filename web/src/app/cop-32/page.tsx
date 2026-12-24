import type { Metadata } from "next";
import Image from "next/image";
import { PledgeForm } from "@/components/PledgeForm";
import { LeafShadow } from "@/components/LeafShadow";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { SKETCH_H, SKETCH_W, sketches } from "@/content/site";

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

export default function CopPage() {
  return (
    <>
      <section className="wrap pt-[clamp(3.5rem,8vw,7rem)]">
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-end">
          <h1 className="serif t-page lg:col-span-7">Help us build the Bamboo Cloud Pavilion</h1>
          <p className="t-lede text-mute lg:col-span-5">
            A pavilion made from Ethiopian highland bamboo, bringing African climate solutions together under one
            canopy at COP32 in Addis Ababa.
          </p>
        </div>
        <Image
          src={sketches.pavilion.src}
          alt={sketches.pavilion.alt}
          width={SKETCH_W}
          height={SKETCH_H}
          sizes="100vw"
          priority
          className="mx-auto mt-[clamp(2rem,5vw,4rem)] h-auto w-full max-w-[72rem] mix-blend-multiply"
        />
      </section>

      <StoryThread>
      <section aria-labelledby="hillside" className="band">
        <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Chapter n={1}>From the hillside</Chapter>
            <h2 id="hillside" className="serif t-h2 mt-4 max-w-[18ch]">From a farmer’s hillside to the world’s climate stage</h2>
            <p className="mt-6 max-w-[52ch] text-mute">
              Every beam starts as bamboo grown by smallholder farmers on restored highland slopes. At COP32, the
              pavilion becomes a meeting place where the people doing the work share what it takes to restore
              land and build green value chains.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Chapter n={2} className="mb-4">
              Why take part
            </Chapter>
            <dl>
            {reasons.map((r) => (
              <div key={r.title} className="border-t border-line py-5 last:border-b">
                <dt className="t-h3">{r.title}</dt>
                <dd className="mt-1 text-mute">{r.text}</dd>
              </div>
            ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="pledge" className="relative isolate overflow-clip bg-mist">
        <LeafShadow className="-top-16 -right-24 h-[140%]" flip tilt={8} strength={0.09} />
        <div className="wrap band grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Chapter n={3}>Your pledge</Chapter>
            <h2 id="pledge" className="serif t-h2 mt-4 max-w-[14ch]">
              Put your name on African climate action
            </h2>
            <p className="mt-6 max-w-[40ch] text-mute">Pledges fund the pavilion:</p>
            <ul className="mt-3 space-y-1.5">
              {funds.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-2 [&_.field]:border-ink/25">
            <PledgeForm />
          </div>
        </div>
      </section>
      </StoryThread>
    </>
  );
}
