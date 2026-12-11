import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { ProcessClient } from './process-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Engineering Process & Delivery Lifecycle',
  description:
    'Discover SONDEV six-stage product engineering lifecycle from architectural discovery and prototyping to QA testing and zero-downtime cloud launch.',
  path: '/process',
});

export default function ProcessPage() {
  return <ProcessClient />;
}
