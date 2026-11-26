import { createHash, timingSafeEqual } from 'node:crypto';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { accessUntil } from '@/lib/billing';
import type { Subscription } from '@/lib/types';

// Webhook do Asaas: é ele (e só ele) que libera ou fecha acesso pago. Autenticado pelo token
// compartilhado no header "asaas-access-token". Fecha por padrão: sem ASAAS_WEBHOOK_TOKEN (32+) responde 401.
// Os handlers são idempotentes (estado absoluto, não incremental), então reentrega do Asaas é segura.
// Falha de banco responde 500 para o Asaas reenviar; evento desconhecido responde 200 (nada a fazer).
// ponytail: evento atrasado e fora de ordem (ex.: CONFIRMED chegando depois de um REFUNDED) pode
// reativar o acesso; para fechar isso, consultar GET /payments/{id} antes de ativar.

export const dynamic = 'force-dynamic';

const digest = (value: string) => createHash('sha256').update(value).digest();

const ACTIVATE = new Set(['PAYMENT_CONFIRMED', 'PAYMENT_RECEIVED']);
const REVOKE = new Set(['PAYMENT_REFUNDED', 'PAYMENT_CHARGEBACK_REQUESTED', 'PAYMENT_CHARGEBACK_DISPUTE']);
const ENDED = new Set(['SUBSCRIPTION_DELETED', 'SUBSCRIPTION_INACTIVATED']);

interface AsaasEvent {
  id?: string;
  event?: string;
  payment?: { id?: string; subscription?: string | null; status?: string; dueDate?: string; value?: number };
  subscription?: { id?: string };
}

export async function POST(request: Request) {
  const expected = process.env.ASAAS_WEBHOOK_TOKEN ?? '';
  const received = request.headers.get('asaas-access-token') ?? '';
  if (expected.length < 32 || !timingSafeEqual(digest(received), digest(expected))) {
    return Response.json({ erro: 'Não autorizado' }, { status: 401 });
  }

  let evt: AsaasEvent;
  try {
    evt = (await request.json()) as AsaasEvent;
  } catch {
    return Response.json({ erro: 'JSON inválido' }, { status: 400 });
  }

  const event = evt.event ?? '';
  const asaasSubId = evt.payment?.subscription ?? evt.subscription?.id;
  if (!asaasSubId) return Response.json({ ok: true, ignorado: 'sem assinatura' });

  const { data: sub, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('asaas_subscription_id', asaasSubId)
    .maybeSingle<Subscription>();
  if (error) {
    log('error', 'webhook.db', { evento: event, mensagem: error.message });
    return Response.json({ erro: 'indisponível' }, { status: 500 });
  }
  if (!sub) {
    log('warn', 'webhook.assinatura_desconhecida', { evento: event });
    return Response.json({ ok: true, ignorado: 'assinatura desconhecida' });
  }

  const fail = (op: string, e: { message: string }) => {
    log('error', 'webhook.db', { evento: event, op, mensagem: e.message });
    return Response.json({ erro: 'indisponível' }, { status: 500 });
  };
  const now = new Date().toISOString();

  if (ACTIVATE.has(event)) {
    const dueDate = evt.payment?.dueDate ?? '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) return Response.json({ ok: true, ignorado: 'vencimento ausente' });
    // defesa: pagamento menor que a mensalidade não libera nada
    if (Number(evt.payment?.value ?? 0) < Number(sub.value)) {
      log('warn', 'webhook.valor_menor', { assinatura: sub.id });
      return Response.json({ ok: true, ignorado: 'valor menor' });
    }

    // nunca encolhe um prazo que já vai mais longe (evento antigo reentregue)
    const { data: current, error: curErr } = await supabase
      .from('enrollments')
      .select('access_until')
      .eq('user_id', sub.user_id)
      .eq('course_id', sub.course_id)
      .maybeSingle<{ access_until: string | null }>();
    if (curErr) return fail('enrollments.ler', curErr);
    const novo = accessUntil(dueDate);
    const ate = current?.access_until && new Date(current.access_until) > novo ? new Date(current.access_until) : novo;

    const { error: enrErr } = await supabase
      .from('enrollments')
      .upsert(
        { user_id: sub.user_id, course_id: sub.course_id, status: 'active', access_until: ate.toISOString() },
        { onConflict: 'user_id,course_id' }
      );
    if (enrErr) return fail('enrollments.upsert', enrErr);
    const { error: subErr } = await supabase.from('subscriptions').update({ status: 'active', updated_at: now }).eq('id', sub.id);
    if (subErr) return fail('subscriptions.ativar', subErr);
    log('info', 'webhook.ativou', { assinatura: sub.id, ate: ate.toISOString() });
  } else if (event === 'PAYMENT_OVERDUE') {
    // atraso: o acesso segue até access_until (tolerância); só marca a assinatura
    if (sub.status === 'active') {
      const { error: e } = await supabase.from('subscriptions').update({ status: 'past_due', updated_at: now }).eq('id', sub.id);
      if (e) return fail('subscriptions.atraso', e);
    }
    log('info', 'webhook.atraso', { assinatura: sub.id });
  } else if (REVOKE.has(event)) {
    const { error: enrErr } = await supabase
      .from('enrollments')
      .update({ status: 'cancelled', access_until: now })
      .eq('user_id', sub.user_id)
      .eq('course_id', sub.course_id);
    if (enrErr) return fail('enrollments.revogar', enrErr);
    const { error: subErr } = await supabase.from('subscriptions').update({ status: 'cancelled', updated_at: now }).eq('id', sub.id);
    if (subErr) return fail('subscriptions.revogar', subErr);
    log('warn', 'webhook.revogou', { assinatura: sub.id, evento: event });
  } else if (ENDED.has(event)) {
    // cancelada: o aluno mantém o que já pagou; o acesso expira em access_until
    const { error: e } = await supabase.from('subscriptions').update({ status: 'cancelled', updated_at: now }).eq('id', sub.id);
    if (e) return fail('subscriptions.encerrar', e);
    log('info', 'webhook.encerrada', { assinatura: sub.id });
  }

  return Response.json({ ok: true });
}
