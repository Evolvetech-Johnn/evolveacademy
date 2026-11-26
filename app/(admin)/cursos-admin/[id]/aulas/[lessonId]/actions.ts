'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { requireStaff } from '@/lib/auth';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TEXT_FIELDS = ['objetivo', 'conceito', 'aprofundamento', 'exemplo_pratico', 'contraexemplo', 'erro_comum', 'exercicio', 'para_ir_alem'] as const;
const MAX_TEXT = 30000;

async function load(formData: FormData) {
  const courseId = String(formData.get('curso') ?? '');
  const lessonId = String(formData.get('aula') ?? '');
  if (!UUID.test(courseId) || !UUID.test(lessonId)) redirect('/cursos-admin?erro=conteudo');
  const { data: course } = await supabase.from('courses').select('id, slug').eq('id', courseId).maybeSingle<{ id: string; slug: string }>();
  const { data: lesson } = await supabase
    .from('lessons')
    .select('id, module_id, slug')
    .eq('id', lessonId)
    .eq('course_id', courseId)
    .maybeSingle<{ id: string; module_id: string; slug: string }>();
  if (!course || !lesson) redirect('/cursos-admin?erro=conteudo');
  return { course: course!, lesson: lesson! };
}

const refresh = (courseId: string) => {
  revalidatePath('/', 'layout'); // o site público é estático (ISR): atualiza na hora
  revalidatePath(`/cursos-admin/${courseId}`);
};

export async function salvarAula(formData: FormData) {
  const staff = await requireStaff();
  const { course, lesson } = await load(formData);
  const here = `/cursos-admin/${course.id}/aulas/${lesson.id}`;

  const title = String(formData.get('titulo') ?? '').trim().slice(0, 200);
  const slug = String(formData.get('slug') ?? '').trim().toLowerCase().slice(0, 120);
  if (!title) redirect(`${here}?erro=dados`);
  // a página da aula só abre se o slug começar com o slug do curso
  if (!SLUG.test(slug) || !slug.startsWith(`${course.slug}-`)) redirect(`${here}?erro=slug`);

  const patch: Record<string, string | number | boolean> = { title, slug, is_free_preview: formData.get('previa') === 'sim' };
  for (const name of TEXT_FIELDS) patch[name] = String(formData.get(name) ?? '').trim().slice(0, MAX_TEXT);

  // mover para outro módulo do mesmo curso (vai para o fim dele)
  const targetModule = String(formData.get('modulo') ?? '');
  let moved = false;
  if (UUID.test(targetModule) && targetModule !== lesson.module_id) {
    const { data: mod } = await supabase.from('modules').select('id').eq('id', targetModule).eq('course_id', course.id).maybeSingle();
    if (mod) {
      const { count } = await supabase.from('lessons').select('id', { count: 'exact', head: true }).eq('module_id', targetModule);
      patch.module_id = targetModule;
      patch.position = (count ?? 0) + 1;
      moved = true;
    }
  }

  const { error } = await supabase.from('lessons').update(patch).eq('id', lesson.id);
  if (error) redirect(`${here}?erro=${error.code === '23505' ? 'slugusado' : 'indisponivel'}`);

  if (moved) {
    // fecha o buraco que a aula deixou no módulo de origem
    const { data: rest } = await supabase.from('lessons').select('id').eq('module_id', lesson.module_id).order('position');
    await Promise.all((rest ?? []).map((r, i) => supabase.from('lessons').update({ position: i + 1 }).eq('id', r.id)));
  }
  log('info', 'conteudo.aula_salva', { por: staff.id, aula: lesson.id });
  refresh(course.id);
  redirect(`${here}?ok=salva`);
}

export async function excluirAula(formData: FormData) {
  const staff = await requireStaff();
  const { course, lesson } = await load(formData);
  if (formData.get('confirmar') !== 'sim') redirect(`/cursos-admin/${course.id}/aulas/${lesson.id}?erro=confirmar`);

  const { error } = await supabase.from('lessons').delete().eq('id', lesson.id);
  if (error) redirect(`/cursos-admin/${course.id}/aulas/${lesson.id}?erro=indisponivel`);
  const { data: rest } = await supabase.from('lessons').select('id').eq('module_id', lesson.module_id).order('position');
  await Promise.all((rest ?? []).map((r, i) => supabase.from('lessons').update({ position: i + 1 }).eq('id', r.id)));
  log('warn', 'conteudo.aula_excluida', { por: staff.id, aula: lesson.id });
  refresh(course.id);
  redirect(`/cursos-admin/${course.id}?ok=excluido`);
}
