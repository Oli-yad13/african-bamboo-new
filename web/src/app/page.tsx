import Image from "next/image";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { ValueChain } from "@/components/ValueChain";
import { ProjectStories } from "@/components/ProjectStories";
import { HeroBamboo } from "@/components/HeroBamboo";
import { StoryThread } from "@/components/StoryThread";
import { Chapter } from "@/components/Chapter";
import { LeafShadow } from "@/components/LeafShadow";
import { ScrubText } from "@/components/fx/ScrubText";
import { HandArrow } from "@/components/HandArrow";
import { Panel } from "@/components/Panel";
import { Credits } from "@/components/Credits";
import { InkNotes } from "@/components/InkNotes";
import { partners, photos, site, SKETCH_H, SKETCH_W, sketches, solutionSlug } from "@/content/site";
import { audiences, groupBy } from "@/content/format";

/* The three structural gaps, in the client's words, and what was built for each. */
const gaps = [
  {
    gap: "No technology",
    built: "We developed the IP and manufacturing processes to produce high-performance structural materials from highland bamboo.",
    sketch: sketches.press,
    href: solutionSlug(3),
    label: "Bio-composite manufacturing",
  },
  {
    gap: "No landscape management systems",
    built: "Native highland bamboo and indigenous trees are planted into existing crop and livestock systems, and every plot is mapped and monitored.",
    sketch: sketches.plot,
    href: solutionSlug(1),
    label: "Community-led agroforestry",
  },
  {
    gap: "No community infrastructure",
    built: "Smallholder farmers, youth and women are organized into community-led producer groups that can be financed.",
    sketch: sketches.cooperative,
    href: "/our-approach",
    label: "Our approach",
  },
];

