import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import CourseHero from '../../../components/CourseHero';
import Benefits from '../../../components/Benefits';
import ModuleAccordion from '../../../components/ModuleAccordion';
import SocialProof from '../../../components/SocialProof';
import Faq from '../../../components/Faq';
import CourseCtaFinal from '../../../components/CourseCtaFinal';
import JsonLd from '../../../components/JsonLd';
import { getCourseWithModules, hasDb } from '../../../lib/courses';
import { COURSE_CONTENT } from '../../../lib/courseContent';
import { getGlossary } from '../../../lib/glossary';
import { siteUrl } from '../../../lib/site';

// Conteúdo estável: página estática, regenerada a cada hora (ou na hora, via /api/revalidate depois do seed).
export const revalidate = 3600;

interface CoursePageProps {
  params: Promise<{ course: string }>;
}

export async function generateStaticParams() {
  // sem credenciais ou com o banco fora do ar nada é pré-renderizado; as páginas nascem sob demanda
  if (!hasDb()) return [];
  const slugs = Object.keys(COURSE_CONTENT);
  try {
    await Promise.all(slugs.map(getCourseWithModules));
  } catch {
    return [];
  }
  return slugs.map((course) => ({ course }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { course } = await params;
  const content = COURSE_CONTENT[course];
  if (!content) return {};
  return {
    title: { absolute: content.metaTitle },
    description: content.metaDescription,
    alternates: { canonical: `/cursos/${course}` },
    openGraph: { title: content.metaTitle, description: content.metaDescription, type: 'website', url: `/cursos/${course}` },
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { course } = await params;
  const content = COURSE_CONTENT[course];
  if (!content) notFound();

  const data = await getCourseWithModules(course);
  if (!data) notFound();

  const { modules } = data;
  const firstLessonSlug =
    modules.flatMap((m) => m.lessons).find((l) => l.isFreePreview)?.slug ?? modules[0]?.lessons[0]?.slug ?? '';
  const price = Number(data.course.price ?? 0) || null;
  const glossaryCount = getGlossary(course).length;

  const benefits = content.benefits.map(({ iconPath, title, description }) => ({
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
      </svg>
    ),
    title,
    description,
  }));

  return (
    <div className="min-h-screen bg-surface">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: data.course.title,
          description: content.metaDescription,
          url: `${siteUrl()}/cursos/${course}`,
          inLanguage: 'pt-BR',
          isAccessibleForFree: false, // só a primeira aula é prévia; o resto exige assinatura
          ...(price ? { offers: { '@type': 'Offer', price: String(price), priceCurrency: 'BRL', category: 'Subscription', url: `${siteUrl()}/assinar/${course}` } } : {}),
          provider: { '@type': 'Organization', name: 'EvolveTech Solutions', url: siteUrl() },
          hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online' },
        }}
      />
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <CourseHero course={course} title={content.heroTitle} text={content.heroText} lessonCount={modules.reduce((n, m) => n + m.lessons.length, 0)} freeLessonSlug={firstLessonSlug} price={price} />
        <Benefits
          id="o-que-voce-aprende"
          title="O que você vai aprender"
          subtitle={content.benefitsSubtitle}
          items={benefits}
        />
        {content.project && (
          <section id="projeto" aria-labelledby="projeto-titulo" className="py-10 md:py-14">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 pl-6 sm:pl-8 md:pl-20">
              <h2 id="projeto-titulo" className="text-2xl md:text-3xl font-bold text-base mb-3">
                {content.project.title}
              </h2>
              <p className="text-text mb-4 max-w-3xl">{content.project.text}</p>
              <a
                href={content.project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent-primary-strong hover:underline"
              >
                {content.project.label} →
              </a>
            </div>
          </section>
        )}
        <ModuleAccordion
          course={course}
          modules={modules}
          hooks={content.moduleHooks}
          subtitle={content.modulesSubtitle}
        />
        {glossaryCount > 0 && (
          <section id="glossario" aria-labelledby="glossario-titulo" className="py-10 md:py-14">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 pl-6 sm:pl-8 md:pl-20">
              <h2 id="glossario-titulo" className="text-2xl md:text-3xl font-bold text-base mb-3">
                Glossário do curso
              </h2>
              <p className="text-text mb-4">
                {glossaryCount} termos que aparecem ao longo das aulas, com definição curta para consulta rápida.
              </p>
              <Link
                href={`/cursos/${course}/glossario`}
                className="font-semibold text-accent-primary-strong hover:underline"
              >
                Abrir o glossário →
              </Link>
            </div>
          </section>
        )}
        <SocialProof authorities={content.authorities} text={content.trustText} />
        <Faq items={content.faq} />
        <CourseCtaFinal course={course} title={content.ctaTitle} text={content.ctaText} freeLessonSlug={firstLessonSlug} price={price} />
      </main>
      <Footer />
    </div>
  );
}
