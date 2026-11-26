'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { requireStaff } from '@/lib/auth';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Mensalidade do curso em R$. Vazio ou 0 = sem venda (some o botão de assinatura).
// Mudar o preço vale para novas assinaturas; quem já assinou mantém o valor contratado no Asaas.
export async function definirPreco(formData: FormData) {
  const staff = await requireStaff();
  const id = String(formData.get('curso') ?? '');
  const raw = String(formData.get('preco') ?? '').trim().replace(/\./g, '').replace(',', '.');
  const price = raw === '' ? null : Number(raw);
  if (!UUID.test(id) || (price !== null && (!Number.isFinite(price) || price < 0 || price > 100000))) {
    redirect('/cursos-admin?erro=preco');
  }

  const { error } = await supabase
    .from('courses')
    .update({ price: price && price > 0 ? Math.round(price * 100) / 100 : null })
    .eq('id', id);
  if (error) {
    log('error', 'cursos.preco', { mensagem: error.message });
    redirect('/cursos-admin?erro=preco');
  }
  log('info', 'cursos.preco_definido', { por: staff.id, curso: id });
  revalidatePath('/', 'layout'); // landing é estática (ISR): atualiza o botão de assinatura já
  redirect('/cursos-admin?ok=preco');
}
