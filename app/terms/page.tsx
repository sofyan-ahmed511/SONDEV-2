import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { TermsClient } from './terms-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service & IP Handover',
  description:
    'Review SONDEV Terms of Service, Master Services Agreements (MSA), and 100% client intellectual property ownership commitments.',
  path: '/terms',
});

export default function TermsPage() {
  return <TermsClient />;
}
