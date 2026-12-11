import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { PrivacyClient } from './privacy-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Learn how SONDEV collects, secures, retains, and protects project inquiry and candidate data across our digital engineering platforms.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return <PrivacyClient />;
}
