import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { Panel } from "@/components/Panel";
import { Ink } from "@/components/pages/Ink";
import { PhotoBand } from "@/components/pages/PhotoBand";
import { Scale } from "@/components/pages/Graphics";
import {
  approach,
  getSolution,
  photos,
  projectPhoto,
  projects,
  solutionInk,
  solutions,
  solutionShort,
  solutionSlug,
  type Photo as PhotoT,
} from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ id: String(s.id) }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const s = getSolution(Number(id));
  if (!s) return {};
  return { title: s.title, description: s.shortIntro };
}

/* The landscape behind each problem. */
const problemPhoto: Record<number, { photo: PhotoT; position: string }> = {
  1: { photo: photos.sidama, position: "50% 55%" },
  2: { photo: photos.harvest, position: "50% 35%" },
  3: { photo: photos.boards, position: "50% 50%" },
};

export default async function SolutionPage({ params }: Props) {
  const { id } = await params;
  const s = getSolution(Number(id));
  if (!s) notFound();

  const project = projects.find((p) => p.solutionId === s.id);
  const next = solutions[solutions.findIndex((x) => x.id === s.id) + 1] ?? solutions[0];
  const a = approach[s.id - 1];
  const band = problemPhoto[s.id] ?? problemPhoto[1];
  let n = 0;
  const ch = () => ++n;

  return (
    <>
      {/* Title and the drawing of how it works, in the highland air. */}
      <section className="wash">
        <div className="wrap pt-[clamp(2rem,5vw,4rem)] pb-[clamp(2.5rem,5vw,4rem)]">
          <nav aria-label="Solutions" className="-mx-1 overflow-x-auto pb-1">
            <ul className="inline-flex gap-1 rounded-full border border-rule bg-paper/70 p-1">
              {solutions.map((x) => {
                const on = x.id === s.id;
                return (
                  <li key={x.id}>
                    <Link
                      href={solutionSlug(x.id)}
                      aria-current={on ? "page" : undefined}
                      className={`t-small inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-4 transition-colors ${
                        on ? "bg-night text-paper" : "text-mute hover:bg-cloud hover:text-ink"
                      }`}
                    >
                      {solutionShort[x.id]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h1 className="serif t-page">{s.title}</h1>
              <p className="t-lede mt-6 max-w-[46ch] text-mute">{s.fullIntro}</p>
            </div>
            <Ink
              name={solutionInk[s.id]}
              preload
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="lg:col-span-7"
            />
          </div>
        </div>
      </section>

      {/* The problem in the landscape. */}
      {a && (
        <PhotoBand
          photo={band.photo}
          position={band.position}
          aria-labelledby="problem"
          aside={<p className="prose-line text-paper/85">{a.problemText}</p>}
        >
          <Chapter n={ch()} anchor={false}>
            The problem
          </Chapter>
          <h2 id="problem" className="serif t-page mt-4 max-w-[16ch]">
            {a.problemTitle}
          </h2>
        </PhotoBand>
      )}

      <StoryThread>
        {/* How it is delivered: the links of the chain, in order. */}
        <section aria-labelledby="mechanisms" className="band">
          <div className="wrap">
            <Chapter n={ch()}>How we deliver it</Chapter>
            <h2 id="mechanisms" className="sr-only">
              How we deliver it
            </h2>

            <ol className="mt-6 grid gap-x-10 md:grid-cols-2 xl:grid-cols-3">
              {s.mechanisms.map((m, i) => (
                <li key={m.title} className="relative border-t border-rule py-6 pl-12">
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-0 grid h-8 w-8 place-items-center rounded-full border border-ink/25 text-[0.8rem] tabular-nums text-mute"
                  >
                    {i + 1}
                  </span>
                  <h3 className="t-h3">{m.title}</h3>
                  <p className="mt-2 text-mute">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* The measured result, where there is one. */}
        {s.benchmarks && (
          <Panel aria-labelledby="benchmarks" className="band">
            <div className="wrap">
              <Chapter n={ch()}>How it measures up</Chapter>
              <h2 id="benchmarks" className="serif t-h2 mt-4 max-w-[22ch]">
                Measured against the industrial standard
              </h2>
              <dl className="mt-[clamp(2rem,4vw,3rem)] grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {s.benchmarks.map((b) => (
                  <div key={b.label} className="card p-[clamp(1.25rem,2vw,1.75rem)]">
                    <dt className="t-small text-mute">{b.label}</dt>
                    <dd className="serif mt-3 text-[clamp(2.4rem,3.8vw,3.4rem)] leading-none tracking-[-0.03em] tabular-nums">
                      {b.value}
                    </dd>
                    <dd>
                      <Scale value={b.value} />
                    </dd>
                    {b.note && <dd className="t-small mt-4 text-mute">{b.note}</dd>}
                  </div>
                ))}
              </dl>
            </div>
          </Panel>
        )}

        {/* Where it runs, and where to go next. */}
        <section aria-labelledby="where" className="band">
          <div className="wrap grid gap-5 lg:grid-cols-12">
            {project && (
              <article className="card grid overflow-hidden md:grid-cols-2 lg:col-span-8">
                <Photo
                  photo={projectPhoto[project.id]}
                  sizes="(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw"
                  aspect="aspect-[4/3] md:aspect-auto md:h-full"
                  className="md:h-full [&>div]:rounded-none"
                />
                <div className="flex flex-col p-[clamp(1.5rem,2.6vw,2.25rem)]">
                  <Chapter n={ch()}>Where it runs</Chapter>
                  <h2 id="where" className="serif t-h2 mt-4 text-[clamp(1.7rem,2.6vw,2.4rem)]">
                    {project.title}
                  </h2>
                  <p className="mt-4 text-mute">{project.description}</p>
                  <p className="mt-auto pt-8">
                    <Link href={`/our-projects#project-${project.id}`} className="pill">
                      Project details
                    </Link>
                  </p>
                </div>
              </article>
            )}
            <Link
              href={solutionSlug(next.id)}
              className="card group flex flex-col justify-between bg-cloud p-[clamp(1.5rem,2.6vw,2.25rem)] transition-colors hover:border-ink/30 lg:col-span-4"
            >
              <span className="t-small text-mute">Next solution</span>
              <Ink name={solutionInk[next.id]} decorative showNotes={false} sizes="(min-width: 1024px) 28vw, 100vw" className="my-6" />
              <span className="flex items-end justify-between gap-6">
                <span className="serif text-[clamp(1.5rem,2.1vw,2rem)] leading-tight tracking-[-0.02em]">{next.title}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="mb-1 h-6 w-6 shrink-0 fill-none stroke-current stroke-[1.6] transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </div>
        </section>
      </StoryThread>
    </>
  );
}
