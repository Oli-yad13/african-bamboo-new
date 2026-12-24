"use client";

import { Chapter } from "@/components/Chapter";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { chain, type Stage } from "@/content/chain";
import { SKETCH_H, SKETCH_W } from "@/content/site";

/** How much of each stage's scroll is spent sliding the next sheet over it. */
const LAY = 0.32;

function StageText({ stage, headingLevel = "h3" }: { stage: Stage; headingLevel?: "h3" | "h2" }) {
  const H = headingLevel;
  return (
    <div>
      <H className="serif t-h2 max-w-[20ch]">{stage.title}</H>
      <p className="mt-5 max-w-[46ch] text-mute">{stage.summary}</p>
      <dl className="mt-7 max-w-[46ch]">
        {stage.rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-t border-line py-2.5 last:border-b">
            <dt className="t-small pt-0.5 text-mute">{k}</dt>
            <dd className="t-small text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6">
        <Link href={stage.href} className="link inline-flex min-h-11 items-center">
          {stage.linkLabel}
        </Link>
      </p>
    </div>
  );
}

/**
 * The value chain on a pinned stage. Scrolling slides each drawing in from
 * the right over the last, the way a sheet is slid across a desk, and the
 * words change with it. The first drawing is there from the first frame.
 */
function PinnedChain() {
  const root = useRef<HTMLElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const n = chain.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const p = self.progress * (n - 1);
        // Sheet i (i ≥ 1) slides in over the last LAY of stage i - 1.
        for (let i = 1; i < n; i++) {
          const t = Math.min(1, Math.max(0, (p - (i - LAY)) / LAY));
          const eased = 1 - Math.pow(1 - t, 3);
          layers.current[i]?.style.setProperty("--t", String(eased));
        }
        // The words change when the incoming sheet is halfway across.
        setActive(Math.min(n - 1, Math.floor(p + LAY / 2)));
      },
    });
    return () => st.kill();
  }, [n]);

  const goTo = (i: number) => {
    const el = root.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (span * i) / (n - 1), behavior: "smooth" });
  };

  return (
    <section
      ref={root}
      aria-labelledby="chain-title"
      className="relative hidden lg:block lg:motion-reduce:hidden"
      style={{ height: `${n * 90 + 10}svh` }}
    >
      {/* Where the running line ties to this chapter; the visible label is in the sticky stage. */}
      <span data-chapter={3} aria-hidden="true" className="note absolute top-8 block text-[1.1rem] opacity-0">
        3.
      </span>
      <div className="sticky top-[4.5rem] flex h-[calc(100svh-4.5rem)] flex-col">
        <div className="wrap flex items-end justify-between gap-8 pt-8">
          <div>
            <Chapter n={3} anchor={false}>
              The chain
            </Chapter>
            <h2 id="chain-title" className="t-small mt-1 max-w-[34ch] text-mute">
              One value chain, from a smallholder plot to an engineered board
            </h2>
          </div>
          <ol className="flex gap-x-1" aria-label="Stages">
            {chain.map((s, i) => (
              <li key={s.key}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={active === i ? "step" : undefined}
                  className={`note min-h-11 px-3 text-[1.1rem] transition-colors ${
                    active === i ? "text-ink" : "text-mute/55 hover:text-ink"
                  }`}
                >
                  <span
                    className={`border-b-2 pb-0.5 transition-colors ${
                      active === i ? "border-leaf" : "border-transparent"
                    }`}
                  >
                    {s.word}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="wrap grid min-h-0 flex-1 grid-cols-12 items-center gap-x-10">
          <div className="relative col-span-7 aspect-[16/9] w-full self-center overflow-hidden">
            {chain.map((s, i) => (
              <div
                key={s.key}
                ref={(node) => {
                  layers.current[i] = node;
                }}
                className={`absolute inset-0 bg-paper ${
                  i === 0 ? "" : "shadow-[-14px_0_22px_-16px_rgb(10_26_62/0.35)] will-change-transform"
                }`}
                style={
                  i === 0
                    ? undefined
                    : ({
                        "--t": 0,
                        transform: "translateX(calc((1 - var(--t)) * 101%))",
                      } as React.CSSProperties)
                }
                aria-hidden={active !== i}
              >
                <Image
                  src={s.sketch.src}
                  alt={active === i ? s.sketch.alt : ""}
                  width={SKETCH_W}
                  height={SKETCH_H}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="h-full w-full scale-[1.14] object-contain"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>

          <div className="col-span-5 grid self-center">
            {chain.map((s, i) => (
              <div
                key={s.key}
                className={`col-start-1 row-start-1 transition-[opacity,translate] ease-out ${
                  active === i
                    ? "translate-y-0 opacity-100 duration-500 delay-150"
                    : "pointer-events-none translate-y-3 opacity-0 duration-150"
                }`}
                aria-hidden={active !== i}
                inert={active !== i}
              >
                <StageText stage={s} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Phones and reduced motion: the same chain as a plain sequence. */
function ListChain() {
  return (
    <section aria-labelledby="chain-list-title" className="band lg:hidden motion-reduce:lg:block">
      <div className="wrap">
        <Chapter n={3}>The chain</Chapter>
        <h2 id="chain-list-title" className="t-small mt-1 max-w-[34ch] text-mute">
          One value chain, from a smallholder plot to an engineered board
        </h2>
        <ol className="mt-8 space-y-[clamp(3rem,6vw,4.5rem)]">
          {chain.map((s) => (
            <li key={s.key} className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-center">
              <p className="note text-[1.1rem] lg:col-span-12">
                <span className="border-b-2 border-leaf pb-0.5">{s.word}</span>
              </p>
              <Image
                src={s.sketch.src}
                alt={s.sketch.alt}
                width={SKETCH_W}
                height={SKETCH_H}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="h-auto w-full lg:col-span-7"
              />
              <div className="lg:col-span-5">
                <StageText stage={s} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ValueChain() {
  return (
    <>
      <PinnedChain />
      <ListChain />
    </>
  );
}
