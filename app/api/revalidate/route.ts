import { createHash, timingSafeEqual } from 'node:crypto';
import { revalidatePath } from 'next/cache';

// Chamada pelo seed (scripts/seedCourses.ts) para as páginas estáticas refletirem o conteúdo novo
// na hora, sem esperar a hora do ISR. Fecha por padrão: sem REVALIDATE_TOKEN (24+ caracteres) responde 401.
const digest = (value: string) => createHash('sha256').update(value).digest();

export async function POST(request: Request) {
  const expected = process.env.REVALIDATE_TOKEN ?? '';
  const received = request.headers.get('x-revalidate-token') ?? '';
  if (expected.length < 24 || !timingSafeEqual(digest(received), digest(expected))) {
    return Response.json({ erro: 'Não autorizado' }, { status: 401 });
  }
  revalidatePath('/', 'layout');
  return Response.json({ ok: true });
}
