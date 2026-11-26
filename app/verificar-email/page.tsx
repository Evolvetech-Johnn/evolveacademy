import type { Metadata } from 'next';
import Link from 'next/link';
import { confirmarEmail, reenviarConfirmacao } from './actions';

export const metadata: Metadata = { title: 'Confirmar e-mail', robots: { index: false, follow: false }, referrer: 'no-referrer' };
export const dynamic = 'force-dynamic';

const MENSAGENS: Record<string, string> = {
  invalido: 'Link inválido, expirado ou já usado. Peça um novo abaixo.',
  dados: 'Informe um e-mail válido.',
  bloqueado: 'Muitas tentativas. Aguarde alguns minutos.',
  indisponivel: 'Não foi possível confirmar agora. Tente novamente.',
};

export default async function VerificarEmailPage({ searchParams }: { searchParams: Promise<{ token?: string; erro?: string; ok?: string }> }) {
  const { token, erro, ok } = await searchParams;
  const comToken = !!token && erro !== 'invalido';

  return (
    <main id="conteudo" tabIndex={-1} className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm p-6 sm:p-8 border border-gray-100 rounded-xl bg-surface space-y-4">
        <h1 className="text-2xl font-bold text-base">Confirmar e-mail</h1>
        {erro && MENSAGENS[erro] && <p role="alert" className="text-sm text-red-700">{MENSAGENS[erro]}</p>}

        {comToken ? (
          <form action={confirmarEmail} className="space-y-4">
            <input type="hidden" name="token" value={token} />
            <p className="text-text text-sm">Clique para confirmar que este e-mail é seu e ativar a conta.</p>
            <button type="submit" className="w-full rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">Confirmar meu e-mail</button>
          </form>
        ) : ok === 'criado' ? (
          <p role="status" className="text-sm text-green-700">
            Conta criada! Enviamos um link de confirmação para o seu e-mail (vale por 24 horas). Confirme para poder entrar. Confira também o spam.
          </p>
        ) : ok ? (
          <p role="status" className="text-sm text-green-700">
            Se existir uma conta pendente com esse e-mail, enviamos um novo link. Ele vale por 24 horas. Confira também o spam.
          </p>
        ) : (
          <form action={reenviarConfirmacao} className="space-y-4">
            <p className="text-text text-sm">Não recebeu o e-mail de confirmação? Informe o e-mail do cadastro e enviaremos outro link.</p>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-base mb-1">E-mail</label>
              <input id="email" name="email" type="email" required autoComplete="username" className="w-full rounded-lg border border-gray-300 px-3 py-2" />
            </div>
            <button type="submit" className="w-full rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">Reenviar link</button>
          </form>
        )}
        <p className="text-xs text-text text-center">
          <Link href="/login" className="underline underline-offset-2">Voltar para o login</Link>
        </p>
      </div>
    </main>
  );
}
