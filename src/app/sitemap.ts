import type { MetadataRoute } from 'next';
import { publicRoutes, siteOrigin } from '@/lib/seo';
import { searchPages } from '@/data/search';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map(route => ({ url: siteOrigin + route, lastModified: searchPages[route]?.modified }));
}
