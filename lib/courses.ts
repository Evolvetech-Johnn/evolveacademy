import { cache } from 'react';
import { supabase } from './supabase';
import { log } from './log';
import { accessActive } from './billing';
import type { Course, CourseModule, Lesson } from './types';

export interface PlainLesson {
  _id: string;
  moduleId: string;
  order: number;
  slug: string;
  title: string;
  isFreePreview: boolean;
}

export interface PlainModule {
  _id: string;
  order: number;
  title: string;
  lessons: PlainLesson[];
}

export interface LessonDetail {
  id: string;
  courseId: string;
  moduleId: string;
  order: number;
  slug: string;
  title: string;
  objetivo: string;
  conceito: string;
  aprofundamento: string;
  exemploPratico: string;
  contraexemplo: string;
  erroComum: string;
  exercicio: string;
  paraIrAlem: string;
  isFreePreview: boolean;
}

// Só as colunas que a lista de módulos usa; o texto das aulas (8 campos grandes) fica de fora.
const LESSON_LIST_COLUMNS = 'id, module_id, position, slug, title, is_free_preview';
type LessonListRow = Pick<Lesson, 'id' | 'module_id' | 'position' | 'slug' | 'title' | 'is_free_preview'>;

function toPlainLesson(lesson: LessonListRow): PlainLesson {
  return {
    _id: lesson.id,
    moduleId: lesson.module_id,
    order: lesson.position,
    slug: lesson.slug,
    title: lesson.title,
    isFreePreview: lesson.is_free_preview,
  };
}

function toLessonDetail(lesson: Lesson): LessonDetail {
  return {
    id: lesson.id,
    courseId: lesson.course_id,
    moduleId: lesson.module_id,
    order: lesson.position,
    slug: lesson.slug,
    title: lesson.title,
    objetivo: lesson.objetivo,
    conceito: lesson.conceito,
    aprofundamento: lesson.aprofundamento,
    exemploPratico: lesson.exemplo_pratico,
    contraexemplo: lesson.contraexemplo,
    erroComum: lesson.erro_comum,
    exercicio: lesson.exercicio,
    paraIrAlem: lesson.para_ir_alem,
    isFreePreview: lesson.is_free_preview,
  };
}

/** Há credenciais do banco no ambiente? Sem elas (ex.: build de CI) as páginas não pré-renderizam do banco. */
export function hasDb(): boolean {
  return !!process.env.SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
}

/**
 * Banco fora do ar não pode derrubar o deploy: durante o `next build` a consulta que falha devolve o
 * fallback (a página se corrige na próxima revalidação). Em execução o erro continua subindo, para o
 * ISR manter a última versão boa em vez de guardar uma página vazia.
 */
export async function duringBuild<T>(query: () => PromiseLike<T>, fallback: T): Promise<T> {
  try {
    return await query();
  } catch (error) {
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    log('warn', 'build.sem_banco');
    return fallback;
  }
}

// Falha de banco é erro (500 + log), nunca "não encontrado".
function fail(op: string, error: { message?: string }): never {
  log('error', 'db.falha', { op, mensagem: error.message ?? String(error) });
  throw error;
}

// cache() do React: a mesma chamada na mesma renderização (página + generateMetadata) vai ao banco uma vez só.
export const getCourseWithModules = cache(
  async (
    courseSlug: string
  ): Promise<{
    course: Course;
    modules: PlainModule[];
  } | null> => {
    // maybeSingle: "curso não existe" volta como null; falha de banco vira erro (não um 404 enganoso)
    const { data: course, error: courseError } = await supabase
      .from('courses')
      .select('*')
      .eq('slug', courseSlug)
      .eq('is_published', true)
      .maybeSingle<Course>();
    if (courseError) fail('courses.porSlug', courseError);
    if (!course) return null;

    const [{ data: modules, error: modulesError }, { data: lessons, error: lessonsError }] = await Promise.all([
      supabase.from('modules').select('*').eq('course_id', course.id).order('position').returns<CourseModule[]>(),
      supabase
        .from('lessons')
        .select(LESSON_LIST_COLUMNS)
        .eq('course_id', course.id)
        .order('position')
        .returns<LessonListRow[]>(),
    ]);
    if (modulesError) fail('modules.porCurso', modulesError);
    if (lessonsError) fail('lessons.porCurso', lessonsError);

    const plainModules: PlainModule[] = (modules ?? []).map((mod) => ({
      _id: mod.id,
      order: mod.position,
      title: mod.title,
      lessons: (lessons ?? []).filter((lesson) => lesson.module_id === mod.id).map(toPlainLesson),
    }));

    return { course, modules: plainModules };
  }
);

export const getLessonBySlug = cache(async (slug: string): Promise<LessonDetail | null> => {
  const { data: lesson, error } = await supabase.from('lessons').select('*').eq('slug', slug).maybeSingle<Lesson>();
  if (error) fail('lessons.porSlug', error);
  return lesson ? toLessonDetail(lesson) : null;
});

/** Cursos (ids) em que o usuário tem acesso vigente (matrícula ativa e dentro do prazo, se houver). */
export async function activeCourseIds(userId: string): Promise<Set<string>> {
  const { data, error } = await supabase
    .from('enrollments')
    .select('course_id, status, access_until')
    .eq('user_id', userId)
    .eq('status', 'active');
  if (error) fail('enrollments.doUsuario', error);
  return new Set((data ?? []).filter((r) => accessActive(r.status, r.access_until)).map((r) => r.course_id as string));
}

export async function hasActiveEnrollment(userId: string, courseId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('enrollments')
    .select('status, access_until')
    .eq('user_id', userId)
    .eq('course_id', courseId)
    .maybeSingle();
  if (error) fail('enrollments.ativa', error);
  return !!data && accessActive(data.status, data.access_until);
}
