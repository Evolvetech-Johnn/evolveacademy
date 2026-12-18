import type { MetadataRoute } from 'next';
import { COURSE_CONTENT } from '@/lib/courseContent';
import { duringBuild, getCourseWithModules, hasDb } from '@/lib/courses';
import { siteUrl } from '@/lib/site';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const urls: MetadataRoute.Sitemap = [{ url: base, changeFrequency: 'weekly', priority: 1 }];

  for (const slug of Object.keys(COURSE_CONTENT)) {
    urls.push({ url: `${base}/cursos/${slug}`, changeFrequency: 'weekly', priority: 0.9 });
    urls.push({ url: `${base}/cursos/${slug}/glossario`, changeFrequency: 'monthly', priority: 0.5 });
    if (!hasDb()) continue; // sem banco (ex.: build de CI) o sitemap sai sem as aulas
    const data = await duringBuild(() => getCourseWithModules(slug), null);
    for (const lesson of data?.modules.flatMap((m) => m.lessons).filter((l) => l.isFreePreview) ?? []) {  // aulas pagas exigem login: só as prévias entram
      urls.push({ url: `${base}/cursos/${slug}/aulas/${lesson.slug}`, changeFrequency: 'monthly', priority: 0.7 });
    }
  }
  return urls;
}
