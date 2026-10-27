import type { PlainModule } from './courses';

export interface LessonNavLink {
  slug: string;
  title: string;
}

export interface LessonProgress {
  moduleTitle: string;
  moduleOrder: number;
  totalModules: number;
  positionInModule: number;
  totalInModule: number;
  positionInCourse: number;
  totalInCourse: number;
}

// Regra pura (sem banco): aula anterior/próxima e posição no curso, a partir dos módulos já carregados.
export function buildNavigation(
  modules: PlainModule[],
  currentSlug: string
): { prev: LessonNavLink | null; next: LessonNavLink | null; progress: LessonProgress | null } {
  const sequence = modules.flatMap((mod) => mod.lessons);
  const currentIndex = sequence.findIndex((lesson) => lesson.slug === currentSlug);
  if (currentIndex === -1) return { prev: null, next: null, progress: null };

  const prevLesson = sequence[currentIndex - 1];
  const nextLesson = sequence[currentIndex + 1];
  const currentModule = modules.find((mod) => mod._id === sequence[currentIndex].moduleId) ?? null;
  const positionInModule = currentModule
    ? currentModule.lessons.findIndex((lesson) => lesson.slug === currentSlug) + 1
    : 0;

  return {
    prev: prevLesson ? { slug: prevLesson.slug, title: prevLesson.title } : null,
    next: nextLesson ? { slug: nextLesson.slug, title: nextLesson.title } : null,
    progress: currentModule
      ? {
          moduleTitle: currentModule.title,
          moduleOrder: currentModule.order,
          totalModules: modules.length,
          positionInModule,
          totalInModule: currentModule.lessons.length,
          positionInCourse: currentIndex + 1,
          totalInCourse: sequence.length,
        }
      : null,
  };
}
