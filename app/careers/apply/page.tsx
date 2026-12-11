import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { CareersPortalClient } from '@/components/careers/careers-portal-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Apply for an Engineering Position',
  description:
    'Submit your technical profile, architecture assessment, and resume to join SONDEV engineering squads.',
  path: '/careers/apply',
});

export default function CareersApplyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-40 text-center font-mono text-sm text-[#0066FF]">
          Loading Candidate Application...
        </div>
      }
    >
      <CareersPortalClient />
    </Suspense>
  );
}
