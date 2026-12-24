import type { Metadata } from 'next';
import { Cop32View } from '@/components/Cop32View';

export const metadata: Metadata = {
  title: 'COP 32 · Bamboo Cloud Pavilion',
  description: 'Join African Bamboo at the Bamboo Cloud Pavilion in Addis Ababa for COP 32.'
};

export default function Cop32Page() {
  return <Cop32View />;
}
