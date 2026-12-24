import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Figure } from "@/components/Figure";
import { PageIntro } from "@/components/PageIntro";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { Ink } from "@/components/pages/Ink";
import { DotGrid } from "@/components/pages/Graphics";
import { approach, impact, projectPhoto, projects, site, solutionInk, solutionShort, solutionSlug } from "@/content/site";
import { placeCase } from "@/content/format";

export const metadata: Metadata = {
  title: "Our projects",
  description: site.projectsIntro,
};

/* The aggregate strip from the brief. Two figures are confirmed elsewhere in
   the client's copy; the other two wait for project data. Each card carries
   a dot grid drawn from its own figure; a pending figure has an empty grid. */
const atScale: { value: string | null; label: string; dots: number; filled: number; key?: string }[] = [
  { value: null, label: "hectares restored", dots: 60, filled: 0 },
  { value: `About ${impact.farmers}`, label: "smallholder farmers", dots: 80, filled: 80, key: "One dot, 100 farmers" },
  { value: null, label: "tCO₂e sequestered and removed", dots: 60, filled: 0 },
  { value: impact.msmes, label: "MSMEs led by women and youth", dots: 40, filled: 40, key: "One dot, 10 enterprises" },
];

const programs = [
  { role: "Registries and standards", names: "Verra VM0047 (ARR), Isometric, European certification standards" },
  { role: "Strategic partners", names: "DEG, RVO (Impact Clusters), P4G, SECA" },
  { role: "Commercial partners", names: "Saint-Gobain, P4G" },
];

/* Where each photograph is best cropped in a wide frame. */
const crop: Record<number, string> = { 1: "50% 40%", 2: "50% 55%", 3: "50% 62%" };

