'use server';

import { randomBytes } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { requireStaff } from '@/lib/auth';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Gestão de conteúdo (professor e dono). Toda action repete requireStaff(): action é endpoint POST público.
// Cada id vindo do formulário é conferido contra o curso da URL, para não mexer em conteúdo de outro curso.

const field = (formData: FormData, name: string, max: number) => String(formData.get(name) ?? '').trim().slice(0, max);
const uuid = (formData: FormData, name: string) => {
  const value = String(formData.get(name) ?? '');
  return UUID.test(value) ? value : null;
};

async function loadCourse(formData: FormData) {
  const id = uuid(formData, 'curso');
  if (!id) redirect('/cursos-admin?erro=conteudo');
  const { data } = await supabase.from('courses').select('id, slug').eq('id', id).maybeSingle<{ id: string; slug: string }>();
  if (!data) redirect('/cursos-admin?erro=conteudo');
  return data;
}

const back = (courseId: string, query: string): never => redirect(`/cursos-admin/${courseId}?${query}`);

// o site público é estático (ISR): depois de editar, atualiza tudo na hora
const refresh = (courseId: string) => {
  revalidatePath('/', 'layout');
  revalidatePath(`/cursos-admin/${courseId}`);
};

/** Renumera 1..n na ordem dada (evita posições repetidas depois de mover/excluir). */
async function renumber(table: 'modules' | 'lessons', ids: string[]) {
  await Promise.all(ids.map((id, i) => supabase.from(table).update({ position: i + 1 }).eq('id', id)));
}

async function siblings(table: 'modules' | 'lessons', filter: { col: string; value: string }) {
  const { data } = await supabase.from(table).select('id, position').eq(filter.col, filter.value).order('position');
  return (data ?? []).map((r) => r.id as string);
}

export async function salvarCurso(formData: FormData) {
  const staff = await requireStaff();
  const course = await loadCourse(formData);
  const title = field(formData, 'titulo', 160);
  const description = field(formData, 'descricao', 1000);
  if (!title || !description) back(course.id, 'erro=dados');
  const { error } = await supabase
    .from('courses')
    .update({ title, description, is_published: formData.get('publicado') === 'sim' })
    .eq('id', course.id);
  if (error) back(course.id, 'erro=indisponivel');
  log('info', 'conteudo.curso_salvo', { por: staff.id, curso: course.id });
  refresh(course.id);
  back(course.id, 'ok=curso');
}

export async function criarModulo(formData: FormData) {
  const staff = await requireStaff();
  const course = await loadCourse(formData);
  const title = field(formData, 'titulo', 160);
  if (!title) back(course.id, 'erro=dados');
  const position = (await siblings('modules', { col: 'course_id', value: course.id })).length + 1;
  const { error } = await supabase.from('modules').insert({ course_id: course.id, position, title });
  if (error) back(course.id, 'erro=indisponivel');
  log('info', 'conteudo.modulo_criado', { por: staff.id, curso: course.id });
  refresh(course.id);
  back(course.id, 'ok=modulo');
}

async function loadModule(formData: FormData, courseId: string) {
  const id = uuid(formData, 'modulo');
  if (!id) back(courseId, 'erro=dados');
  const { data } = await supabase.from('modules').select('id, position').eq('id', id).eq('course_id', courseId).maybeSingle<{ id: string; position: number }>();
  if (!data) back(courseId, 'erro=dados');
  return data!;
}

export async function renomearModulo(formData: FormData) {
  const staff = await requireStaff();
  const course = await loadCourse(formData);
  const mod = await loadModule(formData, course.id);
  const title = field(formData, 'titulo', 160);
  if (!title) back(course.id, 'erro=dados');
  const { error } = await supabase.from('modules').update({ title }).eq('id', mod.id);
  if (error) back(course.id, 'erro=indisponivel');
  log('info', 'conteudo.modulo_renomeado', { por: staff.id, modulo: mod.id });
  refresh(course.id);
  back(course.id, 'ok=modulo');
}

