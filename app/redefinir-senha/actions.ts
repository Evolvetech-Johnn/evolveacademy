'use server';

import { createHash } from 'node:crypto';
import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { clientIp, hashPassword, passwordProblem, recordFailure, tooManyAttempts } from '@/lib/auth';

export async function redefinirSenhaPorToken(formData: FormData) {
  const token = String(formData.get('token') ?? '').slice(0, 100);
  const senha = String(formData.get('senha') ?? '').slice(0, 200);
  const confirma = String(formData.get('confirma') ?? '').slice(0, 200);
  const volta = (erro: string) => redirect(`/redefinir-senha?token=${encodeURIComponent(token)}&erro=${erro}`);

  const ip = await clientIp();
  if (await tooManyAttempts(`redef-ip:${ip}`)) volta('bloqueado');
  if (!/^[A-Za-z0-9_-]{20,100}$/.test(token)) redirect('/redefinir-senha?erro=invalido');
  if (passwordProblem(senha)) volta('senha');
  if (senha !== confirma) volta('confirma');

  const tokenHash = createHash('sha256').update(token).digest('hex');
  // consome o token de forma atômica: só uma requisição consegue marcar used_at
  const { data: usado, error } = await supabase
    .from('password_resets')
    .update({ used_at: new Date().toISOString() })
    .eq('token_hash', tokenHash)
    .is('used_at', null)
    .gt('expires_at', new Date().toISOString())
    .select('user_id')
    .maybeSingle<{ user_id: string }>();
  if (error) {
    log('error', 'reset.db', { mensagem: error.message });
    volta('indisponivel');
  }
  if (!usado) {
    await recordFailure(`redef-ip:${ip}`);
    redirect('/redefinir-senha?erro=invalido');
  }

  // trocar o hash derruba todas as sessões abertas dessa conta
  const { error: e2 } = await supabase.from('users').update({ password: await hashPassword(senha) }).eq('id', usado!.user_id);
  if (e2) {
    log('error', 'reset.db', { mensagem: e2.message });
    // devolve o token para o usuário poder tentar de novo
    await supabase.from('password_resets').update({ used_at: null }).eq('token_hash', tokenHash);
    volta('indisponivel');
  }
  // quem recebeu o link no e-mail provou que é dono dele: confirma o e-mail também
  await supabase.from('users').update({ email_verified_at: new Date().toISOString() }).eq('id', usado!.user_id).is('email_verified_at', null);
  await supabase.from('password_resets').delete().eq('user_id', usado!.user_id);
  log('warn', 'reset.concluido', { usuario: usado!.user_id });
  redirect('/login?ok=senha');
}
