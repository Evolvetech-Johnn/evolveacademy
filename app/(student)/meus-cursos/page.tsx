import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { activeCourseIds, getCourseWithModules, hasDb } from '@/lib/courses';
import { isStaff, requireUser } from '@/lib/auth';
import { COURSE_CONTENT } from '@/lib/courseContent';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Meus cursos',
};

export default async function MeusCursosPage() {
  const user = await requireUser('/meus-cursos');
  const slugs = Object.keys(COURSE_CONTENT);
  // sem credenciais do banco (ex.: build de CI) a página sai vazia, nunca é publicada assim
  const results = hasDb() ? await Promise.all(slugs.map((slug) => getCourseWithModules(slug))) : slugs.map(() => null);
  const enrolled = isStaff(user.role) ? null : await activeCourseIds(user.id); // equipe vê todos
  const courses = slugs.flatMap((slug, i) => {
    const data = results[i];
    return data && (!enrolled || enrolled.has(data.course.id)) ? [{ slug, ...data }] : [];
  });

  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="max-w-3xl mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-16">
        <h1 className="text-2xl sm:text-3xl font-bold text-base mb-6 sm:mb-8">Meus cursos</h1>

        {courses.length === 0 && (
          <p className="text-text">Você ainda não tem cursos liberados. Fale com a equipe da EvolveTech para ativar seu acesso.</p>
        )}
        {courses.map(({ slug, course, modules }) => (
          <div key={course.id} className="border border-gray-100 rounded-xl bg-surface p-4 sm:p-6 mb-10">
            <h2 className="text-lg sm:text-xl font-semibold text-base mb-1">{course.title}</h2>
            <p className="text-text mb-6 sm:text-justify">{course.description}</p>

            <div className="space-y-6">
              {modules.map((mod) => (
                <div key={mod._id}>
                  <h3 className="font-semibold text-base mb-2">
                    Módulo {mod.order} — {mod.title}
                  </h3>
                  <ul className="space-y-1 pl-2 sm:pl-4">
                    {mod.lessons.map((lesson) => (
                      <li key={lesson._id}>
                        <Link
                          href={`/cursos/${slug}/aulas/${lesson.slug}`}
                          className="text-text hover:text-accent-secondary-strong transition-colors block py-1.5"
                        >
                          {lesson.order}. {lesson.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>
      <Footer />
    </>
  );
}