export async function moverModulo(formData: FormData) {
  const staff = await requireStaff();
  const course = await loadCourse(formData);
  const mod = await loadModule(formData, course.id);
  const ids = await siblings('modules', { col: 'course_id', value: course.id });
  const i = ids.indexOf(mod.id);
  const j = formData.get('direcao') === 'cima' ? i - 1 : i + 1;
  if (i >= 0 && j >= 0 && j < ids.length) {
    [ids[i], ids[j]] = [ids[j], ids[i]];
    await renumber('modules', ids);
    log('info', 'conteudo.modulo_movido', { por: staff.id, modulo: mod.id });
  }
  refresh(course.id);
  back(course.id, 'ok=ordem');
}

export async function excluirModulo(formData: FormData) {
  const staff = await requireStaff();
  const course = await loadCourse(formData);
  const mod = await loadModule(formData, course.id);
  if (formData.get('confirmar') !== 'sim') back(course.id, 'erro=confirmar');
  // as aulas do módulo saem junto (on delete cascade)
  const { error } = await supabase.from('modules').delete().eq('id', mod.id);
  if (error) back(course.id, 'erro=indisponivel');
  await renumber('modules', await siblings('modules', { col: 'course_id', value: course.id }));
  log('warn', 'conteudo.modulo_excluido', { por: staff.id, modulo: mod.id });
  refresh(course.id);
  back(course.id, 'ok=excluido');
}

export async function criarAula(formData: FormData) {
  const staff = await requireStaff();
  const course = await loadCourse(formData);
  const mod = await loadModule(formData, course.id);
  const title = field(formData, 'titulo', 200);
  if (!title) back(course.id, 'erro=dados');

  const position = (await siblings('lessons', { col: 'module_id', value: mod.id })).length + 1;
  // slug precisa começar com o slug do curso (a página da aula confere); sufixo aleatório se já existir
  let slug = `${course.slug}-${mod.position}-${position}`;
  const { data: taken } = await supabase.from('lessons').select('id').eq('slug', slug).maybeSingle();
  if (taken) slug = `${slug}-${randomBytes(2).toString('hex')}`;

  const empty = { objetivo: '', conceito: '', aprofundamento: '', exemplo_pratico: '', contraexemplo: '', erro_comum: '', exercicio: '', para_ir_alem: '' };
  const { data: lesson, error } = await supabase
    .from('lessons')
    .insert({ course_id: course.id, module_id: mod.id, position, slug, title, ...empty })
    .select('id')
    .single<{ id: string }>();
  if (error) back(course.id, 'erro=indisponivel');
  log('info', 'conteudo.aula_criada', { por: staff.id, aula: lesson!.id });
  refresh(course.id);
  redirect(`/cursos-admin/${course.id}/aulas/${lesson!.id}?ok=criada`);
}

export async function moverAula(formData: FormData) {
  const staff = await requireStaff();
  const course = await loadCourse(formData);
  const lessonId = uuid(formData, 'aula');
  if (!lessonId) back(course.id, 'erro=dados');
  const { data: lesson } = await supabase.from('lessons').select('id, module_id').eq('id', lessonId).eq('course_id', course.id).maybeSingle<{ id: string; module_id: string }>();
  if (!lesson) back(course.id, 'erro=dados');
  const ids = await siblings('lessons', { col: 'module_id', value: lesson!.module_id });
  const i = ids.indexOf(lesson!.id);
  const j = formData.get('direcao') === 'cima' ? i - 1 : i + 1;
  if (i >= 0 && j >= 0 && j < ids.length) {
    [ids[i], ids[j]] = [ids[j], ids[i]];
    await renumber('lessons', ids);
    log('info', 'conteudo.aula_movida', { por: staff.id, aula: lesson!.id });
  }
  refresh(course.id);
  back(course.id, 'ok=ordem');
}
