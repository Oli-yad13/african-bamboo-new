"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Chapter } from "@/components/Chapter";
import { illustrations } from "@/content/illustrations";
import { photos } from "@/content/site";
import { storyChapters, storyIntro } from "@/content/story";

/**
 * Chapter 3: one plot followed from seed to structure, in the hand-drawn
 * sketches (one step a photo, where the sketch would repeat). Each sketch
 * draws itself once as it comes into view (a soft wipe, then still); nothing
 * is pinned and nothing replays. The closing step runs across both columns
 * as the line the path arrives at. Without script or with reduced motion,
 * everything is simply there.
 */
const closing = storyChapters.find((s) => !s.art && !s.photo);
const steps = storyChapters.filter((s) => s !== closing);

export function HomePath() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const figs = [...el.querySelectorAll<HTMLElement>("[data-ink]")];
    el.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-inked", "");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.3 },
    );
    figs.forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} aria-labelledby="path" className="relative pt-[clamp(3.5rem,7vw,6rem)] pb-[clamp(2rem,4vw,3.5rem)]">
      <div className="wrap">
        <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Chapter n={3}>The path</Chapter>
            <h2 id="path" className="serif t-h2 mt-4 max-w-[18ch]">
              {storyIntro.title}
            </h2>
          </div>
          <p className="t-lede text-mute lg:col-span-5 lg:pb-2">{storyIntro.lede}</p>
        </div>

        {/* Two loose columns, the right one dropped half a step, like pages
            of a field book laid side by side. */}
        <ol className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-x-[clamp(2rem,5vw,5.5rem)] gap-y-12 md:grid-cols-2 md:pb-[clamp(5rem,11vw,10rem)]">
          {steps.map((s, i) => {
            const art = s.art ? illustrations[s.art] : null;
            const photo = s.photo ? photos[s.photo] : null;
            return (
              <li key={s.title} className="md:even:translate-y-[clamp(5rem,11vw,10rem)]">
                {art && (
                  <figure data-ink="" className="home-ink relative">
                    <Image
                      src={art.src}
                      alt={art.alt}
                      width={art.w}
                      height={art.h}
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="home-ink-art h-auto w-full"
                    />
                  </figure>
                )}
                {photo && (
                  <figure className="relative aspect-[16/9] overflow-hidden rounded-[clamp(1rem,1.8vw,1.5rem)]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="object-cover"
                    />
                  </figure>
                )}

                <div className="mt-3 grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 border-t border-rule pt-5">
                  <span aria-hidden="true" className="note text-[1.75rem] leading-none text-[var(--pen-red)]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="t-h3">{s.title}</h3>
                    <p className="mt-2 max-w-[54ch] text-mute">{s.body}</p>
                    {s.facts.length > 0 && (
                      <dl className="mt-5 flex flex-wrap gap-x-9 gap-y-4">
                        {s.facts.map((f) => (
                          <div key={f.label} className="flex flex-col-reverse">
                            <dt className="t-small mt-1.5 max-w-[13rem] text-mute">{f.label}</dt>
                            <dd className="serif text-[clamp(1.9rem,2.6vw,2.5rem)] leading-none tracking-[-0.03em]">
                              {f.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {closing && (
          <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-x-10 gap-y-5 border-t border-rule pt-[clamp(1.75rem,3vw,2.5rem)] lg:grid-cols-12">
            <p aria-hidden="true" className="note text-[1.75rem] leading-none text-[var(--pen-red)] lg:col-span-1">
              {storyChapters.length}
            </p>
            <h3 className="serif t-statement max-w-[20ch] lg:col-span-6">{closing.title}</h3>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-mute">{closing.body}</p>
              <p className="mt-5">
                <Link href="/our-approach" className="link inline-flex min-h-11 items-center">
                  Our approach
                </Link>
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
