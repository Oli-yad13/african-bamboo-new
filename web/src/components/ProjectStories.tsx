"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import {
  approach,
  isPending,
  projectPhoto,
  projects,
  SKETCH_H,
  SKETCH_W,
  solutionArt,
  solutionShort,
  solutionSlug,
} from "@/content/site";
import { placeCase } from "@/content/format";

/* Where each photograph's subject sits, so the crop keeps it in frame. */
const focus: Record<number, string> = { 1: "62% 45%", 2: "50% 50%", 3: "35% 55%" };

const firstSentence = (t: string) => t.split(/(?<=\.)\s/)[0];

function Figures({ list }: { list: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {list.map((f) => (
        <li key={f}>
          {isPending(f) ? (
            <>
              <span className="pending">to confirm</span> {f.replace(/^x\s*/i, "")}
            </>
          ) : (
            f
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * Each project told as a short story beside a photograph that stays in view:
 * the problem in that landscape, what we do there, what changes.
 */
export function ProjectStories({ header }: { header: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.current.forEach((s) => s && io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div className="wrap grid gap-x-10 lg:grid-cols-12">
      {/* The photograph, pinned while its story scrolls past. */}
      <div className="hidden pt-[clamp(1.5rem,3vw,2.5rem)] lg:col-span-6 lg:block" aria-hidden="true">
        <div className="sticky top-[calc(4.5rem+2rem)] h-[calc(100svh-4.5rem-5rem)]">
          <div className="relative h-full overflow-hidden rounded-frame bg-raised">
            {projects.map((p, i) => {
              const photo = projectPhoto[p.id];
              return (
                <Image
                  key={p.id}
                  src={photo.src}
                  alt=""
                  fill
                  sizes="48vw"
                  className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ objectPosition: focus[p.id] }}
                />
              );
            })}
          </div>
          {/* The field sketch of the same work, pinned to the corner of the print. */}
          <div className="absolute -right-6 -bottom-6 w-[44%] rotate-[1.5deg] rounded-photo bg-paper p-2 shadow-[0_14px_34px_-14px_rgb(10_26_62/0.45)]">
            {projects.map((p, i) => {
              const s = solutionArt[p.solutionId].sketch;
              return (
                <Image
                  key={p.id}
                  src={s.src}
                  alt=""
                  width={SKETCH_W}
                  height={SKETCH_H}
                  sizes="22vw"
                  className={`h-auto w-full transition-opacity duration-700 motion-reduce:transition-none ${
                    i === active ? "relative opacity-100" : "absolute inset-2 w-[calc(100%-1rem)] opacity-0"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 lg:col-start-8">
        <div className="pt-[clamp(1.5rem,3vw,2.5rem)]">{header}</div>
        {projects.map((p, i) => {
          const a = approach[p.solutionId - 1];
          return (
            <article
              key={p.id}
              id={`home-project-${p.id}`}
              data-i={i}
              ref={(n) => {
                steps.current[i] = n;
              }}
              className="flex flex-col justify-center py-10 lg:min-h-[78svh] lg:py-12"
            >
              <Photo
                photo={projectPhoto[p.id]}
                className="mb-8 lg:hidden"
                sizes="100vw"
                aspect="aspect-[4/3]"
                position={focus[p.id]}
              />
              <p className="note text-leaf">{placeCase(p.location)}</p>
              <h3 className="serif t-h2 mt-2">{p.title}</h3>

              <dl className="mt-8 space-y-6">
                <div>
                  <dt className="t-small text-mute">The problem</dt>
                  <dd className="mt-1.5">
                    <span className="font-medium">{a.problemTitle}.</span>{" "}
                    <span className="text-mute">{firstSentence(a.problemText)}</span>
                  </dd>
                </div>
                <div>
                  <dt className="t-small text-mute">What we do</dt>
                  <dd className="mt-1.5">{p.description}</dd>
                </div>
                <div>
                  <dt className="t-small text-mute">What changes</dt>
                  <dd className="mt-1.5 space-y-2">
                    <Figures list={p.figures} />
                    <p className="t-small text-mute">
                      {p.registry}
                      {p.strategicPartners ? `, with ${p.strategicPartners}` : ""}
                    </p>
                  </dd>
                </div>
              </dl>

              <p className="mt-8 flex flex-wrap gap-x-8 gap-y-1">
                <Link href={`/our-projects#project-${p.id}`} className="link inline-flex min-h-11 items-center">
                  Project details<span className="sr-only">: {p.title}</span>
                </Link>
                <Link href={solutionSlug(p.solutionId)} className="link inline-flex min-h-11 items-center">
                  {solutionShort[p.solutionId]}
                </Link>
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
