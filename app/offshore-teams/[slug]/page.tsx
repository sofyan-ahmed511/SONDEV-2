import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { offshorePagesData } from '@/lib/offshore-data';
import { OffshorePageView } from '@/components/offshore/offshore-page-view';
import { buildPageMetadata } from '@/lib/seo';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(offshorePagesData)
    .filter((slug) => slug !== 'overview')
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = offshorePagesData[slug];
  if (!data) {
    return buildPageMetadata({
      title: 'Offshore Team Capability Not Found',
      description: 'Requested offshore engineering model could not be found.',
      path: `/offshore-teams/${slug}`,
    });
  }

  return buildPageMetadata({
    title: data.titleEn,
    description: data.heroDescEn,
    path: `/offshore-teams/${slug}`,
    keywords: ['Offshore Engineering', data.badgeEn, 'Egypt Tech Talent', 'SONDEV'],
  });
}

export default async function OffshoreTeamSlugPage({ params }: Props) {
  const { slug } = await params;
  const data = offshorePagesData[slug];

  if (!data) {
    notFound();
  }

  return <OffshorePageView data={data} />;
}
