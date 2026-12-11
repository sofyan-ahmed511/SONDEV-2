import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { AboutClient } from './about-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'About SONDEV — Engineering Studio & Philosophy',
  description:
    'Founded in 2004, SONDEV builds high-performance Next.js platforms, mobile products, and dedicated remote engineering teams across Cairo, Dubai, and Riyadh.',
  path: '/about',
});

export default function AboutPage() {
  return <AboutClient />;
}
