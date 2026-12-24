import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { LeafShadow } from "@/components/LeafShadow";
import { Panel } from "@/components/Panel";
import {
  approach,
  getSolution,
  projects,
  SKETCH_H,
  SKETCH_W,
  solutionArt,
  solutions,
  solutionShort,
  solutionSlug,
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

export default async function SolutionPage({ params }: Props) {
  const { id } = await params;
  const s = getSolution(Number(id));
  if (!s) notFound();

  const art = solutionArt[s.id];
  const project = projects.find((p) => p.solutionId === s.id);
  const next = solutions[solutions.findIndex((x) => x.id === s.id) + 1] ?? solutions[0];
  const a = approach[s.id - 1];
  let n = 0;
  const ch = () => ++n;

  return (
    <>
      <section className="wrap pt-[clamp(3rem,7vw,6rem)]">
        <nav aria-label="Solutions" className="t-small flex flex-wrap gap-x-6 gap-y-1 text-mute">
          {solutions.map((x) => (
            <Link
              key={x.id}
              href={solutionSlug(x.id)}
              aria-current={x.id === s.id ? "page" : undefined}
              className={`inline-flex min-h-11 items-center ${
                x.id === s.id ? "text-ink underline decoration-leaf decoration-2 underline-offset-[0.45em]" : "hover:text-ink"
              }`}
            >
              {solutionShort[x.id]}
            </Link>
          ))}
        </nav>
        <h1 className="serif t-page mt-8 max-w-[20ch]">{s.title}</h1>
      </section>

      <StoryThread>
        {/* The problem in the landscape. */}
        {a && (
          <section aria-labelledby="problem" className="relative isolate overflow-clip pt-[clamp(2.5rem,5vw,4rem)] pb-[clamp(3.5rem,7vw,6.5rem)]">
            <LeafShadow variant="contour" className="-top-10 -right-40 h-[130%]" flip tilt={6} strength={0.05} />
            <div className="wrap grid gap-x-10 gap-y-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Chapter n={ch()}>The problem</Chapter>
                <h2 id="problem" className="serif t-statement mt-4 max-w-[24ch]">
                  {a.problemTitle}
                </h2>
              </div>
              <p className="prose-line text-mute lg:col-span-5 lg:pt-10">{a.problemText}</p>
            </div>
          </section>
        )}

        {/* What we do: the sketch of how it works, and the client's account of it. */}
        <section aria-labelledby="what" className="pb-[clamp(3.5rem,7vw,6.5rem)]">
          <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4 lg:order-2 lg:col-start-9">
              <Chapter n={ch()}>What we do</Chapter>
              <h2 id="what" className="sr-only">
                What we do
              </h2>
              <p className="t-lede mt-4">{s.fullIntro}</p>
            </div>
            <Image
              src={art.sketch.src}
              alt={art.sketch.alt}
              width={SKETCH_W}
              height={SKETCH_H}
              sizes="(min-width: 1024px) 62vw, 100vw"
              priority
              className="h-auto w-full mix-blend-multiply lg:order-1 lg:col-span-8"
            />
          </div>
        </section>

        {/* How it is delivered, step by step. */}
        <section aria-labelledby="mechanisms" className="pb-[clamp(3.5rem,7vw,6.5rem)]">
          <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Chapter n={ch()}>How we deliver it</Chapter>
                <h2 id="mechanisms" className="serif t-h2 mt-4">
                  How we deliver it
                </h2>
                <Photo photo={art.photo} className="mt-8 hidden lg:block" sizes="30vw" aspect="aspect-[4/5]" />
              </div>
            </div>
            <dl className="lg:col-span-8">
              {s.mechanisms.map((m) => (
                <div
                  key={m.title}
                  className="grid gap-x-8 gap-y-1 border-t border-line py-6 last:border-b sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                >
                  <dt className="t-h3">{m.title}</dt>
                  <dd className="text-mute sm:pt-1">{m.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* The measured result, where there is one. */}
        {s.benchmarks && (
          <Panel aria-labelledby="benchmarks" className="band">
            <div className="wrap">
              <Chapter n={ch()}>How it measures up</Chapter>
              <h2 id="benchmarks" className="serif t-h2 mt-4">
                Measured against the industrial standard
              </h2>
              <dl className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {s.benchmarks.map((b) => (
                  <div key={b.label} className="border-t border-paper/20 py-6">
                    <dt className="t-small text-mute">{b.label}</dt>
                    <dd className="serif mt-2 text-[clamp(2.2rem,3.6vw,3.2rem)] leading-none tabular-nums">{b.value}</dd>
                    {b.note && <dd className="t-small mt-3 text-mute">{b.note}</dd>}
                  </div>
                ))}
              </dl>
            </div>
          </Panel>
        )}

        {/* Where it runs, and where to go next. */}
        <section aria-labelledby="where" className="band">
          <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
            {project && (
              <div className="lg:col-span-6">
                <Chapter n={ch()}>Where it runs</Chapter>
                <h2 id="where" className="serif mt-4 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight">
                  {project.title}
                </h2>
                <p className="mt-3 max-w-[48ch] text-mute">{project.description}</p>
                <p className="mt-4">
                  <Link href={`/our-projects#project-${project.id}`} className="link inline-flex min-h-11 items-center">
                    Project details
                  </Link>
                </p>
              </div>
            )}
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="t-small text-mute">Next solution</p>
              <p className="serif mt-3 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight">{next.title}</p>
              <p className="mt-4">
                <Link href={solutionSlug(next.id)} className="link inline-flex min-h-11 items-center">
                  {solutionShort[next.id]}
                </Link>
              </p>
            </div>
          </div>
        </section>
      </StoryThread>
    </>
  );
}
