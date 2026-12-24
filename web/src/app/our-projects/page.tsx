import type { Metadata } from 'next';
import { ProjectsView } from '@/components/ProjectsView';

export const metadata: Metadata = {
  title: 'Our Projects',
  description: 'Explore African Bamboo restoration, soil carbon, and bio-composite manufacturing project dossiers.'
};

export default function OurProjectsPage() {
  return <ProjectsView />;
}
