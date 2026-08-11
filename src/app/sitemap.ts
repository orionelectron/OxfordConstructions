import type { MetadataRoute } from 'next';
import { getAllProjects, getAllSpecialists, getAllPosts } from '@/lib/queries';

const SITE = 'https://oxfordconstructions.com.np';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE}/projects`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE}/specialists`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/news`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
  ];

  const projects = getAllProjects().map((p: any) => ({
    url: `${SITE}/projects/${p.slug}`,
    lastModified: new Date(p.updated_at || p.created_at || now),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const specialists = getAllSpecialists().map((s: any) => ({
    url: `${SITE}/specialists/${s.slug}`,
    lastModified: new Date(s.updated_at || s.created_at || now),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const posts = getAllPosts().map((post: any) => ({
    url: `${SITE}/news/${post.slug}`,
    lastModified: new Date(post.updated_at || post.published_at || now),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projects, ...specialists, ...posts];
}
