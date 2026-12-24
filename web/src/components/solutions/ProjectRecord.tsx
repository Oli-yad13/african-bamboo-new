import type { Project } from "@/content/site";
import { Kicker, Pic } from "@/components/ui";
import { Reveal } from "@/components/fx/Reveal";
import { Uncover } from "@/components/fx/Uncover";
import { ProjectFields, ProjectFigures, ProjectPartners, ProjectPlace } from "./ProjectFacts";

/** "Where this solution is at work.": the project's record, on navy. */
export function ProjectRecord({ project }: { project: Project }) {
  return (
    <section data-header-dark aria-labelledby="project-title" className="on-night band">
      <div className="wrap">
        <Kicker>Our project</Kicker>
        <Reveal id="project-title" className="display t-h2 mt-5 max-w-[16ch]">
          Where this solution is at work.
        </Reveal>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-10 lg:grid-cols-12">
          <Uncover className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[36rem]">
            <Pic img={project.photo} sizes="(min-width: 1472px) 52rem, (min-width: 1024px) 56vw, 100vw" />
          </Uncover>
          <div className="flex flex-col lg:col-span-5 lg:pt-2">
            <ProjectPlace project={project} />
            <h3 className="display mt-3 text-[clamp(1.9rem,3vw,3rem)] leading-[1.05] tracking-[-0.035em]">{project.title}</h3>
            <p className="prose-line mt-5 text-night-mute">{project.text}</p>
            <ProjectFields project={project} className="mt-8 lg:mt-auto lg:pt-0" />
          </div>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-y-10 border-t border-night-line pt-[clamp(2rem,4vw,3rem)] lg:grid-cols-12 lg:gap-x-12">
          <ProjectFigures project={project} className="lg:col-span-8" />
          <ProjectPartners project={project} className="lg:col-span-4 lg:self-end [&_ul]:lg:justify-end" />
        </div>
      </div>
    </section>
  );
}
