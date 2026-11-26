'use server';

import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { requireUser } from '@/lib/auth';
import { parseCpfCnpj, safeInvoiceUrl, todayBR } from '@/lib/billing';
import { asaasConfigured, cancelSubscription, createCustomer, createSubscription, firstPayment } from '@/lib/asaas';
import { COURSE_CONTENT } from '@/lib/courseContent';
import type { Course, Subscription } from '@/lib/types';

export async function assinar(formData: FormData) {
  const slug = String(formData.get('curso') ?? '');
  const volta = (erro: string) => redirect(`/assinar/${encodeURIComponent(slug)}?erro=${erro}`);
  const user = await requireUser(`/assinar/${slug}`);

  if (!COURSE_CONTENT[slug]) redirect('/');
  if (!asaasConfigured()) volta('indisponivel');

  const cpf = parseCpfCnpj(String(formData.get('cpf') ?? ''));
  if (!cpf) volta('cpf');

  // preço vem SEMPRE do banco, nunca do formulário
  const { data: course } = await supabase
    .from('courses')
    .select('id, title, price')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle<Pick<Course, 'id' | 'title' | 'price'>>();
  const price = Number(course?.price ?? 0);
  if (!course || !(price > 0)) volta('indisponivel');

  const { data: rows, error } = await supabase.from('subscriptions').select('*').eq('user_id', user.id);
  if (error) volta('indisponivel');
  const mine = (rows ?? []) as Subscription[];
  const existing = mine.find((s) => s.course_id === course!.id);

  if (existing?.status === 'active') redirect('/meus-cursos');
  if (existing?.status === 'past_due') redirect('/conta?aviso=atraso');
  if (existing?.status === 'pending' && existing.asaas_subscription_id) redirect(`/assinar/${slug}`); // já tem fatura

  try {
    let customerId = mine.find((s) => s.asaas_customer_id)?.asaas_customer_id ?? null;
    if (!customerId) {
      customerId = (await createCustomer({ name: user.name, email: user.email, cpfCnpj: cpf!, externalReference: user.id })).id;
    }

    const { data: row, error: upErr } = await supabase
      .from('subscriptions')
      .upsert(
        {
          user_id: user.id,
          course_id: course!.id,
          asaas_customer_id: customerId,
          asaas_subscription_id: null,
          status: 'pending',
          value: price,
          invoice_url: null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,course_id' }
      )
      .select('id')
      .single<{ id: string }>();
    if (upErr) throw upErr;

    const created = await createSubscription({
      customer: customerId,
      value: price,
      nextDueDate: todayBR(),
      description: `Evolveacademy — ${course!.title} (mensalidade)`,
      externalReference: row.id,
    });
    const payment = await firstPayment(created.id);

    // só grava se ninguém gravou antes (duplo clique): o perdedor cancela a cobrança duplicada
    const { data: saved, error: saveErr } = await supabase
      .from('subscriptions')
      .update({ asaas_subscription_id: created.id, invoice_url: safeInvoiceUrl(payment?.invoiceUrl), updated_at: new Date().toISOString() })
      .eq('id', row.id)
      .is('asaas_subscription_id', null)
      .select('id');
    if (saveErr) throw saveErr;
    if (!saved?.length) await cancelSubscription(created.id).catch(() => undefined);
    log('info', 'assinatura.criada', { usuario: user.id, curso: slug });
  } catch (e) {
    log('error', 'assinatura.falha', { usuario: user.id, curso: slug, mensagem: e instanceof Error ? e.message : String(e) });
    volta('gateway');
  }

  redirect(`/assinar/${slug}`);
}
