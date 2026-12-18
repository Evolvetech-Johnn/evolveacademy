import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import type { Course } from '@/lib/types';
import { getCurrentUser, isStaff } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
  if (!isStaff(user.role)) return NextResponse.json({ error: 'Sem permissão' }, { status: 403 });

  try {
    const count = (r: { count: number | null; error: unknown }) => {
      if (r.error) throw r.error;
      return r.count ?? 0;
    };
    const [courseCount, moduleCount, lessonCount, studentCount, enrollments, courses, subs] = await Promise.all([
      supabase.from('courses').select('id', { count: 'exact', head: true }).then(count),
      supabase.from('modules').select('id', { count: 'exact', head: true }).then(count),
      supabase.from('lessons').select('id', { count: 'exact', head: true }).then(count),
      supabase.from('users').select('id', { count: 'exact', head: true }).eq('role', 'student').then(count),
      supabase.from('enrollments').select('course_id').eq('status', 'active'),
      supabase.from('courses').select('*').order('created_at', { ascending: false }).returns<Course[]>(),
      supabase.from('subscriptions').select('value, status').in('status', ['active', 'past_due']),
    ]);
    if (enrollments.error || courses.error || subs.error) throw enrollments.error ?? courses.error ?? subs.error;
    const mrr = (subs.data ?? []).reduce((sum, row) => sum + Number(row.value), 0);

    // uma consulta só e a contagem por curso em memória (antes: uma consulta por curso)
    const perCourse = new Map<string, number>();
    for (const row of enrollments.data ?? []) perCourse.set(row.course_id, (perCourse.get(row.course_id) ?? 0) + 1);

    return NextResponse.json({
      metrics: { courseCount, moduleCount, lessonCount, enrollmentCount: enrollments.data?.length ?? 0, studentCount, mrr, assinaturas: subs.data?.length ?? 0 },
      courses: (courses.data ?? []).map((course) => ({
        id: course.id,
        title: course.title,
        slug: course.slug,
        isPublished: course.is_published,
        enrollments: perCourse.get(course.id) ?? 0,
      })),
    });
  } catch (error) {
    console.error('Error fetching dashboard:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
