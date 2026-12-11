import { MetadataRoute } from 'next';
import { servicesData, projectsData, articlesData } from '@/lib/data';
import { offshorePagesData } from '@/lib/offshore-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || 'https://sondev.digital';

  const staticPages = [
    '',
    '/services',
    '/offshore-teams',
    '/industries',
    '/entrepreneurs',
    '/work',
    '/about',
    '/process',
    '/pricing',
    '/careers',
    '/blog',
    '/contact',
    '/get-started',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const servicePages = servicesData.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const offshorePages = Object.keys(offshorePagesData)
    .filter((slug) => slug !== 'overview')
    .map((slug) => ({
      url: `${baseUrl}/offshore-teams/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    }));

  const projectPages = projectsData.map((p) => ({
    url: `${baseUrl}/work/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const articlePages = articlesData.map((a) => ({
    url: `${baseUrl}/blog/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages, ...offshorePages, ...projectPages, ...articlePages];
}
