// URL pública do site (canonical, sitemap, Open Graph). SITE_URL tem prioridade; na Vercel,
// cai no domínio de produção do projeto; localmente, em localhost.
export function siteUrl(): string {
  const explicit = process.env.SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : 'http://localhost:3000';
}
