import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { CareersPortalClient } from '@/components/careers/careers-portal-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Careers & Engineering Talent Network',
  description:
    'Join SONDEV top 1% engineering talent across Cairo, Dubai, Riyadh, and remote roles. Explore Staff AI, Full-Stack Next.js, Mobile, SRE, and Design Systems positions.',
  path: '/careers',
  keywords: ['SONDEV Careers', 'Remote Software Engineer Jobs', 'Next.js Engineer', 'AI Systems Engineer Egypt'],
});

export default function CareersPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-40 text-center font-mono text-sm text-[#0066FF]">
          Loading Careers Portal...
        </div>
      }
    >
      <CareersPortalClient />
    </Suspense>
  );
}
