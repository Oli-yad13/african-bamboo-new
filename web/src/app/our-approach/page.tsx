import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { LeafShadow } from "@/components/LeafShadow";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { HandArrow } from "@/components/HandArrow";
import { Photo } from "@/components/Photo";
import { approach, site, SKETCH_H, SKETCH_W, solutionArt, solutionShort, solutionSlug } from "@/content/site";

export const metadata: Metadata = {
  title: "Our approach",
  description: site.approachIntro,
};

export default function ApproachPage() {
  return (
    <>
      <PageIntro title="Three pathways, one de-risked value chain" lede={site.approachIntro} />

      <StoryThread>
        {/* Each pathway as a short chapter: what is wrong in the landscape, then what we do about it. */}
        {approach.map((a, i) => {
          const id = i + 1;
          const art = solutionArt[id];
          return (
            <section
              key={a.title}
              aria-labelledby={`pathway-${id}`}
              className="relative isolate overflow-clip pb-[clamp(3.5rem,7vw,6.5rem)] first:pt-[clamp(1rem,3vw,2rem)]"
            >
              {id === 2 && <LeafShadow variant="contour" className="-top-10 -left-40 h-[110%]" tilt={-6} strength={0.05} />}
              <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="mix-blend-multiply lg:sticky lg:top-28">
                    <Image
                      src={art.sketch.src}
                      alt={art.sketch.alt}
                      width={SKETCH_W}
                      height={SKETCH_H}
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="h-auto w-full"
                    />
                    <Photo photo={art.photo} className="mt-6 hidden lg:block" sizes="36vw" aspect="aspect-[16/9]" />
                  </div>
                </div>

                <div className="lg:col-span-6 lg:col-start-7">
                  <Chapter n={id}>{a.title}</Chapter>
                  <h2 id={`pathway-${id}`} className="serif t-h2 mt-4 max-w-[20ch]">
                    {a.problemTitle}
                  </h2>
                  <p className="prose-line mt-5 text-mute">{a.problemText}</p>

                  <div className="mt-8 flex items-center gap-3 text-leaf">
                    <HandArrow className="h-10 w-12 shrink-0 rotate-[35deg]" />
                    <p className="note">What we do about it</p>
                  </div>

                  <h3 className="serif mt-4 text-[clamp(1.45rem,2.2vw,2rem)] leading-[1.22] tracking-[-0.01em]">
                    {a.solutionLabel.replace(/:\s*$/, "")}
                  </h3>
                  {a.solutionParagraphs.map((para) => (
                    <p key={para.slice(0, 24)} className="prose-line mt-4">
                      {para}
                    </p>
                  ))}
                  <p className="mt-6">
                    <Link href={solutionSlug(id)} className="link inline-flex min-h-11 items-center">
                      {solutionShort[id]}
                    </Link>
                  </p>
                </div>
              </div>
            </section>
          );
        })}

        {/* 4. How the three pathways add up. */}
        <section aria-labelledby="together" className="band relative isolate overflow-clip bg-mist">
          <LeafShadow className="-bottom-16 -left-24 h-[120%]" tilt={-6} strength={0.09} />
          <div className="wrap">
            <Chapter n={4}>Together</Chapter>
            <h2 id="together" className="sr-only">
              Together
            </h2>
            <p className="serif t-statement mt-5 max-w-[34ch]">{site.portfolio}</p>
            <p className="mt-8">
              <Link href="/our-projects" className="link inline-flex min-h-11 items-center">
                See the projects
              </Link>
            </p>
          </div>
        </section>
      </StoryThread>
    </>
  );
}
