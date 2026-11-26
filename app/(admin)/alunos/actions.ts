'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { hashPassword, passwordProblem, requireStaff } from '@/lib/auth';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Toda action repete a checagem de papel: action é um endpoint POST público, esconder o botão não protege.
export async function criarAluno(formData: FormData) {
  const staff = await requireStaff();
  const name = String(formData.get('nome') ?? '').trim().slice(0, 120);
  const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 254);
  const senha = String(formData.get('senha') ?? '');

  if (!name || !EMAIL.test(email)) redirect('/alunos?erro=dados');
  if (passwordProblem(senha)) redirect('/alunos?erro=senha');

  const { error } = await supabase
    .from('users')
    .insert({ name, email, password: await hashPassword(senha), role: 'student', email_verified_at: new Date().toISOString() });
  if (error) {
    log('warn', 'alunos.criar', { codigo: error.code });
    redirect(`/alunos?erro=${error.code === '23505' ? 'existe' : 'indisponivel'}`);
  }
  log('info', 'alunos.criado', { por: staff.id });
  revalidatePath('/alunos');
  redirect('/alunos?ok=criado');
}

export async function alterarAcesso(formData: FormData) {
  const staff = await requireStaff();
  const userId = String(formData.get('usuario') ?? '');
  const courseId = String(formData.get('curso') ?? '');
  const liberar = formData.get('acao') === 'liberar';
  if (!UUID.test(userId) || !UUID.test(courseId)) redirect('/alunos?erro=dados');

  // só alunos: papel de professor/dono não passa por aqui
  const { data: alvo } = await supabase.from('users').select('role').eq('id', userId).maybeSingle<{ role: string }>();
  if (alvo?.role !== 'student') redirect('/alunos?erro=dados');

  const { error } = await supabase
    .from('enrollments')
    .upsert({ user_id: userId, course_id: courseId, status: liberar ? 'active' : 'cancelled' }, { onConflict: 'user_id,course_id' });
  if (error) {
    log('error', 'alunos.acesso', { mensagem: error.message });
    redirect('/alunos?erro=indisponivel');
  }
  log('info', liberar ? 'alunos.liberado' : 'alunos.revogado', { por: staff.id, aluno: userId, curso: courseId });
  revalidatePath('/alunos');
}
