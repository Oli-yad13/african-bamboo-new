"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Kicker } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import "./culm.css";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Our delivery mechanisms." as a culm: one stem with a node at every
 * step. With motion, the stem grows as the page scrolls and each node
 * lights when it is reached; without, it is drawn whole and every node lit.
 */
export function Culm({
  mechanisms,
  sketch,
}: {
  mechanisms: { title: string; text: string }[];
  sketch: { src: string; w: number; h: number };
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLParagraphElement>(null);
  const nowRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = Array.from(list.querySelectorAll<HTMLElement>(":scope > ol > li"));
      const fill = list.querySelector<HTMLElement>("[data-fill]");
      list.dataset.live = "";
      countRef.current?.setAttribute("data-live", "");
      let lit = -1;
      const apply = (p: number) => {
        list.style.setProperty("--fill", p.toFixed(4));
        if (!fill) return;
        const reach = fill.offsetTop + p * fill.offsetHeight + 1;
        let n = 0;
        items.forEach((li) => {
          const mark = li.querySelector<HTMLElement>("[data-mark]");
          const y = li.offsetTop + (mark ? mark.offsetTop + mark.offsetHeight / 2 : 0);
          const on = y <= reach;
          li.toggleAttribute("data-lit", on);
          if (on) n++;
        });
        if (n !== lit && nowRef.current) nowRef.current.textContent = pad(Math.max(1, n));
        lit = n;
      };
      apply(0);
      const st = ScrollTrigger.create({
        trigger: list,
        start: "top 62%",
        end: "bottom 62%",
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
      return () => {
        st.kill();
        delete list.dataset.live;
        countRef.current?.removeAttribute("data-live");
        list.style.removeProperty("--fill");
        items.forEach((li) => li.removeAttribute("data-lit"));
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section aria-labelledby="mechanisms-title" className="band relative isolate overflow-x-clip">
      <div className="wrap grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <Kicker>How we deliver</Kicker>
            <Reveal id="mechanisms-title" className="display t-h2 mt-5 max-w-[12ch]">
              Our delivery mechanisms.
            </Reveal>
            <p ref={countRef} aria-hidden="true" className={`culm-count mt-10 items-baseline gap-2`}>
              <span ref={nowRef} className="t-figure text-sky-deep">
                01
              </span>
              <span className="t-lede text-mute">/ {pad(mechanisms.length)}</span>
            </p>
            <Image
              src={sketch.src}
              alt=""
              aria-hidden="true"
              width={sketch.w}
              height={sketch.h}
              sizes="22rem"
              className="pointer-events-none mt-10 h-auto w-full max-w-[15rem] opacity-[0.12] lg:mt-12 lg:max-w-[22rem]"
            />
          </div>
        </div>
        <div ref={listRef} className={`culm-list lg:col-span-8 lg:col-start-5`}>
          <span aria-hidden="true" className="culm-track" />
          <span aria-hidden="true" data-fill className="culm-fill" />
          <ol className="m-0 list-none p-0">
          {mechanisms.map((m, i) => (
            <li key={m.title} className="culm-item">
              <span aria-hidden="true" data-mark className="culm-mark" />
              <div className="culm-body">
                <span aria-hidden="true" className="culm-num">
                  {pad(i + 1)}
                </span>
                <div className="culm-words">
                  <h3 className="t-h3">{m.title}</h3>
                  <p className="prose-line mt-3 text-mute">{m.text}</p>
                </div>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
