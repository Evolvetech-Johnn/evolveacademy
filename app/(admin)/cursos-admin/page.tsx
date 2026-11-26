import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import type { Course } from '@/lib/types';
import { getCourseWithModules } from '@/lib/courses';
import { COURSE_CONTENT } from '@/lib/courseContent';
import { requireStaff } from '@/lib/auth';
import { definirPreco } from './actions';

export const dynamic = 'force-dynamic';

export default async function CursosAdminPage({ searchParams }: { searchParams: Promise<{ erro?: string; ok?: string }> }) {
  await requireStaff();
  const { erro, ok } = await searchParams;
  // cursos não publicados também aparecem aqui (senão não haveria como publicá-los de volta)
  const { data: rows } = await supabase.from('courses').select('*').in('slug', Object.keys(COURSE_CONTENT)).returns<Course[]>();
  const courses = await Promise.all(
    (rows ?? []).map(async (course) => ({ course, modules: (await getCourseWithModules(course.slug))?.modules ?? [] }))
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-base">Cursos</h1>
        <p className="text-text mt-1">Conteúdo publicado na plataforma</p>
        {erro === 'conteudo' && <p role="alert" className="text-sm text-red-700 mt-2">Curso ou aula não encontrado.</p>}
        {erro === 'preco' && <p role="alert" className="text-sm text-red-700 mt-2">Preço inválido ou não foi possível salvar.</p>}
        {ok === 'preco' && <p role="status" className="text-sm text-green-700 mt-2">Preço atualizado.</p>}
      </div>

      {courses.length === 0 ? (
        <div className="p-6 border border-gray-100 rounded-xl bg-surface">
          <p className="text-text">
            Nenhum curso encontrado. Rode <code>npm run seed:course</code> para popular os cursos a partir de{' '}
            <code>docs/curso-*.md</code>.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {courses.map(({ course, modules }) => (
            <div key={course.id} className="p-4 sm:p-6 border border-gray-100 rounded-xl bg-surface">
              <h2 className="text-xl font-semibold text-base mb-1">
                {course.title}{' '}
                {!course.is_published && <span className="text-xs font-normal rounded-full bg-yellow-100 text-yellow-800 px-2 py-0.5">rascunho</span>}
              </h2>
              <p className="text-text mb-4">{course.description}</p>
              <form action={definirPreco} className="flex flex-wrap items-end gap-3 mb-6">
                <input type="hidden" name="curso" value={course.id} />
                <div>
                  <label htmlFor={`preco-${course.id}`} className="block text-sm font-medium text-base mb-1">
                    Mensalidade (R$) — vazio = sem venda
                  </label>
                  <input
                    id={`preco-${course.id}`}
                    name="preco"
                    inputMode="decimal"
                    defaultValue={course.price ? String(course.price).replace('.', ',') : ''}
                    placeholder="ex.: 497,00"
                    className="rounded-lg border border-gray-300 px-3 py-2 w-40"
                  />
                </div>
                <button type="submit" className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50">Salvar preço</button>
              </form>

              <Link
                href={`/cursos-admin/${course.id}`}
                className="inline-block rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5 mb-6"
              >
                Gerenciar conteúdo
              </Link>

              <div className="space-y-4">
                {modules.map((mod) => (
                  <div key={mod._id} className="border border-gray-100 rounded-lg p-4">
                    <p className="font-medium text-base">
                      Módulo {mod.order} — {mod.title}
                    </p>
                    <p className="text-sm text-text mt-1">{mod.lessons.length} aula(s)</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
