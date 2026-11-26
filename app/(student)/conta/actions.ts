'use server';

import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { hashPassword, passwordProblem, requireUser, startSession, verifyPassword } from '@/lib/auth';

export async function trocarSenha(formData: FormData) {
  const user = await requireUser('/conta');
  const atual = String(formData.get('atual') ?? '');
  const nova = String(formData.get('nova') ?? '');
  const confirmar = String(formData.get('confirmar') ?? '');

  if (nova !== confirmar) redirect('/conta?erro=confirmacao');
  if (passwordProblem(nova)) redirect('/conta?erro=fraca');

  const { data: row } = await supabase.from('users').select('password').eq('id', user.id).maybeSingle<{ password: string }>();
  if (!row || !(await verifyPassword(atual, row.password))) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    redirect('/conta?erro=atual');
  }

  const password = await hashPassword(nova);
  const { error } = await supabase.from('users').update({ password }).eq('id', user.id);
  if (error) {
    log('error', 'conta.senha', { mensagem: error.message });
    redirect('/conta?erro=indisponivel');
  }

  // a impressão da senha mudou: as outras sessões deste usuário caem; esta continua
  await startSession({ id: user.id, password });
  log('info', 'conta.senha_trocada', { usuario: user.id });
  redirect('/conta?ok=1');
}