export default function Home() {
  return (
    <>
      {/* The first screen: what African Bamboo builds. On wide screens the stage
          holds while a stand of highland bamboo grows up beside the headline as
          you scroll; the photograph of the land then rises under its roots. */}
      <section id="hero" className="relative lg:h-[175svh]">
        <div className="relative overflow-hidden lg:sticky lg:top-[4.5rem] lg:h-[calc(100svh-4.5rem)]">
          <div className="wrap relative z-10 lg:flex lg:h-full lg:items-center">
            <div className="pt-[clamp(2.5rem,6vw,5rem)] pb-6 lg:max-w-[57%] lg:py-0">
              <h1 className="serif t-hero">
                We build nature‑based economies that create higher‑value markets in the Eastern Afromontane Arc.
              </h1>
              <p className="mt-7 max-w-[46ch] text-mute">{site.mission}</p>
            </div>
          </div>
          <HeroBamboo
            scrub="#hero"
            intro={0.38}
            src="/sketches/bamboo-hero-wide.json"
            aspect="1400 / 1100"
            className="relative w-full lg:absolute lg:right-[-7%] lg:bottom-0 lg:w-[64vw]"
          />
        </div>
      </section>

      <figure className="relative px-[clamp(0.75rem,1.5vw,1.5rem)]">
        <Photo
          photo={photos.transport}
          priority
          sizes="100vw"
          frame
          aspect="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
          position="50% 62%"
        />
        {/* Field notes on the print, where the crop is fixed at 21:9. */}
        <div className="absolute top-0 inset-x-[clamp(0.75rem,1.5vw,1.5rem)] hidden aspect-[21/9] lg:block">
          <InkNotes notes={[{ x: 52.5, y: 51, rx: 4.6, ry: 13, label: "A load of culms, by donkey", lx: 64, ly: 28 }]} />
        </div>
        <figcaption className="wrap mt-4 flex items-start gap-3">
          <HandArrow className="mt-[-1.4rem] h-10 w-12 shrink-0 text-leaf" />
          <span className="note">Transporting bamboo culms in rural Ethiopia</span>
        </figcaption>
      </figure>

      <StoryThread>
        {/* 1. Where the culm grows, and why it earned nothing. */}
        <section aria-labelledby="land" className="band relative isolate overflow-clip">
          <LeafShadow className="-top-10 -left-40 h-[100%]" tilt={-10} />
          <div className="wrap grid items-center gap-x-10 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Chapter n={1}>The land</Chapter>
              <h2 id="land" className="sr-only">
                The land
              </h2>
              <ScrubText
                className="serif t-statement mt-5 max-w-[30ch]"
                text="Ethiopia holds 67% of the Afromontane Arc, a vast highland bamboo resource that generated almost no economic return for the communities living alongside it. The problem was never the resource."
              />
            </div>
            <Photo
              photo={photos.harvest}
              className="lg:col-span-5"
              sizes="(min-width: 1024px) 40vw, 100vw"
              aspect="aspect-[4/5] lg:aspect-[5/6]"
              position="35% 50%"
              caption="Harvesting highland bamboo"
            />
          </div>
        </section>

        {/* 2. The three gaps, and what was built for each. */}
        <section aria-labelledby="gap" className="relative isolate overflow-clip pb-[clamp(3.5rem,7vw,6.5rem)]">
          <LeafShadow variant="contour" className="-top-10 -right-40 h-[130%]" flip tilt={4} strength={0.06} />
          <div className="wrap">
            <Chapter n={2}>The gap</Chapter>
            <h2 id="gap" className="serif t-h2 mt-4 max-w-[26ch]">
              It was the structural gaps. Since 2012 we have been building all three.
            </h2>
            <ol className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-x-10 gap-y-12 md:grid-cols-3">
              {gaps.map((g) => (
                <li key={g.gap} className="flex flex-col">
                  <Image
                    src={g.sketch.src}
                    alt={g.sketch.alt}
                    width={SKETCH_W}
                    height={SKETCH_H}
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="h-auto w-full mix-blend-multiply"
                  />
                  <h3 className="t-h3 mt-5 border-t border-line pt-5">{g.gap}</h3>
                  <p className="mt-2 text-mute">{g.built}</p>
                  <p className="mt-auto pt-4">
                    <Link href={g.href} className="link inline-flex min-h-11 items-center">
                      {g.label}
                    </Link>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. The culm's road, from plot to board. */}
        <ValueChain />

        {/* 4. Who the chain reaches, as the client states it: the one chapter
            set inside the grove itself. */}
        <Panel tone="leaf" aria-labelledby="reach" className="band">
          <div className="wrap grid items-center gap-x-10 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Chapter n={4}>The people</Chapter>
              <h2 id="reach" className="sr-only">
                Who the chain reaches
              </h2>
              <p className="serif t-statement mt-5">
                Today, <b className="font-normal">70</b> cooperatives across Oromia and Sidama bring together about{" "}
                <b className="font-normal">8,000</b> smallholder farmers, half of them women.{" "}
                <b className="font-normal">400</b> businesses led by women and youth work at every step of the value
                chain, and more than <b className="font-normal">4,500</b> jobs have been created, half of them held by
                women.
              </p>
            </div>
            <Photo
              photo={photos.splitting}
              className="lg:col-span-5"
              sizes="(min-width: 1024px) 40vw, 100vw"
              aspect="aspect-[4/3] lg:aspect-[4/5]"
              caption="Women splitting bamboo culms into strips"
            />
          </div>
        </Panel>

        {/* 5. The projects, each told as a short story beside its photograph. */}
        <section aria-labelledby="projects" className="pt-[clamp(1rem,3vw,2rem)] pb-[clamp(2.5rem,5vw,4.5rem)]">
          <ProjectStories
            header={
              <>
                <Chapter n={5}>The projects</Chapter>
                <h2 id="projects" className="serif t-h2 mt-4">
                  Our projects
                </h2>
                <p className="mt-5 max-w-[52ch] text-mute">{site.projectsIntro}</p>
              </>
            }
          />
        </section>

        {/* 6. What a buyer receives, set as the certificates themselves. */}
        <Panel aria-labelledby="credits" className="band mt-[clamp(1rem,3vw,2rem)]">
          <div className="wrap grid gap-x-10 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Chapter n={6}>The credits</Chapter>
              <h2 id="credits" className="serif t-h2 mt-4 max-w-[16ch]">
                Two kinds of credit from one stand of bamboo
              </h2>
              <p className="mt-6 max-w-[40ch] text-paper/80">
                The stands we plant are forest carbon, registered with Verra. The green waste from their
                harvest becomes biochar, a durable removal registered with Isometric.
              </p>
            </div>
            <div className="lg:col-span-8">
              <Credits />
            </div>
          </div>
        </Panel>

        {/* 7. Your part: three ways in, and who is already working with us. */}
        <section aria-labelledby="work-with-us" className="band relative isolate overflow-clip bg-mist">
          <LeafShadow className="-right-24 -bottom-16 h-[115%]" flip tilt={6} strength={0.09} />
          <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Chapter n={7}>Your part</Chapter>
              <h2 id="work-with-us" className="serif t-h2 mt-4">
                Work with us
              </h2>
              <p className="mt-5 max-w-[34ch] text-mute">
                Tell us who you are and what you are looking for, and the right person on our team will get back to
                you.
              </p>
            </div>
            <dl className="lg:col-span-8">
              {audiences.map((a) => (
                <div
                  key={a.role}
                  className="grid gap-x-8 gap-y-1 border-t border-ink/15 py-6 last:border-b sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                >
                  <dt>
                    <Link
                      href={`/contact-us?role=${encodeURIComponent(a.role)}`}
                      className="link t-h3 inline-flex min-h-11 items-center"
                    >
                      {a.title}
                    </Link>
                  </dt>
                  <dd className="text-mute sm:pt-2">{a.line}</dd>
                </div>
              ))}
            </dl>

            <div className="lg:col-span-12 lg:mt-8">
              <h2 id="partners" className="t-h3">
                Already working with us
              </h2>
              <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                {groupBy(partners, (p) => p.cat).map(([cat, list]) => (
                  <div key={cat}>
                    <h3 className="t-small border-b border-ink/15 pb-3 text-mute">{cat}</h3>
                    <ul className="mt-3 space-y-1.5">
                      {list.map((p) => (
                        <li key={p.name}>{p.name}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </StoryThread>
    </>
  );
}
