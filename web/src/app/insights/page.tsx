import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { Panel } from "@/components/Panel";
import { Photo } from "@/components/Photo";
import { articles, news, photos, solutionShort, solutionSlug } from "@/content/site";

export const metadata: Metadata = {
  title: "Insights",
  description: "Case studies, learning and press coverage of African Bamboo's work in the Eastern Afromontane Arc.",
};

/** The arrow out of the site, on press links. */
function OutArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

export default function InsightsPage() {
  const ready = articles.filter((a) => a.summary !== "In preparation");
  const preparing = articles.filter((a) => a.summary === "In preparation");

  return (
    <>
      <PageIntro
        title="Insights"
        lede="What we are learning on the ground, and what others have written about the work."
      />

      <StoryThread>
        <section aria-labelledby="writing" className="wrap pb-[clamp(3.5rem,7vw,6rem)]">
          <Chapter n={1} className="mb-5">
            From the field
          </Chapter>
          <h2 id="writing" className="sr-only">
            Our writing
          </h2>
          <div className="space-y-6">
            {ready.map((a) => (
              <article key={a.title} className="card grid overflow-hidden lg:grid-cols-12">
                <Photo
                  photo={photos.farmers}
                  aspect="aspect-[16/10] lg:aspect-auto lg:h-full"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="lg:col-span-7 [&>div]:h-full [&>div]:rounded-none"
                />
                <div className="flex flex-col p-[clamp(1.5rem,3.5vw,3.25rem)] lg:col-span-5">
                  <p className="t-small text-mute">
                    {a.type}, {a.date.toLowerCase()}
                  </p>
                  <h3 className="serif t-h2 mt-4">{a.title}</h3>
                  <p className="t-lede mt-5 max-w-[40ch] text-mute">{a.summary}</p>
                  <p className="mt-auto pt-8">
                    <Link href={solutionSlug(a.solutionId)} className="link inline-flex min-h-11 items-center">
                      {solutionShort[a.solutionId]}
                    </Link>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="preparing" className="bg-cloud py-[clamp(3.5rem,7vw,6rem)]">
          <div className="wrap">
            <Chapter n={2}>Coming next</Chapter>
            <h2 id="preparing" className="serif t-h2 mt-3">
              In preparation
            </h2>
            <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {preparing.map((a) => (
                <li key={a.title} className="card flex min-h-[15rem] flex-col p-6">
                  <p className="t-small text-mute">{a.type}</p>
                  <h3 className="t-h3 mt-3 font-normal">{a.title}</h3>
                  <p className="t-small mt-auto border-t border-rule pt-4">
                    <Link href={solutionSlug(a.solutionId)} className="link inline-flex min-h-10 items-center">
                      {solutionShort[a.solutionId]}
                    </Link>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Panel aria-labelledby="press" className="my-[clamp(2.5rem,5vw,4rem)]">
          <div className="wrap band grid gap-x-10 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Chapter n={3}>What others write</Chapter>
              <h2 id="press" className="serif t-h2 mt-4">
                In the press
              </h2>
            </div>
            <ul className="lg:col-span-9">
              {news.map((n) => (
                <li key={n.url + n.title} className="border-t border-night-line last:border-b">
                  <a
                    href={n.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[10rem_minmax(0,1fr)_8.5rem_1rem] sm:items-baseline lg:grid-cols-[12rem_minmax(0,1fr)_9rem_1rem]"
                  >
                    <span className="t-small text-mute">{n.outlet}</span>
                    <span className="decoration-1 underline-offset-4 group-hover:underline">
                      {n.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <span className="t-small text-mute tabular-nums sm:text-right">{n.date}</span>
                    <OutArrow className="hidden size-4 self-center text-night-mute transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime sm:block" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </StoryThread>
    </>
  );
}
