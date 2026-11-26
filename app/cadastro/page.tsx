import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser, MIN_PASSWORD, safeNext } from '@/lib/auth';
import { cadastrar } from './actions';

export const metadata: Metadata = { title: 'Criar conta', robots: { index: false, follow: false } };

const MENSAGENS: Record<string, string> = {
  dados: 'Confira nome e e-mail.',
  senha: `A senha precisa ter ao menos ${MIN_PASSWORD} caracteres e não pode ser repetitiva.`,
  existe: 'Já existe uma conta com esse e-mail. Use "Entrar".',
  bloqueado: 'Muitas tentativas. Aguarde alguns minutos.',
  indisponivel: 'Não foi possível criar a conta agora. Tente novamente.',
};

export default async function CadastroPage({ searchParams }: { searchParams: Promise<{ erro?: string; next?: string }> }) {
  const { erro, next } = await searchParams;
  if (await getCurrentUser()) redirect(safeNext(next, '/meus-cursos'));
  const campo = 'w-full rounded-lg border border-gray-300 px-3 py-2';
  const destino = safeNext(next, '');

  return (
    <main id="conteudo" tabIndex={-1} className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <form action={cadastrar} className="w-full max-w-sm p-6 sm:p-8 border border-gray-100 rounded-xl bg-surface space-y-4">
        <h1 className="text-2xl font-bold text-base">Criar conta</h1>
        <input type="hidden" name="next" value={destino} />
        <div>
          <label htmlFor="nome" className="block text-sm font-medium text-base mb-1">Nome completo</label>
          <input id="nome" name="nome" required maxLength={120} autoComplete="name" className={campo} />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-base mb-1">E-mail</label>
          <input id="email" name="email" type="email" required autoComplete="username" className={campo} />
        </div>
        <div>
          <label htmlFor="senha" className="block text-sm font-medium text-base mb-1">Senha</label>
          <input id="senha" name="senha" type="password" required minLength={MIN_PASSWORD} autoComplete="new-password" className={campo} />
          <p className="text-xs text-text mt-1">Mínimo de {MIN_PASSWORD} caracteres.</p>
        </div>
        {erro && MENSAGENS[erro] && <p role="alert" className="text-sm text-red-700">{MENSAGENS[erro]}</p>}
        <button type="submit" className="w-full rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">Criar conta</button>
        <p className="text-xs text-text text-center">
          Já tem conta?{' '}
          <Link href={`/login${destino ? `?next=${encodeURIComponent(destino)}` : ''}`} className="underline underline-offset-2">Entrar</Link>
        </p>
      </form>
    </main>
  );
}
