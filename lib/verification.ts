import { createHash, randomBytes } from 'node:crypto';
import { supabase } from './supabase';
import { log } from './log';
import { sendEmail } from './email';
import { siteUrl } from './site';

const VALIDADE_HORAS = 24;

/** Gera um link de confirmação (só o hash do token vai ao banco) e envia por e-mail. Não lança erro. */
export async function sendVerificationEmail(user: { id: string; email: string; name: string }): Promise<boolean> {
  const token = randomBytes(32).toString('base64url');
  const tokenHash = createHash('sha256').update(token).digest('hex');

  // um link válido por vez
  await supabase.from('email_verifications').delete().eq('user_id', user.id).is('used_at', null);
  const { error } = await supabase.from('email_verifications').insert({
    user_id: user.id,
    token_hash: tokenHash,
    expires_at: new Date(Date.now() + VALIDADE_HORAS * 3600_000).toISOString(),
  });
  if (error) {
    log('error', 'verificacao.db', { mensagem: error.message });
    return false;
  }

  const link = `${siteUrl()}/verificar-email?token=${token}`;
  const enviado = await sendEmail(
    user.email,
    'Confirme seu e-mail - Evolveacademy',
    `Olá, ${user.name}.\n\nPara ativar sua conta na Evolveacademy, confirme seu e-mail pelo link abaixo (vale por ${VALIDADE_HORAS} horas):\n\n${link}\n\nSe não foi você que criou a conta, ignore este e-mail.\n`,
  );
  log(enviado ? 'info' : 'warn', 'verificacao.enviada', { usuario: user.id, enviado });
  return enviado;
}
