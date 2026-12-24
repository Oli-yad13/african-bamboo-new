import type { Metadata } from "next";
import Link from "next/link";
import { Figure } from "@/components/Figure";
import { PageIntro } from "@/components/PageIntro";
import { Print } from "@/components/Print";
import { Chapter } from "@/components/Chapter";
import { StoryThread } from "@/components/StoryThread";
import { approach, impact, projectPhoto, projects, site, solutionArt, solutionShort, solutionSlug } from "@/content/site";
import { LeafShadow } from "@/components/LeafShadow";
import { placeCase } from "@/content/format";

export const metadata: Metadata = {
  title: "Our projects",
  description: site.projectsIntro,
};

/* The aggregate strip from the brief. Two figures are confirmed elsewhere in
   the client's copy; the other two wait for project data. */
const atScale: { value: string | null; label: string }[] = [
  { value: null, label: "hectares restored" },
  { value: `About ${impact.farmers}`, label: "smallholder farmers" },
  { value: null, label: "tCO₂e sequestered and removed" },
  { value: impact.msmes, label: "MSMEs led by women and youth" },
];

const programs = [
  { role: "Registries and standards", names: "Verra VM0047 (ARR), Isometric, European certification standards" },
  { role: "Strategic partners", names: "DEG, RVO (Impact Clusters), P4G, SECA" },
  { role: "Commercial partners", names: "Saint-Gobain, P4G" },
];

export default function ProjectsPage() {
  return (
    <>
      <PageIntro title="Our projects" lede={site.projectsIntro} />

      <section aria-labelledby="at-scale" className="wrap">
        <h2 id="at-scale" className="sr-only">
          Impact at scale
        </h2>
        <dl className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {atScale.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end border-b border-line py-6 lg:border-b-0 lg:pr-6">
              <dt className="t-small mt-3 text-mute">{f.label}</dt>
              <dd className="serif text-[clamp(2rem,3.2vw,2.9rem)] leading-none tabular-nums">
                {f.value ?? (
                  <span className="pending text-[1rem]" title="Figure to be confirmed by African Bamboo">
                    to confirm
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <StoryThread>
        {projects.map((p) => {
          const a = approach[p.solutionId - 1];
          return (
            <section
              key={p.id}
              id={`project-${p.id}`}
              aria-labelledby={`project-${p.id}-title`}
              className="scroll-mt-24 pt-[clamp(3.5rem,7vw,6.5rem)]"
            >
              <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <Print
                    photo={projectPhoto[p.id]}
                    sketch={solutionArt[p.solutionId].sketch}
                    aspect="aspect-[4/3] lg:aspect-[4/5]"
                    className="lg:sticky lg:top-28"
                    priority={p.id === 1}
                  />
                </div>

                <div className="lg:col-span-6 lg:col-start-7">
                  <Chapter n={p.id}>{placeCase(p.location)}</Chapter>
                  <h2 id={`project-${p.id}-title`} className="serif t-h2 mt-4">
                    {p.title}
                  </h2>

                  <h3 className="t-small mt-8 text-mute">The problem</h3>
                  <p className="mt-1.5">
                    <span className="font-medium">{a.problemTitle}.</span>{" "}
                    <span className="text-mute">{a.problemText}</span>
                  </p>

                  <h3 className="t-small mt-7 text-mute">What we do</h3>
                  <p className="t-lede mt-1.5">{p.description}</p>

                  <h3 className="t-small mt-7 text-mute">What changes</h3>
                  <ul className="mt-2 space-y-2">
                    {p.figures.map((f) => (
                      <li key={f} className="t-lede">
                        <Figure text={f} />
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-9">
                    {[
                      ...p.chips.map((chip) => {
                        const [k, ...rest] = chip.split(":");
                        return [k.trim(), rest.join(":").trim()] as [string, string];
                      }),
                      ["Registry", p.registry] as [string, string],
                      ["Strategic partners", p.strategicPartners] as [string, string],
                      ...(p.commercialPartners ? [["Commercial partners", p.commercialPartners] as [string, string]] : []),
                    ]
                      .filter(([k, v], idx, all) => v && !(k === "Registry" && all.some(([k2, v2]) => k2 !== k && v2 === v)))
                      .map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[9rem_1fr] gap-x-4 border-t border-line py-3">
                          <dt className="t-small pt-0.5 text-mute">{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    <div className="grid grid-cols-[9rem_1fr] gap-x-4 border-y border-line py-3">
                      <dt className="t-small pt-0.5 text-mute">Funders</dt>
                      <dd>
                        <span className="pending">to confirm</span>
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-6">
                    <Link href={solutionSlug(p.solutionId)} className="link inline-flex min-h-11 items-center">
                      {solutionShort[p.solutionId]}
                    </Link>
                  </p>
                </div>
              </div>
            </section>
          );
        })}

        <section aria-labelledby="programs" className="relative isolate mt-[clamp(3.5rem,7vw,6.5rem)] overflow-clip bg-mist">
        <LeafShadow variant="contour" className="-top-20 -right-28 h-[150%]" flip tilt={6} strength={0.07} />
        <div className="wrap band grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Chapter n={4}>Who holds us to it</Chapter>
            <h2 id="programs" className="serif t-h2 mt-4">
              Standards and partners
            </h2>
          </div>
          <dl className="lg:col-span-8">
            {programs.map((g) => (
              <div
                key={g.role}
                className="grid gap-x-8 gap-y-1 border-t border-ink/15 py-5 last:border-b sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
              >
                <dt className="t-small pt-1 text-mute">{g.role}</dt>
                <dd className="t-h3 font-normal">{g.names}</dd>
              </div>
            ))}
          </dl>
          <p className="t-small text-mute lg:col-span-8 lg:col-start-5">Partner and program logos will be added here once the files are supplied.</p>
        </div>
      </section>
      </StoryThread>
    </>
  );
}
