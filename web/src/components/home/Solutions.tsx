"use client";

import Link from "next/link";
import { useState } from "react";
import { solutions } from "@/content/site";
import { Kicker, Pic } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { Uncover } from "@/components/fx/Uncover";

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h9.5M8.5 3.8 12.7 8l-4.2 4.2" />
  </svg>
);

/**
 * Three solutions as one large list beside one large photograph. Pointing
 * at or tabbing to a solution brings its photo forward. On phones each
 * solution carries its own photo, so nothing depends on hover.
 */
export function Solutions() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="solutions" className="band bg-mist">
      <div className="wrap">
        <Kicker>Our solutions</Kicker>
        <Reveal id="solutions" className="display t-h2 mt-5 max-w-[16ch]">
          Three solutions, one nature-based economy.
        </Reveal>

        <div className="mt-[clamp(3rem,6vw,5.5rem)] grid gap-[clamp(2rem,5vw,5rem)] lg:grid-cols-12">
          <ul className="border-t border-rule lg:col-span-6">
            {solutions.map((s, i) => {
              const on = i === active;
              return (
                <li
                  key={s.id}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group relative border-b border-rule py-[clamp(1.75rem,3vw,2.75rem)]"
                >
                  <div className="photo relative mb-6 aspect-[3/2] lg:hidden">
                    <Pic img={s.photo} sizes="(min-width: 640px) 90vw, 100vw" />
                  </div>
                  <p className={`t-small font-medium transition-colors duration-300 ${on ? "text-sky-deep" : "text-mute"}`}>{s.kicker}</p>
                  <h3 className="display mt-3 text-[clamp(1.75rem,2.9vw,2.6rem)] leading-[1.08] tracking-[-0.03em]">
                    <Link
                      href={`/solutions/${s.id}`}
                      className={`transition-colors duration-300 after:absolute after:inset-0 after:content-[''] ${
                        on ? "text-night" : "lg:text-night/65"
                      }`}
                    >
                      {s.title}
                    </Link>
                  </h3>
                  <p className="prose-line mt-4 max-w-[46ch] text-mute">{s.short}</p>
                  <span
                    aria-hidden="true"
                    className={`mt-5 inline-flex min-h-11 items-center gap-2 font-medium transition-colors duration-300 ${on ? "text-sky-deep" : "text-night"}`}
                  >
                    <span className="link">Explore</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      <Arrow />
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-[calc(var(--header-h)+2rem)]">
            <Uncover className="aspect-[4/5] max-h-[calc(100svh-var(--header-h)-4rem)] w-full">
              {solutions.map((s, i) => (
                <div
                  key={s.id}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-[var(--ease-out)] ${
                    i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                  }`}
                >
                  <Pic img={s.photo} sizes="(min-width: 1600px) 44vw, 46vw" />
                </div>
              ))}
            </Uncover>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
