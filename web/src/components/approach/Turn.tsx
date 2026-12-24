"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Img } from "@/content/media";
import { Pic } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import "./turn.css";

type Side = { title: string; text: string; extra?: string; photo: Img };

/**
 * One chapter of the approach: a problem, then the solution that answers
 * it. On wide screens with motion the chapter holds still while the
 * solution rises over the problem (its photograph uncovering from below,
 * the problem's words giving way). Everywhere else the two simply follow
 * one another, each with its photograph.
 */
export function Turn({
  n,
  title,
  problem,
  solution,
  sketch,
}: {
  n: number;
  title: string;
  problem: Side;
  solution: Side;
  sketch: { src: string; w: number; h: number };
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      el.dataset.turn = "live";
      el.dataset.side = "problem";
      const apply = (progress: number) => {
        // Hold on the problem, turn through the middle, hold on the solution.
        const raw = Math.max(0, Math.min(1, (progress - 0.22) / 0.52));
        const t = raw * raw * (3 - 2 * raw);
        el.style.setProperty("--t", t.toFixed(4));
        el.dataset.side = t > 0.5 ? "solution" : "problem";
      };
      apply(0);
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
      ScrollTrigger.refresh();
      return () => {
        st.kill();
        delete el.dataset.turn;
        delete el.dataset.side;
        el.style.removeProperty("--t");
      };
    });
    return () => mm.revert();
  }, []);

  const block = (kind: "problem" | "solution", side: Side) => (
    <div className={`turn-side turn-${kind}`}>
      <div className="turn-text">
        <p className="turn-label">{kind === "problem" ? "Problem" : "Solution"}</p>
        <h3 className="display mt-3 text-[clamp(1.7rem,2.6vw,2.5rem)] leading-[1.08] tracking-[-0.03em]">{side.title}</h3>
        <p className="prose-line mt-5 text-mute">{side.text}</p>
        {side.extra ? <p className="prose-line mt-4 text-mute">{side.extra}</p> : null}
      </div>
      <div className="turn-media">
        <div className="turn-frame">
          <Pic img={side.photo} sizes="(min-width: 1472px) 52rem, (min-width: 1024px) 56vw, 100vw" />
        </div>
      </div>
    </div>
  );

  return (
    <article ref={ref} id={`step-${n}`} aria-labelledby={`step-${n}-title`} className="turn-chapter">
      <div className="wrap turn-stage">
        <Image
          src={sketch.src}
          alt=""
          aria-hidden="true"
          width={sketch.w}
          height={sketch.h}
          sizes="28rem"
          className="turn-sketch"
        />
        <div className="turn-head">
          <span className="node shrink-0 self-center text-sky-deep" aria-hidden="true" />
          <Reveal id={`step-${n}-title`} className="display t-h2">
            {`${n}. ${title}`}
          </Reveal>
        </div>
        <div className="turn-sides">
            <p className="turn-dial" aria-hidden="true">
              <span className="turn-dial-word">Problem</span>
              <span className="turn-dial-culm">
                <span className="turn-dial-ring" />
              </span>
              <span className="turn-dial-word">Solution</span>
            </p>
          {block("problem", problem)}
          {block("solution", solution)}
        </div>
      </div>
    </article>
  );
}
