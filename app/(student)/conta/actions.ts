'use server';

import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { cancelSubscription } from '@/lib/asaas';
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

export async function cancelarAssinatura(formData: FormData) {
  const user = await requireUser('/conta');
  const id = String(formData.get('assinatura') ?? '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) redirect('/conta');

  // o filtro por user_id impede cancelar assinatura de outra pessoa
  const { data: sub } = await supabase
    .from('subscriptions')
    .select('id, asaas_subscription_id, status')
    .eq('id', id)
    .eq('user_id', user.id)
    .maybeSingle<{ id: string; asaas_subscription_id: string | null; status: string }>();
  if (!sub || sub.status === 'cancelled') redirect('/conta');

  try {
    if (sub.asaas_subscription_id) await cancelSubscription(sub.asaas_subscription_id);
  } catch {
    redirect('/conta?erro=cancelar');
  }
  // acesso já pago continua até access_until; só a renovação para
  const { error } = await supabase
    .from('subscriptions')
    .update({ status: 'cancelled', updated_at: new Date().toISOString() })
    .eq('id', sub.id);
  if (error) log('error', 'conta.cancelar', { mensagem: error.message });
  log('info', 'conta.assinatura_cancelada', { usuario: user.id });
  redirect('/conta?ok=cancelada');
}
