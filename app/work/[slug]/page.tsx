import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projectsData } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';
import { CaseStudyClient } from './case-study-client';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return buildPageMetadata({
      title: 'Case Study Not Found',
      description: 'Requested case study could not be found.',
      path: `/work/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${project.titleEn} — Case Study`,
    description: project.challengeEn,
    path: `/work/${slug}`,
    keywords: [project.titleEn, project.clientEn, ...project.techStack],
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projectsData.filter((p) => p.slug !== slug).slice(0, 4);

  return <CaseStudyClient project={project} relatedProjects={relatedProjects} />;
}
