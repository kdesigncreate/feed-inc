import type { MetadataRoute } from 'next';
import { articles } from '@/lib/staticData';

const baseUrl = 'https://www.feed-inc.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...['/', '/company/', '/services/', '/cases/', '/knowledge/'].map((path) => ({ url: baseUrl + path })),
    ...articles.map((a) => ({ url: `${baseUrl}/knowledge/${a.slug}/`, lastModified: a.updated_at })),
  ];
}
