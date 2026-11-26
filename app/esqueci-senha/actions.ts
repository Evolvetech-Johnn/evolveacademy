'use server';

import { createHash, randomBytes } from 'node:crypto';
import { after } from 'next/server';
import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { clientIp, recordFailure, tooManyAttempts } from '@/lib/auth';
import { sendEmail } from '@/lib/email';
import { siteUrl } from '@/lib/site';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALIDADE_MIN = 30;

// Resposta idêntica exista a conta ou não (não revela quais e-mails estão cadastrados). O trabalho
// (banco + e-mail) roda depois da resposta, para o tempo também não denunciar a conta.
export async function pedirRedefinicao(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 254);
  if (!EMAIL.test(email)) redirect('/esqueci-senha?erro=dados');

  const ip = await clientIp();
  const chaves = [`reset-ip:${ip}`, `reset-email:${email}`];
  if (chaves.some(tooManyAttempts)) redirect('/esqueci-senha?erro=bloqueado');
  chaves.forEach(recordFailure); // conta cada pedido: serve de freio contra spam de e-mails

  after(async () => {
    const { data: user } = await supabase.from('users').select('id, name').eq('email', email).maybeSingle<{ id: string; name: string }>();
    if (!user) return;

    const token = randomBytes(32).toString('base64url');
    const tokenHash = createHash('sha256').update(token).digest('hex');
    // um link válido por vez: os anteriores deixam de valer
    await supabase.from('password_resets').delete().eq('user_id', user.id).is('used_at', null);
    const { error } = await supabase.from('password_resets').insert({
      user_id: user.id,
      token_hash: tokenHash,
      expires_at: new Date(Date.now() + VALIDADE_MIN * 60_000).toISOString(),
    });
    if (error) {
      log('error', 'reset.db', { mensagem: error.message });
      return;
    }
    const link = `${siteUrl()}/redefinir-senha?token=${token}`;
    const enviado = await sendEmail(
      email,
      'Redefinição de senha - Evolveacademy',
      `Olá, ${user.name}.\n\nRecebemos um pedido para redefinir a senha da sua conta. Use o link abaixo (vale por ${VALIDADE_MIN} minutos e só pode ser usado uma vez):\n\n${link}\n\nSe não foi você, ignore este e-mail: sua senha continua a mesma.\n`,
    );
    log(enviado ? 'info' : 'warn', 'reset.pedido', { usuario: user.id, enviado });
  });

  redirect('/esqueci-senha?ok=1');
}
