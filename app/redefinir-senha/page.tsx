import type { Metadata } from 'next';
import Link from 'next/link';
import { MIN_PASSWORD } from '@/lib/auth';
import { redefinirSenhaPorToken } from './actions';

export const metadata: Metadata = { title: 'Nova senha', robots: { index: false, follow: false }, referrer: 'no-referrer' };
export const dynamic = 'force-dynamic';

const MENSAGENS: Record<string, string> = {
  senha: `A senha precisa ter ao menos ${MIN_PASSWORD} caracteres e não pode ser repetitiva.`,
  confirma: 'As senhas não conferem.',
  bloqueado: 'Muitas tentativas. Aguarde alguns minutos.',
  indisponivel: 'Não foi possível salvar agora. Tente novamente.',
};

export default async function RedefinirSenhaPage({ searchParams }: { searchParams: Promise<{ token?: string; erro?: string }> }) {
  const { token, erro } = await searchParams;
  const campo = 'w-full rounded-lg border border-gray-300 px-3 py-2';
  const semToken = !token || erro === 'invalido';

  return (
    <main id="conteudo" tabIndex={-1} className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm p-6 sm:p-8 border border-gray-100 rounded-xl bg-surface space-y-4">
        <h1 className="text-2xl font-bold text-base">Nova senha</h1>
        {semToken ? (
          <>
            <p role="alert" className="text-sm text-red-700">Link inválido, expirado ou já usado. Peça um novo.</p>
            <Link href="/esqueci-senha" className="block w-full text-center rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">Pedir novo link</Link>
          </>
        ) : (
          <form action={redefinirSenhaPorToken} className="space-y-4">
            <input type="hidden" name="token" value={token} />
            <div>
              <label htmlFor="senha" className="block text-sm font-medium text-base mb-1">Nova senha</label>
              <input id="senha" name="senha" type="password" required minLength={MIN_PASSWORD} autoComplete="new-password" className={campo} />
            </div>
            <div>
              <label htmlFor="confirma" className="block text-sm font-medium text-base mb-1">Repita a senha</label>
              <input id="confirma" name="confirma" type="password" required minLength={MIN_PASSWORD} autoComplete="new-password" className={campo} />
            </div>
            {erro && MENSAGENS[erro] && <p role="alert" className="text-sm text-red-700">{MENSAGENS[erro]}</p>}
            <button type="submit" className="w-full rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">Salvar nova senha</button>
          </form>
        )}
      </div>
    </main>
  );
}
