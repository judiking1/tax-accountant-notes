import type { MetadataRoute } from 'next';

import { subjects } from '@/content/subjects';
import { getPublishedPosts, getUsedTagsSorted } from '@/lib/content';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/posts`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/tags`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${SITE_URL}/about`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const subjectPaths: MetadataRoute.Sitemap = subjects.map((s) => ({
    url: `${SITE_URL}/subjects/${encodeURIComponent(s.slug)}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const postPaths: MetadataRoute.Sitemap = getPublishedPosts().map((p) => ({
    url: `${SITE_URL}/posts/${encodeURIComponent(p.slug)}`,
    lastModified: p.updatedAt ?? p.publishedAt,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const tagPaths: MetadataRoute.Sitemap = getUsedTagsSorted().map(({ slug }) => ({
    url: `${SITE_URL}/tags/${encodeURIComponent(slug)}`,
    changeFrequency: 'weekly',
    priority: 0.5,
  }));

  return [...staticPaths, ...subjectPaths, ...postPaths, ...tagPaths];
}
