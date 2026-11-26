'use server';

import { createHash } from 'node:crypto';
import { after } from 'next/server';
import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { anyBlocked, clientIp, recordAll } from '@/lib/auth';
import { sendVerificationEmail } from '@/lib/verification';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Confirmar exige um clique (POST): scanners de e-mail que só abrem o link não gastam o token.
export async function confirmarEmail(formData: FormData) {
  const token = String(formData.get('token') ?? '').slice(0, 100);
  if (!/^[A-Za-z0-9_-]{20,100}$/.test(token)) redirect('/verificar-email?erro=invalido');

  const chaves = [`verif-ip:${await clientIp()}`];
  if (await anyBlocked(chaves)) redirect(`/verificar-email?token=${encodeURIComponent(token)}&erro=bloqueado`);

  const tokenHash = createHash('sha256').update(token).digest('hex');
  // consumo atômico: só uma requisição marca used_at
  const { data: usado, error } = await supabase
    .from('email_verifications')
    .update({ used_at: new Date().toISOString() })
    .eq('token_hash', tokenHash)
    .is('used_at', null)
    .gt('expires_at', new Date().toISOString())
    .select('user_id')
    .maybeSingle<{ user_id: string }>();
  if (error) {
    log('error', 'verificacao.db', { mensagem: error.message });
    redirect(`/verificar-email?token=${encodeURIComponent(token)}&erro=indisponivel`);
  }
  if (!usado) {
    await recordAll(chaves);
    redirect('/verificar-email?erro=invalido');
  }

  const { error: e2 } = await supabase.from('users').update({ email_verified_at: new Date().toISOString() }).eq('id', usado!.user_id);
  if (e2) {
    log('error', 'verificacao.db', { mensagem: e2.message });
    await supabase.from('email_verifications').update({ used_at: null }).eq('token_hash', tokenHash);
    redirect(`/verificar-email?token=${encodeURIComponent(token)}&erro=indisponivel`);
  }
  await supabase.from('email_verifications').delete().eq('user_id', usado!.user_id);
  log('info', 'verificacao.confirmada', { usuario: usado!.user_id });
  redirect('/login?ok=verificado');
}

// Resposta igual exista a conta ou não; o trabalho roda depois da resposta (o tempo não denuncia a conta).
export async function reenviarConfirmacao(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 254);
  if (!EMAIL.test(email)) redirect('/verificar-email?erro=dados');

  const chaves = [`verif-envio-ip:${await clientIp()}`, `verif-envio-email:${email}`];
  if (await anyBlocked(chaves)) redirect('/verificar-email?erro=bloqueado');
  await recordAll(chaves);

  after(async () => {
    const { data: user } = await supabase
      .from('users')
      .select('id, name, email, email_verified_at')
      .eq('email', email)
      .maybeSingle<{ id: string; name: string; email: string; email_verified_at: string | null }>();
    if (!user || user.email_verified_at) return;
    await sendVerificationEmail(user);
  });

  redirect('/verificar-email?ok=enviado');
}
