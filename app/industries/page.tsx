import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { IndustriesClient } from './industries-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Industries We Engineer For',
  description:
    'Domain-specific enterprise software architectures for Banking & Fintech, Energy, Education, Healthcare, Real Estate, Logistics, and Headless Retail.',
  path: '/industries',
});

export default function IndustriesPage() {
  return <IndustriesClient />;
}
