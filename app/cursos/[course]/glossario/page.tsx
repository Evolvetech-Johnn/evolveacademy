import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LessonText from '@/components/LessonText';
import { COURSE_CONTENT } from '@/lib/courseContent';
import { getGlossary } from '@/lib/glossary';

// O glossário vem do próprio markdown do curso: gerado no build, sem banco. Curso desconhecido = 404.
export const dynamicParams = false;

interface GlossaryPageProps {
  params: Promise<{ course: string }>;
}

export function generateStaticParams() {
  return Object.keys(COURSE_CONTENT).map((course) => ({ course }));
}

export async function generateMetadata({ params }: GlossaryPageProps): Promise<Metadata> {
  const { course } = await params;
  const content = COURSE_CONTENT[course];
  if (!content) return {};
  const title = `Glossário do curso de ${content.name}`;
  const description = `Definições curtas dos termos usados no curso de ${content.name} da Evolveacademy.`;
  const url = `/cursos/${course}/glossario`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, type: 'website', url } };
}

export default async function GlossaryPage({ params }: GlossaryPageProps) {
  const { course } = await params;
  const content = COURSE_CONTENT[course];
  if (!content) notFound();
  const entries = getGlossary(course);

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main id="conteudo" tabIndex={-1} className="max-w-3xl mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-16">
        <Link href={`/cursos/${course}`} className="text-accent-secondary-strong font-medium hover:underline">
          ← Voltar para o curso
        </Link>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-base mt-4 mb-2 leading-snug">
          Glossário do curso de {content.name}
        </h1>
        <p className="text-text mb-8">{entries.length} termos usados ao longo das aulas.</p>

        <dl className="space-y-6">
          {entries.map(({ term, definition }, i) => (
            <div key={term} id={`termo-${i + 1}`} className="scroll-mt-24">
              <dt className="font-semibold text-base text-lg">{term}</dt>
              <dd className="mt-1">
                <LessonText text={definition} />
              </dd>
            </div>
          ))}
        </dl>
      </main>
      <Footer />
    </div>
  );
}
