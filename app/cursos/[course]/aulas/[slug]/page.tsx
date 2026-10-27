import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LessonText from '@/components/LessonText';
import { getCourseWithModules, getLessonBySlug, hasDb } from '@/lib/courses';
import { buildNavigation } from '@/lib/navigation';
import { COURSE_CONTENT } from '@/lib/courseContent';

// Aula é conteúdo estável: estática, regenerada a cada hora (ou na hora, via /api/revalidate depois do seed).
export const revalidate = 3600;

interface LessonPageProps {
  params: Promise<{ course: string; slug: string }>;
}

export async function generateStaticParams() {
  if (!hasDb()) return []; // sem banco no build (ex.: CI): as aulas nascem sob demanda
  const courses = await Promise.all(Object.keys(COURSE_CONTENT).map((course) => getCourseWithModules(course)));
  return courses.flatMap((data, i) =>
    (data?.modules ?? []).flatMap((m) => m.lessons).map((l) => ({ course: Object.keys(COURSE_CONTENT)[i], slug: l.slug }))
  );
}

function shorten(text: string, max = 155): string {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '') + '…';
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { course, slug } = await params;
  const content = COURSE_CONTENT[course];
  const lesson = content ? await getLessonBySlug(slug) : null;
  if (!content || !lesson || !slug.startsWith(`${course}-`)) return {};
  const title = `${lesson.title} · Curso de ${content.name}`;
  const description = shorten(lesson.objetivo);
  const url = `/cursos/${course}/aulas/${slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, type: 'article', url } };
}

const contentFields: { key: keyof NonNullable<Awaited<ReturnType<typeof getLessonBySlug>>>; label: string }[] = [
  { key: 'objetivo', label: 'Objetivo' },
  { key: 'conceito', label: 'Conceito central' },
  { key: 'aprofundamento', label: 'Aprofundamento tático' },
  { key: 'exemploPratico', label: 'Exemplo prático' },
  { key: 'contraexemplo', label: 'Contraexemplo' },
  { key: 'erroComum', label: 'Erro comum' },
  { key: 'exercicio', label: 'Exercício de fixação' },
  { key: 'paraIrAlem', label: 'Para ir além' },
];

// ponytail: fase inicial de testes, acesso liberado a qualquer visitante, sem
// login/matrícula — reativar o gate (lib/courses.ts tem ensureEnrollment/
// hasActiveEnrollment prontos) quando o curso passar a ser pago.
export default async function LessonPage({ params }: LessonPageProps) {
  const { course, slug } = await params;
  if (!COURSE_CONTENT[course]) notFound();
  const [lesson, data] = await Promise.all([getLessonBySlug(slug), getCourseWithModules(course)]);
  if (!lesson || !data || !slug.startsWith(`${course}-`)) notFound();

  const { prev, next, progress } = buildNavigation(data.modules, slug);

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main id="conteudo" tabIndex={-1} className="max-w-3xl mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <Link href={`/cursos/${course}`} className="text-accent-secondary-strong font-medium hover:underline">
            ← Voltar para o curso
          </Link>
          <Link href={`/cursos/${course}/glossario`} className="text-accent-secondary-strong font-medium hover:underline">
            Glossário do curso
          </Link>
        </div>

        {progress && (
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs sm:text-sm text-text mb-1.5">
              <span>
                Módulo {progress.moduleOrder} de {progress.totalModules} · {progress.moduleTitle}
              </span>
              <span>Aula {progress.positionInModule} de {progress.totalInModule} neste módulo</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden" aria-hidden="true">
              <div
                className="h-full rounded-full bg-accent-secondary transition-all"
                style={{ width: `${(progress.positionInModule / progress.totalInModule) * 100}%` }}
              />
            </div>
            <p className="text-xs text-text mt-1.5">
              Aula {progress.positionInCourse} de {progress.totalInCourse} no curso completo
            </p>
          </div>
        )}

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-base mt-4 mb-6 sm:mb-8 leading-snug">{lesson.title}</h1>

        <div className="space-y-6 sm:space-y-8">
          {contentFields.map(({ key, label }) => (
            <div key={key}>
              <h2 className="text-sm sm:text-lg font-semibold text-accent-secondary-strong mb-2">{label}</h2>
              <LessonText text={String(lesson[key])} />
            </div>
          ))}
        </div>

        <nav aria-label="Navegação entre aulas" className="mt-10 sm:mt-12 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3 sm:gap-4">
          {prev ? (
            <Link
              href={`/cursos/${course}/aulas/${prev.slug}`}
              className="flex-1 px-5 py-3.5 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <span className="block text-xs text-text mb-1">← Aula anterior</span>
              <span className="block font-semibold text-base">{prev.title}</span>
            </Link>
          ) : (
            <Link
              href={`/cursos/${course}`}
              className="flex-1 px-5 py-3.5 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <span className="block text-xs text-text mb-1">←</span>
              <span className="block font-semibold text-base">Voltar para o curso</span>
            </Link>
          )}
          {next && (
            <Link
              href={`/cursos/${course}/aulas/${next.slug}`}
              className="flex-1 px-5 py-3.5 rounded-lg bg-accent-secondary/10 border border-accent-secondary/20 hover:bg-accent-secondary/15 transition-colors text-right"
            >
              <span className="block text-xs text-accent-secondary-strong mb-1">Próxima aula →</span>
              <span className="block font-semibold text-base">{next.title}</span>
            </Link>
          )}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
