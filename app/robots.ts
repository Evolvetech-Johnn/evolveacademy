import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard', '/cursos-admin', '/settings', '/login', '/conta', '/meus-cursos', '/alunos', '/usuarios', '/assinar', '/cadastro', '/esqueci-senha', '/redefinir-senha', '/verificar-email', '/api/', '/exemplos/'],
      },
    ],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
