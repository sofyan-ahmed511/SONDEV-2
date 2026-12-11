import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { BlogClient } from './blog-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Engineering Insights & Digital Growth Publication',
  description:
    'Peer-reviewed engineering benchmarks, Core Web Vitals optimization guides, design systems, and architectural insights from SONDEV.',
  path: '/blog',
});

export default function BlogPage() {
  return <BlogClient />;
}
