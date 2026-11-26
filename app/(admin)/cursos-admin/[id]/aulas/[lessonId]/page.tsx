import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { requireStaff } from '@/lib/auth';
import type { Course, CourseModule, Lesson } from '@/lib/types';
import { excluirAula, salvarAula } from './actions';

export const metadata = { title: 'Editar aula' };
export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MENSAGENS: Record<string, string> = {
  dados: 'Informe o título da aula.',
  slug: 'Endereço inválido: use letras minúsculas, números e hífens, começando com o endereço do curso.',
  slugusado: 'Já existe uma aula com esse endereço.',
  confirmar: 'Marque a confirmação para excluir.',
  indisponivel: 'Não foi possível salvar agora. Tente novamente.',
};
const OK: Record<string, string> = { salva: 'Aula salva. Já está no site.', criada: 'Aula criada. Preencha o conteúdo abaixo.' };

const SECOES: { name: keyof Lesson; label: string; dica: string }[] = [
  { name: 'objetivo', label: 'Objetivo', dica: 'O que o aluno vai saber fazer ao terminar a aula.' },
  { name: 'conceito', label: 'Conceito central', dica: 'A ideia principal, explicada com clareza.' },
  { name: 'aprofundamento', label: 'Aprofundamento tático', dica: 'Como aplicar, passo a passo.' },
  { name: 'exemplo_pratico', label: 'Exemplo prático', dica: 'Um caso real ou código funcionando.' },
  { name: 'contraexemplo', label: 'Contraexemplo', dica: 'Como NÃO fazer, e por quê.' },
  { name: 'erro_comum', label: 'Erro comum', dica: 'O deslize mais frequente e como evitá-lo.' },
  { name: 'exercicio', label: 'Exercício de fixação', dica: 'Uma tarefa curta para praticar.' },
  { name: 'para_ir_alem', label: 'Para ir além', dica: 'Próximos passos e leituras.' },
];

export default async function EditarAulaPage({ params, searchParams }: { params: Promise<{ id: string; lessonId: string }>; searchParams: Promise<{ erro?: string; ok?: string }> }) {
  await requireStaff();
  const { id, lessonId } = await params;
  const { erro, ok } = await searchParams;
  if (!UUID.test(id) || !UUID.test(lessonId)) notFound();

  const [{ data: course }, { data: lesson }, { data: modules }] = await Promise.all([
    supabase.from('courses').select('id, slug, title').eq('id', id).maybeSingle<Pick<Course, 'id' | 'slug' | 'title'>>(),
    supabase.from('lessons').select('*').eq('id', lessonId).eq('course_id', id).maybeSingle<Lesson>(),
    supabase.from('modules').select('id, title, position').eq('course_id', id).order('position').returns<Pick<CourseModule, 'id' | 'title' | 'position'>[]>(),
  ]);
  if (!course || !lesson) notFound();

  const campo = 'w-full rounded-lg border border-gray-300 px-3 py-2';

  return (
    <div className="max-w-3xl">
      <Link href={`/cursos-admin/${course.id}`} className="text-sm underline underline-offset-2 text-text">← {course.title}</Link>
      <h1 className="text-3xl font-bold text-base mt-2">Editar aula</h1>
      {erro && MENSAGENS[erro] && <p role="alert" className="text-sm text-red-700 mt-2">{MENSAGENS[erro]}</p>}
      {ok && OK[ok] && <p role="status" className="text-sm text-green-700 mt-2">{OK[ok]}</p>}
      <p className="text-sm text-text mt-2">
        Dica: links no texto usam <code>[texto](/caminho)</code>.{' '}
        <Link href={`/cursos/${course.slug}/aulas/${lesson.slug}`} className="underline underline-offset-2" target="_blank">Ver no site</Link>
      </p>

      <form action={salvarAula} className="mt-6 p-4 sm:p-6 border border-gray-100 rounded-xl bg-surface space-y-5">
        <input type="hidden" name="curso" value={course.id} />
        <input type="hidden" name="aula" value={lesson.id} />

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="titulo" className="block text-sm font-medium text-base mb-1">Título</label>
            <input id="titulo" name="titulo" required maxLength={200} defaultValue={lesson.title} className={campo} />
          </div>
          <div>
            <label htmlFor="slug" className="block text-sm font-medium text-base mb-1">Endereço (URL)</label>
            <input id="slug" name="slug" required maxLength={120} defaultValue={lesson.slug} className={campo} />
            <p className="text-xs text-text mt-1">Mudar o endereço quebra links antigos desta aula.</p>
          </div>
          <div>
            <label htmlFor="modulo" className="block text-sm font-medium text-base mb-1">Módulo</label>
            <select id="modulo" name="modulo" defaultValue={lesson.module_id} className={campo}>
              {(modules ?? []).map((m) => <option key={m.id} value={m.id}>{m.position}. {m.title}</option>)}
            </select>
          </div>
          <label className="flex items-center gap-2 text-sm text-base md:mt-7">
            <input type="checkbox" name="previa" value="sim" defaultChecked={lesson.is_free_preview} /> Prévia gratuita (aberta sem login)
          </label>
        </div>

        {SECOES.map((s) => (
          <div key={s.name}>
            <label htmlFor={s.name} className="block text-sm font-medium text-base mb-1">{s.label}</label>
            <p className="text-xs text-text mb-1">{s.dica}</p>
            <textarea id={s.name} name={s.name} rows={7} maxLength={30000} defaultValue={String(lesson[s.name] ?? '')} className={`${campo} font-mono text-sm`} />
          </div>
        ))}

        <button type="submit" className="rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">Salvar aula</button>
      </form>

      <form action={excluirAula} className="mt-6 p-4 sm:p-6 border border-red-100 rounded-xl flex flex-wrap items-center gap-3">
        <input type="hidden" name="curso" value={course.id} />
        <input type="hidden" name="aula" value={lesson.id} />
        <label className="flex items-center gap-2 text-sm text-text">
          <input type="checkbox" name="confirmar" value="sim" required /> Confirmo que quero excluir esta aula (não dá para desfazer)
        </label>
        <button type="submit" className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 text-sm text-red-700">Excluir aula</button>
      </form>
    </div>
  );
}
