import Image from "next/image";
import Link from "next/link";
import { ProjectStories } from "@/components/ProjectStories";
import { HeroBamboo } from "@/components/HeroBamboo";
import { StoryThread } from "@/components/StoryThread";
import { Chapter } from "@/components/Chapter";
import { ScrubText } from "@/components/fx/ScrubText";
import { Panel } from "@/components/Panel";
import { Credits } from "@/components/Credits";
import { HomePath } from "@/components/home/HomePath";
import { HomeAudiences } from "@/components/home/HomeAudiences";
import { partners, photos, site, SKETCH_H, SKETCH_W, sketches, solutionSlug } from "@/content/site";
import { groupBy } from "@/content/format";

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

const factory = photos.factory;

export default function Home() {
  return (
    <>
      {/* The first screen: what African Bamboo builds, in highland air. On wide
          screens the stage holds while a stand of highland bamboo grows up
          beside the headline as you scroll. */}
      <section id="hero" className="relative lg:h-[230svh]">
        <div className="wash relative overflow-hidden lg:sticky lg:top-[4.5rem] lg:h-[calc(100svh-4.5rem)]">
          <div className="wrap relative z-10 lg:flex lg:h-full lg:items-center">
            <div className="pt-[clamp(2.5rem,6vw,5rem)] pb-6 lg:max-w-[58%] lg:py-0">
              <h1 className="serif t-hero lg:text-[clamp(3rem,4.7vw,5.4rem)] lg:leading-[1.02]">
                We build nature‑based economies that create higher‑value markets in the Eastern Afromontane Arc.
              </h1>
              <p className="t-lede mt-7 max-w-[44ch] text-mute">{site.mission}</p>
              <p className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href="/contact-us" className="pill">
                  Work with us
                </Link>
                <Link href="/our-projects" className="link inline-flex min-h-11 items-center">
                  Our projects
                </Link>
              </p>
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

      <StoryThread>
        {/* 1. The land, said over the place where its bamboo now becomes material. */}
        <section aria-labelledby="land" className="px-[clamp(0.75rem,1.5vw,1.5rem)]">
          <h2 id="land" className="sr-only">
            The land
          </h2>
          <figure className="on-night relative overflow-hidden rounded-frame bg-night text-paper lg:h-[min(90svh,58rem)] lg:min-h-[38rem]">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto">
              <Image
                src={factory.src}
                alt={factory.alt}
                fill
                sizes="100vw"
                fetchPriority="high"
                className="object-cover object-[72%_50%] lg:object-[60%_55%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(10_26_62/0.88)_0%,rgb(10_26_62/0.62)_34%,rgb(10_26_62/0)_62%)] lg:block"
              />
            </div>
            <div className="wrap relative px-[clamp(1.25rem,4vw,4rem)] py-[clamp(1.75rem,4vw,3rem)] lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:max-w-[50rem] lg:flex-col lg:justify-center lg:py-0">
              <Chapter n={1}>The land</Chapter>
              <ScrubText
                className="serif t-statement mt-5 max-w-[24ch]"
                text="Ethiopia holds 67% of the Afromontane Arc, a vast highland bamboo resource that generated almost no economic return for the communities living alongside it. The problem was never the resource."
              />
            </div>
            <figcaption className="note px-[clamp(1.25rem,4vw,4rem)] pb-6 text-paper/85 lg:absolute lg:right-8 lg:bottom-7 lg:p-0 lg:[text-shadow:0_1px_10px_rgb(10_26_62/0.7)]">
              The African Bamboo factory
            </figcaption>
          </figure>
        </section>

        {/* 2. The three gaps, and what was built for each. */}
        <section
          aria-labelledby="gap"
          className="mx-[clamp(0.75rem,1.5vw,1.5rem)] mt-[clamp(0.75rem,1.5vw,1.5rem)] rounded-frame bg-cloud pt-[clamp(3rem,6vw,5.5rem)] pb-[clamp(1.25rem,2.5vw,2rem)]"
        >
          <div className="wrap">
            <div className="grid gap-x-10 gap-y-4 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Chapter n={2}>The gap</Chapter>
                <h2 id="gap" className="serif t-h2 mt-4 max-w-[24ch]">
                  It was the structural gaps. Since 2012 we have been building all three.
                </h2>
              </div>
            </div>
            <ol className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(0.75rem,1.2vw,1.25rem)] md:grid-cols-3">
              {gaps.map((g) => (
                <li key={g.gap} className="card flex flex-col overflow-hidden">
                  <p className="note px-6 pt-5 text-[1.15rem] text-[var(--pen-red)]">{g.gap}</p>
                  <Image
                    src={g.sketch.src}
                    alt={g.sketch.alt}
                    width={SKETCH_W}
                    height={SKETCH_H}
                    sizes="(min-width: 768px) 31vw, 100vw"
                    className="h-auto w-full"
                  />
                  <div className="flex flex-1 flex-col border-t border-rule px-6 pt-4 pb-6">
                    <h3 className="t-h3">
                      <Link href={g.href} className="link inline-flex min-h-11 items-center">
                        {g.label}
                      </Link>
                    </h3>
                    <p className="mt-1 text-mute">{g.built}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. The path, from plot to board, in six drawings. */}
        <HomePath />

        {/* 4. The projects, each told as a short story beside its photograph. */}
        <section aria-labelledby="projects" className="pb-[clamp(1.5rem,3vw,2.5rem)]">
          <ProjectStories
            header={
              <>
                <Chapter n={4}>The projects</Chapter>
                <h2 id="projects" className="serif t-h2 mt-4">
                  Our projects
                </h2>
                <p className="mt-5 max-w-[52ch] text-mute">{site.projectsIntro}</p>
              </>
            }
          />
        </section>

        {/* 5. What a buyer receives, set as the certificates themselves. */}
        <Panel aria-labelledby="credits" className="band">
          <div className="wrap grid gap-x-10 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Chapter n={5}>The credits</Chapter>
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

        {/* 6. Your part: three ways in, and who is already working with us. */}
        <section
          aria-labelledby="work-with-us"
          className="wash-low mx-[clamp(0.75rem,1.5vw,1.5rem)] my-[clamp(0.75rem,1.5vw,1.5rem)] rounded-frame pt-[clamp(3rem,6vw,5.5rem)] pb-[clamp(2.5rem,5vw,4.5rem)]"
        >
          <div className="wrap">
            <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <Chapter n={6}>Your part</Chapter>
                <h2 id="work-with-us" className="serif t-h2 mt-4">
                  Work with us
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <p className="max-w-[40ch] text-mute">
                  Tell us who you are and what you are looking for, and the right person on our team will get back
                  to you.
                </p>
                <p className="mt-6">
                  <Link href="/contact-us" className="pill">
                    Contact us
                  </Link>
                </p>
              </div>
            </div>

            <div className="mt-[clamp(2rem,4vw,3rem)]">
              <HomeAudiences />
            </div>

            <div className="card mt-[clamp(0.75rem,1.2vw,1.25rem)] p-[clamp(1.25rem,2.5vw,2.25rem)]">
              <h2 id="partners" className="t-h3">
                Already working with us
              </h2>
              <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                {groupBy(partners, (p) => p.cat).map(([cat, list]) => (
                  <div key={cat}>
                    <h3 className="t-small border-b border-rule pb-3 text-mute">{cat}</h3>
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
