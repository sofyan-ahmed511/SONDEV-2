import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { WorkClient } from './work-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Selected Portfolio & Engineering Case Studies',
  description:
    'Explore SONDEV SaaS platforms, luxury headless commerce architectures, and bespoke automotive & enterprise web engineering case studies.',
  path: '/work',
});

export default function WorkPage() {
  return <WorkClient />;
}
