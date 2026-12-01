import { MetadataRoute } from 'next';
import { publishedPosts } from '@/lib/publishedPosts';
import siteMetadata from '@/data/siteMetadata';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl.replace(/\/$/, '');
  const latestPostDate = publishedPosts.reduce((latest, post) => {
    const candidate = post.lastmod || post.date;
    return candidate > latest ? candidate : latest;
  }, '2026-07-28T00:00:00.000Z');

  const blogRoutes: MetadataRoute.Sitemap = publishedPosts.map((post) => ({
    url: `${siteUrl}/${post.path}`,
    lastModified: post.lastmod || post.date,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: latestPostDate, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${siteUrl}/about`, lastModified: latestPostDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/projects`, lastModified: latestPostDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/blog`, lastModified: latestPostDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/now`, lastModified: latestPostDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/library`, lastModified: latestPostDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/tags`, lastModified: latestPostDate, changeFrequency: 'monthly', priority: 0.5 },
  ];

  return [...staticRoutes, ...blogRoutes];
}
