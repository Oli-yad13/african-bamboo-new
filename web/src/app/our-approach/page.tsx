import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { HandArrow } from "@/components/HandArrow";
import { Photo } from "@/components/Photo";
import { Ink } from "@/components/pages/Ink";
import { BandList, PhotoBand } from "@/components/pages/PhotoBand";
import { approach, photos, site, solutionArt, solutionInk, solutionShort, solutionSlug } from "@/content/site";

export const metadata: Metadata = {
  title: "Our approach",
  description: site.approachIntro,
};

export default function ApproachPage() {
  return (
    <>
      <PageIntro title="Three pathways, one de-risked value chain" lede={site.approachIntro} />

      {/* The three pathways at a glance, over the work itself. */}
      <PhotoBand
        photo={photos.splitting}
        position="50% 45%"
        aria-labelledby="pathways"
        aside={
          <BandList
            items={approach.map((a, i) => ({ key: a.title, label: a.title, href: `#pathway-${i + 1}` }))}
          />
        }
      >
        <h2 id="pathways" className="serif t-page max-w-[12ch]">
          From planting to market
        </h2>
      </PhotoBand>

      <StoryThread>
        {/* Each pathway: what is wrong in the landscape, the drawing of how it
            changes, and what we do about it beside a photograph of the work. */}
        {approach.map((a, i) => {
          const id = i + 1;
          const art = solutionArt[id];
          const mirror = id === 2;
          return (
            <section
              key={a.title}
              aria-labelledby={`pathway-${id}-title`}
              id={`pathway-${id}`}
              className={`scroll-mt-24 ${mirror ? "my-[clamp(1rem,2vw,1.5rem)] bg-cloud" : ""} py-[clamp(3.5rem,7vw,6.5rem)]`}
            >
              <div className="wrap">
                <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    <Chapter n={id}>{a.title}</Chapter>
                    <h2 id={`pathway-${id}-title`} className="serif t-h2 mt-4 max-w-[18ch]">
                      {a.problemTitle}
                    </h2>
                  </div>
                  <p className="prose-line text-mute lg:col-span-5">{a.problemText}</p>
                </div>

                <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-center">
                  <Ink
                    name={solutionInk[id]}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className={`lg:col-span-7 ${mirror ? "lg:order-2 lg:col-start-6" : ""}`}
                  />

                  <article
                    className={`card overflow-hidden lg:col-span-5 ${mirror ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}
                  >
                    <Photo photo={art.photo} sizes="(min-width: 1024px) 34vw, 100vw" aspect="aspect-[16/9]" className="[&>div]:rounded-none" />
                    <div className="p-[clamp(1.25rem,2.4vw,2rem)]">
                      <div className="flex items-center gap-3 text-[var(--pen-blue)]">
                        <HandArrow className="h-9 w-11 shrink-0 rotate-[35deg]" />
                        <p className="note text-[var(--pen-blue)]">What we do about it</p>
                      </div>
                      <h3 className="t-h3 mt-3 font-normal">{a.solutionLabel.replace(/:\s*$/, "")}</h3>
                      {a.solutionParagraphs.map((para) => (
                        <p key={para.slice(0, 24)} className="mt-3 text-mute">
                          {para}
                        </p>
                      ))}
                      <p className="mt-5">
                        <Link href={solutionSlug(id)} className="link inline-flex min-h-11 items-center">
                          {solutionShort[id]}
                        </Link>
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            </section>
          );
        })}

        {/* 4. How the three pathways add up. */}
        <section
          aria-labelledby="together"
          className="wash-low band mx-[clamp(0.75rem,1.5vw,1.5rem)] mt-[clamp(1rem,2vw,1.5rem)] mb-[clamp(2.5rem,5vw,4rem)] overflow-hidden rounded-[clamp(1.25rem,2.5vw,2.25rem)]"
        >
          <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Chapter n={4}>Together</Chapter>
              <h2 id="together" className="sr-only">
                Together
              </h2>
              <p className="serif t-statement mt-5 max-w-[30ch]">{site.portfolio}</p>
              <p className="mt-10">
                <Link href="/our-projects" className="pill">
                  See the projects
                </Link>
              </p>
            </div>
            <nav aria-label="The three solutions" className="lg:col-span-4 lg:col-start-9">
              <BandList
                onPaper
                items={approach.map((_, i) => ({
                  key: String(i),
                  label: solutionShort[i + 1],
                  href: solutionSlug(i + 1),
                }))}
              />
            </nav>
          </div>
        </section>
      </StoryThread>
    </>
  );
}
