import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { isStaff, MIN_PASSWORD, requireUser } from '@/lib/auth';
import { sair } from '@/app/login/actions';
import { supabase } from '@/lib/supabase';
import { brl } from '@/lib/billing';
import { cancelarAssinatura, trocarSenha } from './actions';

export const metadata = { title: 'Minha conta' };
export const dynamic = 'force-dynamic';

const MENSAGENS: Record<string, string> = {
  confirmacao: 'A confirmação não é igual à nova senha.',
  fraca: `A nova senha precisa ter ao menos ${MIN_PASSWORD} caracteres e não pode ser repetitiva.`,
  atual: 'A senha atual está incorreta.',
  indisponivel: 'Não foi possível salvar agora. Tente novamente.',
  cancelar: 'Não foi possível cancelar agora. Tente novamente ou fale com a equipe.',
};

const STATUS: Record<string, string> = { pending: 'aguardando pagamento', active: 'ativa', past_due: 'pagamento em atraso', cancelled: 'cancelada' };

const ROTULO = { owner: 'Administrador', professor: 'Professor', student: 'Aluno' } as const;

export default async function ContaPage({ searchParams }: { searchParams: Promise<{ erro?: string; ok?: string; aviso?: string }> }) {
  const user = await requireUser('/conta');
  const { erro, ok, aviso } = await searchParams;
  const { data: subs } = await supabase
    .from('subscriptions')
    .select('id, status, value, courses(title)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });
  const campo = 'w-full rounded-lg border border-gray-300 px-3 py-2';

  return (
    <>
      <Header logged />
      <main id="conteudo" tabIndex={-1} className="max-w-md mx-auto px-4 sm:px-6 py-8 sm:py-16">
        <h1 className="text-2xl sm:text-3xl font-bold text-base mb-1">Minha conta</h1>
        <p className="text-text mb-6">
          {user.name} · {user.email} · {ROTULO[user.role]}
        </p>

        <div className="flex gap-4 text-sm mb-8">
          <Link href="/meus-cursos" className="text-accent-secondary-strong font-medium hover:underline">
            Meus cursos
          </Link>
          {isStaff(user.role) && (
            <Link href="/dashboard" className="text-accent-secondary-strong font-medium hover:underline">
              Painel do professor
            </Link>
          )}
        </div>

        {(subs ?? []).length > 0 && (
          <section className="p-6 border border-gray-100 rounded-xl bg-surface mb-6" aria-labelledby="assinaturas">
            <h2 id="assinaturas" className="text-lg font-semibold text-base mb-3">Minhas assinaturas</h2>
            {aviso === 'atraso' && <p role="alert" className="text-sm text-red-700 mb-3">Há uma cobrança em atraso. Pague pelo link enviado por e-mail pelo Asaas ou fale com a equipe.</p>}
            {ok === 'cancelada' && <p role="status" className="text-sm text-green-700 mb-3">Assinatura cancelada. Você mantém o acesso até o fim do período já pago.</p>}
            <ul className="space-y-3">
              {(subs ?? []).map((sub) => {
                const curso = (sub.courses as unknown as { title: string } | null)?.title ?? 'Curso';
                return (
                  <li key={sub.id} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-text">
                      {curso} — {brl(Number(sub.value))}/mês — <strong>{STATUS[sub.status] ?? sub.status}</strong>
                    </span>
                    {sub.status !== 'cancelled' && (
                      <form action={cancelarAssinatura}>
                        <input type="hidden" name="assinatura" value={sub.id} />
                        <button type="submit" className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 whitespace-nowrap">Cancelar</button>
                      </form>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <form action={trocarSenha} className="p-6 border border-gray-100 rounded-xl bg-surface space-y-4">
          <h2 className="text-lg font-semibold text-base">Trocar senha</h2>
          {[
            ['atual', 'Senha atual', 'current-password'],
            ['nova', 'Nova senha', 'new-password'],
            ['confirmar', 'Confirmar nova senha', 'new-password'],
          ].map(([name, label, auto]) => (
            <div key={name}>
              <label htmlFor={name} className="block text-sm font-medium text-base mb-1">
                {label}
              </label>
              <input id={name} name={name} type="password" required autoComplete={auto} className={campo} />
            </div>
          ))}
          {erro && MENSAGENS[erro] && (
            <p role="alert" className="text-sm text-red-700">
              {MENSAGENS[erro]}
            </p>
          )}
          {ok === '1' && (
            <p role="status" className="text-sm text-green-700">
              Senha alterada. Os outros dispositivos foram desconectados.
            </p>
          )}
          <button type="submit" className="w-full rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">
            Salvar nova senha
          </button>
        </form>

        <form action={sair} className="mt-6">
          <button type="submit" className="text-sm text-text underline underline-offset-2">
            Sair da conta
          </button>
        </form>
      </main>
      <Footer />
    </>
  );
}
