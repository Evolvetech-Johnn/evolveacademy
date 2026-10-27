import type { Metadata } from 'next';
import { entrar } from './actions';

export const metadata: Metadata = {
  title: 'Acesso restrito',
  robots: { index: false, follow: false },
};

const MENSAGENS: Record<string, string> = {
  senha: 'Senha incorreta.',
  config: 'Painel desativado: defina ADMIN_PASSWORD (16+ caracteres) e ADMIN_SESSION_SECRET (32+ caracteres) no ambiente.',
};

export default async function AdminLoginPage({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;

  return (
    <main id="conteudo" tabIndex={-1} className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <form action={entrar} className="w-full max-w-sm p-6 sm:p-8 border border-gray-100 rounded-xl bg-surface space-y-4">
        <h1 className="text-2xl font-bold text-base">Acesso restrito</h1>
        <p className="text-text text-sm">Área administrativa da Evolveacademy.</p>

        <div>
          <label htmlFor="senha" className="block text-sm font-medium text-base mb-1">
            Senha
          </label>
          <input
            id="senha"
            name="senha"
            type="password"
            required
            autoComplete="current-password"
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </div>

        {erro && MENSAGENS[erro] && (
          <p role="alert" className="text-sm text-red-700">
            {MENSAGENS[erro]}
          </p>
        )}

        <button type="submit" className="w-full rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">
          Entrar
        </button>
      </form>
    </main>
  );
}
