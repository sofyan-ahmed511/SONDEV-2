import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { PricingClient } from './pricing-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Engagement Models & Transparent Pricing',
  description:
    'Explore SONDEV milestone-based project engagements, dedicated pods, and full IP source code ownership pricing models.',
  path: '/pricing',
});

export default function PricingPage() {
  return <PricingClient />;
}
