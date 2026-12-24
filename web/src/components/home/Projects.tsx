"use client";

import { useEffect, useRef } from "react";
import { projects, projectsIntro, type Project } from "@/content/site";
import { allOpen, ArrowLink, Btn, FigureValue, Kicker, OpenFigures, PartnerChips, Pic, ToConfirm } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { Uncover } from "@/components/fx/Uncover";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import "./projects.css";

const total = String(projects.length).padStart(2, "0");

function Counter({ n }: { n: string }) {
  return (
    <p className="font-mono text-sm text-night-mute">
      <span className="text-sky">{n}</span> / {total}
    </p>
  );
}

function Place({ p }: { p: Project }) {
  if (!p.location) return <ToConfirm />;
  return (
    <p className="t-small mt-2 flex flex-wrap items-center gap-2 text-night-mute">
      {p.location}
      {p.locationNote ? <ToConfirm>{p.locationNote}</ToConfirm> : null}
    </p>
  );
}

/** Project 01, with its confirmed figures, fields and partners. */
function Featured({ p }: { p: Project }) {
  return (
    <article aria-labelledby={`project-${p.n}`} className="proj-panel proj-featured grid gap-8 lg:grid-cols-12 lg:gap-x-[clamp(2rem,4vw,4rem)]">
      <Uncover className="proj-frame aspect-[3/2] lg:col-span-6 lg:row-span-2 lg:aspect-[4/5]">
        <Pic img={p.photo} sizes="(min-width: 1024px) 40vw, 100vw" />
      </Uncover>
      <div className="proj-info lg:col-span-6">
        <Counter n={p.n} />
        <h3 id={`project-${p.n}`} className="display mt-4 text-[clamp(2rem,3.2vw,3rem)] leading-[1.05]">
          {p.title}
        </h3>
        <Place p={p} />
        <p className="prose-line mt-5 text-night-mute">{p.text}</p>
        <dl className="mt-6 grid gap-2 border-t border-night-line pt-5 t-small">
          {p.fields.map((f) => (
            <div key={f.label} className="flex flex-wrap gap-x-3">
              <dt className="font-mono text-night-mute">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <PartnerChips names={p.partners} className="mt-6" />
        <Btn href={`/solutions/${Number(p.n)}`} className="mt-7">
          See Solution {p.n}
        </Btn>
      </div>
      <dl
        aria-label={`${p.title}: targets`}
        className="proj-figs grid grid-cols-2 [&_dt]:text-night-mute gap-x-6 gap-y-8 lg:col-span-6 lg:col-start-7 [&_dd]:text-[clamp(2.2rem,3.4vw,3.4rem)] [&>div]:border-t [&>div]:border-night-line [&>div]:pt-4"
      >
        {p.figures.map((f) => (
          <FigureValue key={f.label} f={f} />
        ))}
      </dl>
    </article>
  );
}

/** Projects 02 and 03: their figures are still to confirm. */
function Other({ p }: { p: Project }) {
  return (
    <article aria-labelledby={`project-${p.n}`} className="proj-panel proj-other grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-[clamp(2rem,4vw,4rem)]">
      <Uncover className="proj-frame aspect-[3/2] lg:col-span-7">
        <Pic img={p.photo} sizes="(min-width: 1024px) 46vw, 100vw" />
      </Uncover>
      <div className="proj-info lg:col-span-5">
        <Counter n={p.n} />
        <h3 id={`project-${p.n}`} className="display mt-4 text-[clamp(2rem,3.2vw,3rem)] leading-[1.05]">
          {p.title}
        </h3>
        <Place p={p} />
        <p className="prose-line mt-5 text-night-mute">{p.text}</p>
        {allOpen(p.figures) ? (
          <OpenFigures figs={p.figures} className="mt-6 border-t border-night-line pt-5" />
        ) : (
          <dl aria-label={`${p.title}: targets`} className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 [&_dt]:text-night-mute border-t border-night-line pt-5">
            {p.figures.map((f) => (
              <FigureValue key={f.label} f={f} className="[&_dd]:text-[2rem]" />
            ))}
          </dl>
        )}
        <ArrowLink href={`/solutions/${Number(p.n)}`} className="mt-5">
          See Solution {p.n}
        </ArrowLink>
      </div>
    </article>
  );
}

/**
 * The page's one scroll moment: on a wide screen the section holds still and
 * the three projects slide past, planting to soil to material, with a rule
 * that fills as you go. Everywhere else, and with reduced motion, they stack.
 */
export function Projects() {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)", () => {
      const p = pin.current;
      const t = track.current;
      if (!p || !t) return;
      p.dataset.track = "on";
      const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
      gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: p,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      ScrollTrigger.refresh();
      return () => {
        delete p.dataset.track;
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="projects" data-header-dark aria-labelledby="projects-title" className="on-night pt-[var(--band)] pb-[var(--band)]">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Kicker>Our projects</Kicker>
          <Reveal id="projects-title" className="display t-h2 mt-5">
            {projectsIntro.title}
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <p className="prose-line text-night-mute">{projectsIntro.text}</p>
          <ArrowLink href="/our-approach#projects" className="mt-4 text-sky">
            All our projects
          </ArrowLink>
        </div>
      </div>

      <div ref={pin} className="proj-pin mt-[clamp(3rem,6vw,5rem)]">
        <div ref={track} className="proj-track wrap grid gap-[clamp(4rem,9vw,7rem)] will-change-transform">
          <Featured p={projects[0]} />
          {projects.slice(1).map((p) => (
            <Other key={p.n} p={p} />
          ))}
        </div>
        <div aria-hidden="true" className="proj-progress wrap mt-5 w-full items-center gap-4">
          <span className="relative h-px flex-1 bg-night-line">
            <span ref={bar} className="absolute inset-0 origin-left bg-sky" style={{ transform: "scaleX(0)" }} />
          </span>
        </div>
      </div>
    </section>
  );
}
