import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabase';
import { requireUser } from '@/lib/auth';
import { asaasConfigured } from '@/lib/asaas';
import { brl, safeInvoiceUrl } from '@/lib/billing';
import { hasActiveEnrollment } from '@/lib/courses';
import { COURSE_CONTENT } from '@/lib/courseContent';
import type { Course, Subscription } from '@/lib/types';
import { assinar } from './actions';

export const metadata: Metadata = { title: 'Assinar', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const MENSAGENS: Record<string, string> = {
  cpf: 'CPF ou CNPJ inválido. Confira os números.',
  gateway: 'Não foi possível gerar a cobrança agora. Tente novamente em instantes.',
  indisponivel: 'A assinatura deste curso não está disponível no momento.',
};

export default async function AssinarPage({
  params,
  searchParams,
}: {
  params: Promise<{ course: string }>;
  searchParams: Promise<{ erro?: string }>;
}) {
  const { course: slug } = await params;
  const { erro } = await searchParams;
  const content = COURSE_CONTENT[slug];
  if (!content) notFound();
  const user = await requireUser(`/assinar/${slug}`);

  const { data: course } = await supabase
    .from('courses')
    .select('id, title, price')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle<Pick<Course, 'id' | 'title' | 'price'>>();
  if (!course) notFound();
  if (await hasActiveEnrollment(user.id, course.id)) redirect('/meus-cursos');

  const price = Number(course.price ?? 0);
  const { data: sub } = await supabase
    .from('subscriptions')
    .select('status, invoice_url, asaas_subscription_id')
    .eq('user_id', user.id)
    .eq('course_id', course.id)
    .maybeSingle<Pick<Subscription, 'status' | 'invoice_url' | 'asaas_subscription_id'>>();
  const invoice = sub?.status === 'pending' ? safeInvoiceUrl(sub.invoice_url) : null;
  const disponivel = price > 0 && asaasConfigured();

  return (
    <>
      <Header logged />
      <main id="conteudo" tabIndex={-1} className="max-w-md mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <h1 className="text-2xl sm:text-3xl font-bold text-base mb-1">Assinar o curso de {content.name}</h1>
        <p className="text-text mb-6">{course.title}</p>

        {!disponivel ? (
          <p role="alert" className="text-text">{MENSAGENS.indisponivel}</p>
        ) : invoice ? (
          <div className="p-6 border border-gray-100 rounded-xl bg-surface space-y-4">
            <p className="text-text">
              Sua cobrança de <strong>{brl(price)}</strong> está pronta. Na página de pagamento você escolhe Pix,
              boleto ou cartão.
            </p>
            <a
              href={invoice}
              rel="noopener noreferrer"
              className="block text-center rounded-lg bg-gray-900 text-white font-medium px-4 py-3"
            >
              Ir para o pagamento
            </a>
            <p className="text-xs text-text">
              Depois de pagar, o acesso é liberado automaticamente em instantes (boleto pode levar até 2 dias úteis).
              Atualize <Link href="/meus-cursos" className="underline">Meus cursos</Link> para conferir.
            </p>
          </div>
        ) : (
          <form action={assinar} className="p-6 border border-gray-100 rounded-xl bg-surface space-y-4">
            <input type="hidden" name="curso" value={slug} />
            <p className="text-3xl font-bold text-base">
              {brl(price)} <span className="text-base font-normal text-text">/ mês</span>
            </p>
            <ul className="text-sm text-text list-disc pl-5 space-y-1">
              <li>Acesso a todas as aulas e ao glossário do curso</li>
              <li>Renovação mensal; cancele quando quiser em Minha conta</li>
              <li>Pix, boleto ou cartão, em ambiente seguro do Asaas</li>
            </ul>
            <div>
              <label htmlFor="cpf" className="block text-sm font-medium text-base mb-1">CPF ou CNPJ (para a cobrança)</label>
              <input
                id="cpf"
                name="cpf"
                required
                inputMode="numeric"
                autoComplete="off"
                maxLength={18}
                className="w-full rounded-lg border border-gray-300 px-3 py-2"
              />
            </div>
            {erro && MENSAGENS[erro] && <p role="alert" className="text-sm text-red-700">{MENSAGENS[erro]}</p>}
            <button type="submit" className="w-full rounded-lg bg-gray-900 text-white font-medium px-4 py-3">
              Continuar para o pagamento
            </button>
            <p className="text-xs text-text">
              Ao continuar você concorda com a cobrança mensal de {brl(price)} até cancelar.
            </p>
          </form>
        )}
      </main>
      <Footer />
    </>
  );
}
