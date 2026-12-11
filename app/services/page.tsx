import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { ServicesClient } from './services-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Digital Capabilities & Software Engineering Services',
  description:
    'Explore SONDEV 14 specialized engineering capabilities: Custom Next.js websites, mobile apps, e-commerce, cloud hosting, school & eLearning systems, and branding.',
  path: '/services',
});

export default function ServicesPage() {
  return <ServicesClient />;
}
