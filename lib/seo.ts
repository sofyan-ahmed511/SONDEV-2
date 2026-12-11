import type { Metadata } from 'next';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = 'website',
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: `${title} | SONDEV`,
      description,
      url: path,
      siteName: 'SONDEV',
      type,
      locale: 'en_US',
      alternateLocale: 'ar_EG',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | SONDEV`,
      description,
    },
  };
}
