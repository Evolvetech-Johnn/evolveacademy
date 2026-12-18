import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LessonText from '@/components/LessonText';
import CourseNav from '@/components/CourseNav';
import { getCourseWithModules, getLessonBySlug, hasActiveEnrollment } from '@/lib/courses';
import { getCurrentUser, isStaff } from '@/lib/auth';
import { buildNavigation } from '@/lib/navigation';
import { COURSE_CONTENT } from '@/lib/courseContent';

// Aula paga depende de quem está logado: renderização dinâmica, nunca cacheada/compartilhada.
export const dynamic = 'force-dynamic';

interface LessonPageProps {
  params: Promise<{ course: string; slug: string }>;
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
  const url = `/cursos/${course}/aulas/${slug}`;
  // aula paga: nada do conteúdo vai para description/Open Graph e não indexa
  if (!lesson.isFreePreview) return { title, robots: { index: false, follow: false } };
  const description = shorten(lesson.objetivo);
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

// Regra de acesso: prévia gratuita é aberta; o resto exige login e (para aluno) matrícula ativa.
// Professor e dono veem tudo. Visitante é mandado ao login e volta para esta aula.
export default async function LessonPage({ params }: LessonPageProps) {
  const { course, slug } = await params;
  if (!COURSE_CONTENT[course]) notFound();
  const [lesson, data] = await Promise.all([getLessonBySlug(slug), getCourseWithModules(course)]);
  if (!lesson || !data || !slug.startsWith(`${course}-`) || lesson.courseId !== data.course.id) notFound();

  // o índice por módulos só aparece para quem tem acesso ao curso (aluno matriculado ou equipe)
  const user = await getCurrentUser();
  const hasAccess = !!user && (isStaff(user.role) || (await hasActiveEnrollment(user.id, data.course.id)));

  if (!lesson.isFreePreview && !hasAccess) {
    if (!user) redirect(`/login?next=${encodeURIComponent(`/cursos/${course}/aulas/${slug}`)}`);
    return (
      <div className="min-h-screen bg-surface">
        <Header logged={!!user} staff={!!user && isStaff(user.role)} />
        <main id="conteudo" tabIndex={-1} className="max-w-xl mx-auto px-4 sm:px-6 py-16 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-base mb-3">Esta aula é exclusiva para alunos</h1>
          <p className="text-text mb-6">
            Sua conta ainda não tem acesso ao curso {COURSE_CONTENT[course].name}. Fale com a equipe da EvolveTech
            para liberar o seu acesso.
          </p>
          <Link href={`/cursos/${course}`} className="font-medium text-accent-secondary-strong underline underline-offset-2">
            Ver detalhes do curso
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const { prev, next, progress } = buildNavigation(data.modules, slug);

  return (
    <div className="min-h-screen bg-surface">
      <Header logged={!!user} staff={!!user && isStaff(user.role)} />
      <div
        className={`mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-16 ${hasAccess ? 'max-w-6xl lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-10' : 'max-w-3xl'}`}
      >
        {hasAccess && (
          <aside className="mb-8 lg:mb-0 lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            {/* no celular o índice fica recolhido para não empurrar a aula para baixo */}
            <details className="lg:hidden">
              <summary className="cursor-pointer font-semibold text-base border border-gray-200 rounded-lg px-4 py-3">
                Módulos do curso
              </summary>
              <nav aria-label="Módulos do curso" className="mt-2">
                <CourseNav course={course} modules={data.modules} currentSlug={slug} />
              </nav>
            </details>
            <nav aria-label="Módulos do curso" className="hidden lg:block">
              <CourseNav course={course} modules={data.modules} currentSlug={slug} />
            </nav>
          </aside>
        )}
        <main id="conteudo" tabIndex={-1} className="min-w-0">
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
      </div>
      <Footer />
    </div>
  );
}
