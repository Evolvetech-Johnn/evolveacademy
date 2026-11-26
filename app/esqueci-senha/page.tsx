import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { pedirRedefinicao } from './actions';

export const metadata: Metadata = { title: 'Esqueci a senha', robots: { index: false, follow: false } };

const MENSAGENS: Record<string, string> = {
  dados: 'Informe um e-mail válido.',
  bloqueado: 'Muitos pedidos. Aguarde alguns minutos e tente de novo.',
};

export default async function EsqueciSenhaPage({ searchParams }: { searchParams: Promise<{ erro?: string; ok?: string }> }) {
  const { erro, ok } = await searchParams;
  if (await getCurrentUser()) redirect('/conta');

  return (
    <main id="conteudo" tabIndex={-1} className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <form action={pedirRedefinicao} className="w-full max-w-sm p-6 sm:p-8 border border-gray-100 rounded-xl bg-surface space-y-4">
        <h1 className="text-2xl font-bold text-base">Esqueci a senha</h1>
        {ok ? (
          <p role="status" className="text-sm text-green-700">
            Se existir uma conta com esse e-mail, enviamos um link para criar uma nova senha. Ele vale por 30 minutos. Confira também o spam.
          </p>
        ) : (
          <>
            <p className="text-text text-sm">Informe o e-mail da sua conta e enviaremos um link para redefinir a senha.</p>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-base mb-1">E-mail</label>
              <input id="email" name="email" type="email" required autoComplete="username" className="w-full rounded-lg border border-gray-300 px-3 py-2" />
            </div>
            {erro && MENSAGENS[erro] && <p role="alert" className="text-sm text-red-700">{MENSAGENS[erro]}</p>}
            <button type="submit" className="w-full rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">Enviar link</button>
          </>
        )}
        <p className="text-xs text-text text-center">
          <Link href="/login" className="underline underline-offset-2">Voltar para o login</Link>
        </p>
      </form>
    </main>
  );
}
