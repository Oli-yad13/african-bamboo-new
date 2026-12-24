import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutions, solutionById } from "@/content/site";
import { sketches } from "@/content/media";
import { CtaBand } from "@/components/CtaBand";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import { Culm } from "@/components/solutions/Culm";
import { ProjectRecord } from "@/components/solutions/ProjectRecord";
import { OtherSolutions } from "@/components/solutions/OtherSolutions";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ id: String(s.id) }));
}

const find = (id: string) => (/^[123]$/.test(id) ? solutionById(Number(id)) : undefined);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = find((await params).id);
  if (!solution) return {};
  return {
    title: solution.title,
    description: solution.lede,
    openGraph: { title: solution.title, description: solution.lede, images: [{ url: solution.photo.src }] },
  };
}

/** One faint hand sketch per solution, behind the delivery mechanisms. */
const sketchFor = { 1: sketches.agroforestry, 2: sketches.biochar, 3: sketches.press } as const;

export default async function SolutionPage({ params }: Props) {
  const solution = find((await params).id);
  if (!solution) notFound();
  const others = solutions.filter((s) => s.id !== solution.id);

  return (
    <>
      <SolutionHero solution={solution} />
      <Culm mechanisms={solution.mechanisms} sketch={sketchFor[solution.id]} />
      <ProjectRecord project={solution.project} />
      <OtherSolutions others={others} />
      <CtaBand />
    </>
  );
}
