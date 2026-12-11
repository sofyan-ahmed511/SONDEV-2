import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { EntrepreneursClient } from './entrepreneurs-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Venture Co-Building & Tech Co-Founder Partnerships',
  description:
    'Launch your startup MVP in 60 days through SONDEV revenue-share venture co-building or CTO-level engineering partnerships.',
  path: '/entrepreneurs',
});

export default function EntrepreneursPage() {
  return <EntrepreneursClient />;
}
