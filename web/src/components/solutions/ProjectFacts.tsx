import type { Project } from "@/content/site";
import { allOpen, FigureValue, OpenFigures, PartnerChips, ToConfirm } from "@/components/ui";

/** Where a project is, with the team's open note when the place is not settled. */
export function ProjectPlace({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <p className={`t-small flex flex-wrap items-center gap-x-2 gap-y-1 text-mute ${className}`}>
      {project.location ?? <ToConfirm />}
      {project.locationNote ? <ToConfirm>{project.locationNote}</ToConfirm> : null}
    </p>
  );
}

/** The project's record fields (species, standard, registry…), read as a register. */
export function ProjectFields({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <dl className={`border-t border-current/15 ${className}`}>
      {project.fields.map((f) => (
        <div key={f.label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 border-b border-current/15 py-3.5 sm:grid-cols-[9rem_minmax(0,1fr)]">
          <dt className="t-small text-mute">{f.label}</dt>
          <dd className="font-medium">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Figures: confirmed ones count up; open ones say "to confirm". */
export function ProjectFigures({ project, className = "" }: { project: Project; className?: string }) {
  if (allOpen(project.figures)) return <OpenFigures figs={project.figures} className={className} />;
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-10 ${project.figures.length > 3 ? "lg:grid-cols-4" : "sm:grid-cols-3"} ${className}`}>
      {project.figures.map((f) => (
        <FigureValue key={f.label} f={f} />
      ))}
    </dl>
  );
}

export function ProjectPartners({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <div aria-label={`${project.title} partners`} role="group" className={className}>
      <PartnerChips names={project.partners} />
    </div>
  );
}