export default function ProjectsPage() {
  return (
    <>
      <PageIntro title="Our projects" lede={site.projectsIntro} />

      <section aria-labelledby="at-scale" className="wrap">
        <h2 id="at-scale" className="sr-only">
          Impact at scale
        </h2>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {atScale.map((f) => (
            <div key={f.label} className="card flex flex-col p-5">
              <dt className="t-small text-mute">{f.label}</dt>
              <dd className="serif mt-2 text-[clamp(2rem,3vw,2.75rem)] leading-none tracking-[-0.03em] tabular-nums">
                {f.value ?? (
                  <span className="pending text-[1rem]" title="Figure to be confirmed by African Bamboo">
                    to confirm
                  </span>
                )}
              </dd>
              <dd className="mt-auto pt-6 text-ink">
                <DotGrid count={f.dots} filled={f.filled} cols={20} className="max-w-none" />
                <span className="t-small mt-2 block text-mute">{f.key ?? "Grid fills when the figure is confirmed"}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <StoryThread>
        {projects.map((p) => {
          const a = approach[p.solutionId - 1];
          const details = [
            ...p.chips.map((chip) => {
              const [k, ...rest] = chip.split(":");
              return [k.trim(), rest.join(":").trim()] as [string, string];
            }),
            ["Registry", p.registry] as [string, string],
            ["Strategic partners", p.strategicPartners] as [string, string],
            ...(p.commercialPartners ? [["Commercial partners", p.commercialPartners] as [string, string]] : []),
          ].filter(([k, v], _, all) => v && !(k === "Registry" && all.some(([k2, v2]) => k2 !== k && v2 === v)));

          return (
            <section
              key={p.id}
              id={`project-${p.id}`}
              aria-labelledby={`project-${p.id}-title`}
              className="scroll-mt-24 pt-[clamp(3.5rem,7vw,6rem)]"
            >
              <div className="wrap">
                <Chapter n={p.id}>{placeCase(p.location)}</Chapter>

                {/* The project, seen wide. */}
                <div className="on-night relative mt-4 overflow-hidden rounded-frame bg-night text-paper">
                  <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
                    <Image
                      src={projectPhoto[p.id].src}
                      alt={projectPhoto[p.id].alt}
                      fill
                      preload={p.id === 1}
                      sizes="(min-width: 1480px) 1400px, 96vw"
                      className="object-cover"
                      style={{ objectPosition: crop[p.id] }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(to_top,rgb(10_26_62/0.85)_0%,rgb(10_26_62/0.3)_38%,transparent_65%)]"
                    />
                    <h2
                      id={`project-${p.id}-title`}
                      className="serif t-page absolute inset-x-0 bottom-0 max-w-[16ch] p-[clamp(1.25rem,3.5vw,3rem)]"
                    >
                      {p.title}
                    </h2>
                  </div>
                </div>

                <div className="mt-[clamp(1.75rem,3.5vw,3rem)] grid gap-x-10 gap-y-10 lg:grid-cols-12">
                  {/* Problem, response and what is tracked, read down one ruled column. */}
                  <dl className="lg:col-span-7">
                    <div className="grid gap-x-8 gap-y-2 border-t border-rule py-6 sm:grid-cols-[9rem_1fr]">
                      <dt className="t-small pt-1 text-mute">The problem</dt>
                      <dd>
                        <span className="font-medium">{a.problemTitle}.</span>{" "}
                        <span className="text-mute">{a.problemText}</span>
                      </dd>
                    </div>
                    <div className="grid gap-x-8 gap-y-2 border-t border-rule py-6 sm:grid-cols-[9rem_1fr]">
                      <dt className="t-small pt-1 text-mute">What we do</dt>
                      <dd className="t-lede">{p.description}</dd>
                    </div>
                    <div className="grid gap-x-8 gap-y-2 border-y border-rule py-6 sm:grid-cols-[9rem_1fr]">
                      <dt className="t-small pt-1 text-mute">What changes</dt>
                      <dd>
                        <ul className="flex flex-wrap gap-2">
                          {p.figures.map((f) => (
                            <li key={f} className="rounded-full bg-cloud px-4 py-2.5">
                              <Figure text={f} />
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  </dl>

                  {/* The record: the drawing of the method, and who stands behind it. */}
                  <aside aria-label={`${p.title}: project record`} className="card self-start overflow-hidden lg:col-span-5">
                    <div className="bg-cloud px-4 pt-4">
                      <Ink name={solutionInk[p.solutionId]} showNotes={false} sizes="(min-width: 1024px) 34vw, 100vw" />
                    </div>
                    <dl className="px-[clamp(1.25rem,2.2vw,1.75rem)] pt-2">
                      {details.map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-x-4 border-b border-rule py-3">
                          <dt className="t-small pt-0.5 text-mute">{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                      <div className="grid grid-cols-[8.5rem_1fr] gap-x-4 py-3">
                        <dt className="t-small pt-0.5 text-mute">Funders</dt>
                        <dd>
                          <span className="pending">to confirm</span>
                        </dd>
                      </div>
                    </dl>
                    <p className="border-t border-rule px-[clamp(1.25rem,2.2vw,1.75rem)] py-4">
                      <Link href={solutionSlug(p.solutionId)} className="link inline-flex min-h-11 items-center">
                        {solutionShort[p.solutionId]}
                      </Link>
                    </p>
                  </aside>
                </div>
              </div>
            </section>
          );
        })}

        <section
          aria-labelledby="programs"
          className="wash-low mx-[clamp(0.75rem,1.5vw,1.5rem)] mt-[clamp(3.5rem,7vw,6rem)] mb-[clamp(2.5rem,5vw,4rem)] overflow-hidden rounded-[clamp(1.25rem,2.5vw,2.25rem)]"
        >
          <div className="wrap py-[clamp(3rem,6vw,5rem)]">
            <Chapter n={4}>Who holds us to it</Chapter>
            <h2 id="programs" className="serif t-h2 mt-4">
              Standards and partners
            </h2>
            <dl className="mt-[clamp(1.75rem,3.5vw,2.75rem)] grid gap-3 md:grid-cols-3">
              {programs.map((g) => (
                <div key={g.role} className="card flex flex-col p-[clamp(1.25rem,2vw,1.75rem)]">
                  <dt className="t-small text-mute">{g.role}</dt>
                  <dd className="t-h3 mt-6 font-normal">{g.names}</dd>
                </div>
              ))}
            </dl>
            <p className="t-small mt-5 text-mute">Partner and program logos will be added here once the files are supplied.</p>
          </div>
        </section>
      </StoryThread>
    </>
  );
}
