import { impactAtScale, programPartners, projects, projectsIntro, type Project } from "@/content/site";
import { allOpen, ArrowLink, FigureValue, Kicker, OpenFigures, PartnerChips, Pic } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { Uncover } from "@/components/fx/Uncover";
import { ProjectFields, ProjectFigures, ProjectPartners, ProjectPlace } from "@/components/solutions/ProjectFacts";

const Index = ({ n }: { n: string }) => (
  <p className="t-small tabular-nums text-mute">
    <span className="font-medium text-night">{n}</span> /{String(projects.length).padStart(2, "0")}
  </p>
);

/** Project 01 opens wide; its record runs in two columns beneath the photograph. */
function Featured({ project, solution }: { project: Project; solution: number }) {
  return (
    <article aria-labelledby={`project-${project.n}`}>
      <Uncover className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
        <Pic img={project.photo} sizes="(min-width: 1472px) 88rem, 100vw" className="object-[50%_40%]" />
      </Uncover>
      <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Index n={project.n} />
          <h3 id={`project-${project.n}`} className="display mt-3 text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.04] tracking-[-0.035em]">
            {project.title}
          </h3>
          <ProjectPlace project={project} className="mt-4" />
          <ArrowLink href={`/solutions/${solution}`} className="mt-6 text-sky-deep">
            {`See Solution ${String(solution).padStart(2, "0")}`}
          </ArrowLink>
        </div>
        <div className="lg:col-span-7">
          <p className="t-lede prose-line">{project.text}</p>
          <ProjectFields project={project} className="mt-8" />
        </div>
      </div>
      <ProjectFigures project={project} className="mt-[clamp(2.5rem,5vw,4rem)] border-t border-rule pt-[clamp(2rem,4vw,3rem)]" />
      <ProjectPartners project={project} className="mt-10" />
    </article>
  );
}

/** Projects 02 and 03: photograph and record side by side, the second mirrored. */
function Row({ project, solution, flip }: { project: Project; solution: number; flip?: boolean }) {
  return (
    <article aria-labelledby={`project-${project.n}`} className="grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-8 lg:grid-cols-12 lg:items-start">
      <div className={`lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-7 ${flip ? "lg:col-start-6 lg:row-start-1" : ""}`}>
        <Uncover className="aspect-[4/3]">
          <Pic img={project.photo} sizes="(min-width: 1472px) 52rem, (min-width: 1024px) 56vw, 100vw" />
        </Uncover>
      </div>
      <div className={`lg:col-span-5 ${flip ? "lg:col-start-1 lg:row-start-1" : ""}`}>
        <Index n={project.n} />
        <h3 id={`project-${project.n}`} className="display mt-3 text-[clamp(1.8rem,2.8vw,2.6rem)] leading-[1.06] tracking-[-0.032em]">
          {project.title}
        </h3>
        <ProjectPlace project={project} className="mt-4" />
        <p className="prose-line mt-5">{project.text}</p>
        <ProjectFields project={project} className="mt-7" />
        <ProjectFigures project={project} className="mt-9 [&_.t-figure]:text-[clamp(2rem,3vw,2.8rem)]" />
        <ProjectPartners project={project} className="mt-9" />
        <ArrowLink href={`/solutions/${solution}`} className="mt-6 text-sky-deep">
          {`See Solution ${String(solution).padStart(2, "0")}`}
        </ArrowLink>
      </div>
    </article>
  );
}

export function Projects() {
  const [first, second, third] = projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="band">
      <div className="wrap">
        <div className="grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Our projects</Kicker>
            <Reveal id="projects-title" className="display t-h2 mt-5">
              {projectsIntro.title}
            </Reveal>
          </div>
          <p className="prose-line text-mute lg:col-span-5">{projectsIntro.text}</p>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-y-[clamp(5rem,10vw,9rem)]">
          <Featured project={first} solution={1} />
          <Row project={second} solution={2} />
          <Row project={third} solution={3} flip />
        </div>

        <div className="mt-[clamp(5rem,10vw,9rem)] grid gap-y-12 rounded-[var(--radius-photo)] bg-mist p-[clamp(1.5rem,4.5vw,4.5rem)]">
          <div>
            <h3 className="display text-[clamp(1.8rem,2.8vw,2.6rem)] leading-[1.06] tracking-[-0.032em]">Impact at scale</h3>
            {allOpen(impactAtScale) ? (
              <OpenFigures figs={impactAtScale} className="mt-6" />
            ) : (
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
                {impactAtScale.map((f) => (
                  <FigureValue key={f.label} f={f} />
                ))}
              </dl>
            )}
          </div>
          <div className="border-t border-rule pt-10">
            <h3 className="display text-[clamp(1.8rem,2.8vw,2.6rem)] leading-[1.06] tracking-[-0.032em]">Partners and programs</h3>
            <PartnerChips names={programPartners} className="mt-6" />
          </div>
        </div>
      </div>
    </section>
  );
}
