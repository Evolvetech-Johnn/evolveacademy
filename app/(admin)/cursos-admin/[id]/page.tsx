import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { requireStaff } from '@/lib/auth';
import type { Course, CourseModule } from '@/lib/types';
import { criarAula, criarModulo, excluirModulo, moverAula, moverModulo, renomearModulo, salvarCurso } from './actions';

export const metadata = { title: 'Conteúdo do curso' };
export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MENSAGENS: Record<string, string> = {
  dados: 'Confira os dados informados.',
  confirmar: 'Marque a confirmação para excluir.',
  indisponivel: 'Não foi possível salvar agora. Tente novamente.',
};
const OK: Record<string, string> = {
  curso: 'Curso atualizado.',
  modulo: 'Módulo salvo.',
  ordem: 'Ordem atualizada.',
  excluido: 'Excluído.',
};

export default async function CursoConteudoPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ erro?: string; ok?: string }> }) {
  await requireStaff();
  const { id } = await params;
  const { erro, ok } = await searchParams;
  if (!UUID.test(id)) notFound();

  const { data: course } = await supabase.from('courses').select('*').eq('id', id).maybeSingle<Course>();
  if (!course) notFound();
  const [{ data: modules }, { data: lessons }] = await Promise.all([
    supabase.from('modules').select('*').eq('course_id', id).order('position').returns<CourseModule[]>(),
    supabase.from('lessons').select('id, module_id, position, title, slug, is_free_preview').eq('course_id', id).order('position'),
  ]);

  const campo = 'w-full rounded-lg border border-gray-300 px-3 py-2';
  const botao = 'rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 whitespace-nowrap text-sm';

  return (
    <div>
      <div className="mb-8">
        <Link href="/cursos-admin" className="text-sm underline underline-offset-2 text-text">← Cursos</Link>
        <h1 className="text-3xl font-bold text-base mt-2">{course.title}</h1>
        <p className="text-text mt-1">Edite o curso, os módulos e as aulas. As mudanças aparecem no site na hora.</p>
        {erro && MENSAGENS[erro] && <p role="alert" className="text-sm text-red-700 mt-2">{MENSAGENS[erro]}</p>}
        {ok && OK[ok] && <p role="status" className="text-sm text-green-700 mt-2">{OK[ok]}</p>}
      </div>

      <form action={salvarCurso} className="p-4 sm:p-6 border border-gray-100 rounded-xl bg-surface mb-8 space-y-4">
        <input type="hidden" name="curso" value={course.id} />
        <h2 className="text-lg font-semibold text-base">Dados do curso</h2>
        <div>
          <label htmlFor="c-titulo" className="block text-sm font-medium text-base mb-1">Título</label>
          <input id="c-titulo" name="titulo" required maxLength={160} defaultValue={course.title} className={campo} />
        </div>
        <div>
          <label htmlFor="c-desc" className="block text-sm font-medium text-base mb-1">Descrição</label>
          <textarea id="c-desc" name="descricao" required maxLength={1000} rows={3} defaultValue={course.description} className={campo} />
        </div>
        <label className="flex items-center gap-2 text-sm text-base">
          <input type="checkbox" name="publicado" value="sim" defaultChecked={course.is_published} /> Publicado (visível no site)
        </label>
        <button type="submit" className="rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">Salvar curso</button>
      </form>

      <div className="space-y-6">
        {(modules ?? []).map((mod, mi) => {
          const aulas = (lessons ?? []).filter((l) => l.module_id === mod.id);
          return (
            <section key={mod.id} className="p-4 sm:p-6 border border-gray-100 rounded-xl bg-surface">
              <div className="flex flex-wrap items-end gap-x-6 gap-y-3 mb-4">
                <form action={renomearModulo} className="flex items-end gap-2 flex-1 min-w-64">
                  <input type="hidden" name="curso" value={course.id} />
                  <input type="hidden" name="modulo" value={mod.id} />
                  <div className="flex-1">
                    <label htmlFor={`m-${mod.id}`} className="block text-sm font-medium text-base mb-1">Módulo {mi + 1}</label>
                    <input id={`m-${mod.id}`} name="titulo" required maxLength={160} defaultValue={mod.title} className={campo} />
                  </div>
                  <button type="submit" className={botao}>Renomear</button>
                </form>
                <form action={moverModulo} className="flex gap-2">
                  <input type="hidden" name="curso" value={course.id} />
                  <input type="hidden" name="modulo" value={mod.id} />
                  <button name="direcao" value="cima" disabled={mi === 0} aria-label={`Subir módulo ${mod.title}`} className={`${botao} disabled:opacity-40`}>↑</button>
                  <button name="direcao" value="baixo" disabled={mi === (modules ?? []).length - 1} aria-label={`Descer módulo ${mod.title}`} className={`${botao} disabled:opacity-40`}>↓</button>
                </form>
                <form action={excluirModulo} className="flex items-center gap-2">
                  <input type="hidden" name="curso" value={course.id} />
                  <input type="hidden" name="modulo" value={mod.id} />
                  <label className="flex items-center gap-1 text-sm text-text">
                    <input type="checkbox" name="confirmar" value="sim" required /> excluir com as {aulas.length} aula(s)
                  </label>
                  <button type="submit" className={`${botao} text-red-700`}>Excluir módulo</button>
                </form>
              </div>

              <ul className="divide-y divide-gray-100 border border-gray-100 rounded-lg mb-4">
                {aulas.length === 0 && <li className="p-3 text-sm text-text">Nenhuma aula neste módulo.</li>}
                {aulas.map((aula, ai) => (
                  <li key={aula.id} className="p-3 flex flex-wrap items-center gap-3">
                    <span className="text-sm text-text w-6">{ai + 1}.</span>
                    <Link href={`/cursos-admin/${course.id}/aulas/${aula.id}`} className="font-medium text-base underline underline-offset-2 flex-1 min-w-48">
                      {aula.title}
                    </Link>
                    {aula.is_free_preview && <span className="text-xs rounded-full bg-green-100 text-green-800 px-2 py-0.5">prévia gratuita</span>}
                    <form action={moverAula} className="flex gap-2">
                      <input type="hidden" name="curso" value={course.id} />
                      <input type="hidden" name="aula" value={aula.id} />
                      <button name="direcao" value="cima" disabled={ai === 0} aria-label={`Subir aula ${aula.title}`} className={`${botao} disabled:opacity-40`}>↑</button>
                      <button name="direcao" value="baixo" disabled={ai === aulas.length - 1} aria-label={`Descer aula ${aula.title}`} className={`${botao} disabled:opacity-40`}>↓</button>
                    </form>
                  </li>
                ))}
              </ul>

              <form action={criarAula} className="flex flex-wrap items-end gap-2">
                <input type="hidden" name="curso" value={course.id} />
                <input type="hidden" name="modulo" value={mod.id} />
                <div className="flex-1 min-w-64">
                  <label htmlFor={`na-${mod.id}`} className="block text-sm font-medium text-base mb-1">Nova aula neste módulo</label>
                  <input id={`na-${mod.id}`} name="titulo" required maxLength={200} placeholder="Título da aula" className={campo} />
                </div>
                <button type="submit" className={botao}>Criar aula</button>
              </form>
            </section>
          );
        })}
      </div>

      <form action={criarModulo} className="p-4 sm:p-6 border border-gray-100 rounded-xl bg-surface mt-6 flex flex-wrap items-end gap-2">
        <input type="hidden" name="curso" value={course.id} />
        <div className="flex-1 min-w-64">
          <label htmlFor="novo-modulo" className="block text-sm font-medium text-base mb-1">Novo módulo</label>
          <input id="novo-modulo" name="titulo" required maxLength={160} placeholder="Título do módulo" className={campo} />
        </div>
        <button type="submit" className="rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">Criar módulo</button>
      </form>
    </div>
  );
}
