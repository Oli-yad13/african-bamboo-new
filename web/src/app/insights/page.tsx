import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { Panel } from "@/components/Panel";
import { articles, news, solutionShort, solutionSlug } from "@/content/site";

export const metadata: Metadata = {
  title: "Insights",
  description: "Case studies, learning and press coverage of African Bamboo's work in the Eastern Afromontane Arc.",
};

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
      <section aria-labelledby="writing" className="wrap">
        <Chapter n={1} className="mb-6">
          From the field
        </Chapter>
        <h2 id="writing" className="sr-only">
          Our writing
        </h2>
        {ready.map((a) => (
          <article key={a.title} className="grid gap-x-10 gap-y-4 border-t border-line py-10 lg:grid-cols-12">
            <p className="t-small text-mute lg:col-span-3">
              {a.type}
              <br />
              {a.date}
            </p>
            <div className="lg:col-span-7">
              <h3 className="serif t-h2">{a.title}</h3>
              <p className="mt-4 max-w-[52ch] text-mute">{a.summary}</p>
              <p className="mt-5">
                <Link href={solutionSlug(a.solutionId)} className="link inline-flex min-h-11 items-center">
                  {solutionShort[a.solutionId]}
                </Link>
              </p>
            </div>
          </article>
        ))}

        <div className="grid gap-x-10 gap-y-4 border-t border-line py-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Chapter n={2}>Coming next</Chapter>
            <h3 className="t-small mt-2 text-mute">In preparation</h3>
          </div>
          <ul className="lg:col-span-9">
            {preparing.map((a) => (
              <li
                key={a.title}
                className="grid gap-x-8 gap-y-1 border-b border-line py-4 first:pt-0 sm:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]"
              >
                <span className="t-h3 font-normal">{a.title}</span>
                <span className="t-small text-mute sm:pt-1 sm:text-right">{a.type}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Panel tone="leaf" aria-labelledby="press" className="mb-[clamp(0.75rem,1.5vw,1.5rem)]">
        <div className="wrap band grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Chapter n={3}>What others write</Chapter>
            <h2 id="press" className="serif t-h2 mt-4">
              In the press
            </h2>
          </div>
          <ul className="lg:col-span-9">
            {news.map((n) => (
              <li key={n.url + n.title} className="border-t border-paper/20 last:border-b">
                <a
                  href={n.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[minmax(0,3fr)_minmax(0,7fr)_auto]"
                >
                  <span className="t-small pt-1 text-mute">{n.outlet}</span>
                  <span className="group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                    {n.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                  <span className="t-small pt-1 text-mute tabular-nums">{n.date}</span>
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
