import { log } from './log';

// Envio de e-mail pela API do Resend (sem dependência extra). Precisa de RESEND_API_KEY e MAIL_FROM
// (remetente de um domínio verificado no Resend). Sem isso, nada é enviado e o motivo vai para o log.
export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);
}

export async function sendEmail(to: string, subject: string, text: string): Promise<boolean> {
  if (!emailConfigured()) {
    log('warn', 'email.nao_configurado');
    return false;
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.MAIL_FROM, to: [to], subject, text }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      log('error', 'email.falhou', { status: res.status });
      return false;
    }
    return true;
  } catch (e) {
    log('error', 'email.erro', { mensagem: e instanceof Error ? e.message : 'desconhecido' });
    return false;
  }
}
