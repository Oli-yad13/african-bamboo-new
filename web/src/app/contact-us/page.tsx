import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactView } from '@/components/ContactView';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Connect with African Bamboo carbon, development partner, finance, or collaboration teams.'
};

export default function ContactUsPage() {
  return (
    <Suspense fallback={<div style={{ padding: '140px 24px', textAlign: 'center' }}>Loading form…</div>}>
      <ContactView />
    </Suspense>
  );
}
