import React from 'react';
import type { Metadata } from 'next';
import { offshorePagesData } from '@/lib/offshore-data';
import { OffshorePageView } from '@/components/offshore/offshore-page-view';
import { buildPageMetadata } from '@/lib/seo';

const overviewData = offshorePagesData['overview'];

export const metadata: Metadata = buildPageMetadata({
  title: overviewData.titleEn,
  description: overviewData.heroDescEn,
  path: '/offshore-teams',
  keywords: ['Offshore Development Teams Egypt', 'Hire Dedicated Engineers', 'Remote Software Squads'],
});

export default function OffshoreTeamsOverviewPage() {
  return <OffshorePageView data={overviewData} />;
}
