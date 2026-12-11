import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { servicesData } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';
import { ServiceDetailClient } from './service-detail-client';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return buildPageMetadata({
      title: 'Capability Not Found',
      description: 'Requested engineering capability could not be found.',
      path: `/services/${slug}`,
    });
  }

  return buildPageMetadata({
    title: service.titleEn,
    description: service.descriptionEn,
    path: `/services/${slug}`,
    keywords: [service.titleEn, ...service.technologies, 'SONDEV'],
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = servicesData.filter((s) => s.slug !== slug).slice(0, 4);

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.titleEn,
    description: service.descriptionEn,
    provider: {
      '@type': 'Organization',
      name: 'SONDEV',
      url: 'https://sondev.digital',
    },
    areaServed: ['EG', 'SA', 'AE', 'Worldwide'],
    serviceType: service.badge,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ServiceDetailClient service={service} otherServices={otherServices} />
    </>
  );
}
