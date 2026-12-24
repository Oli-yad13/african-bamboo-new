import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Mission, 4-country footprint, leadership team, support staff, and advisors behind African Bamboo.'
};

export default function AboutUsPage() {
  return <AboutView />;
}
