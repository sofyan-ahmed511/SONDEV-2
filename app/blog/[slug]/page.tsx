import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articlesData } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';
import { ArticleDetailClient } from './article-detail-client';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articlesData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    return buildPageMetadata({
      title: 'Article Not Found',
      description: 'Requested technical insight article could not be found.',
      path: `/blog/${slug}`,
      type: 'article',
    });
  }

  return buildPageMetadata({
    title: article.titleEn,
    description: article.excerptEn,
    path: `/blog/${slug}`,
    type: 'article',
    keywords: [article.category, article.author, 'SONDEV Engineering Insights'],
  });
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articlesData.filter((a) => a.slug !== slug);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.titleEn,
    description: article.excerptEn,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'SONDEV',
      url: 'https://sondev.digital',
    },
    datePublished: article.date,
    articleSection: article.category,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <ArticleDetailClient article={article} relatedArticles={relatedArticles} />
    </>
  );
}
