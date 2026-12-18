import Link from 'next/link';
import type { PlainModule } from '@/lib/courses';

interface CourseNavProps {
  course: string;
  modules: PlainModule[];
  /** aula aberta: destaca a aula e já abre o módulo dela */
  currentSlug?: string;
}

// Índice do curso por módulo. <details> nativo: abre e fecha sem JavaScript e funciona no teclado.
// Só renderizar para quem tem acesso ao curso (a página decide; aqui não há checagem).
export default function CourseNav({ course, modules, currentSlug }: CourseNavProps) {
  return (
    <ul className="space-y-2">
      {modules.map((mod) => {
        const isCurrent = mod.lessons.some((lesson) => lesson.slug === currentSlug);
        return (
          <li key={mod._id}>
            <details open={isCurrent} className="group border border-gray-100 rounded-lg bg-surface">
              <summary className="flex items-start gap-2 p-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="text-text transition-transform group-open:rotate-90">
                  ›
                </span>
                <span className={`flex-1 font-semibold text-sm ${isCurrent ? 'text-accent-secondary-strong' : 'text-base'}`}>
                  Módulo {mod.order} — {mod.title}
                </span>
                <span className="text-xs text-text whitespace-nowrap">{mod.lessons.length} aulas</span>
              </summary>
              <ol className="px-2 pb-2 space-y-0.5">
                {mod.lessons.map((lesson) => {
                  const active = lesson.slug === currentSlug;
                  return (
                    <li key={lesson._id}>
                      <Link
                        href={`/cursos/${course}/aulas/${lesson.slug}`}
                        aria-current={active ? 'page' : undefined}
                        className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                          active
                            ? 'bg-accent-secondary/10 text-accent-secondary-strong font-semibold'
                            : 'text-text hover:text-accent-secondary-strong'
                        }`}
                      >
                        {lesson.order}. {lesson.title}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </details>
          </li>
        );
      })}
    </ul>
  );
}
