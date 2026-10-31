import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard', '/cursos-admin', '/settings', '/admin-login', '/api/', '/exemplos/'],
      },
    ],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
