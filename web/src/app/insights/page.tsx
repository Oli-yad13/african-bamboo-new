import type { Metadata } from 'next';
import { InsightsView } from '@/components/InsightsView';

export const metadata: Metadata = {
  title: 'Insights & Press',
  description: 'Field briefings, research articles, and international press coverage of African Bamboo.'
};

export default function InsightsPage() {
  return <InsightsView />;
}
