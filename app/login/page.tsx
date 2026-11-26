import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser, isStaff, safeNext } from '@/lib/auth';
import { entrar } from './actions';

export const metadata: Metadata = {
  title: 'Entrar',
  robots: { index: false, follow: false },
};

const MENSAGENS: Record<string, string> = {
  credenciais: 'E-mail ou senha incorretos.',
  bloqueado: 'Muitas tentativas. Aguarde alguns minutos e tente de novo.',
  indisponivel: 'Não foi possível entrar agora. Tente novamente em instantes.',
  naoverificado: 'Confirme seu e-mail para entrar. Enviamos um link quando você criou a conta.',
  config: 'Login desativado: defina AUTH_SECRET (32+ caracteres) no ambiente do servidor.',
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ erro?: string; next?: string; ok?: string }> }) {
  const { erro, next, ok } = await searchParams;

  const user = await getCurrentUser();
  if (user) redirect(safeNext(next, isStaff(user.role) ? '/dashboard' : '/meus-cursos'));

  return (
    <main id="conteudo" tabIndex={-1} className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <form action={entrar} className="w-full max-w-sm p-6 sm:p-8 border border-gray-100 rounded-xl bg-surface space-y-4">
        <div className="flex items-center gap-2">
          <Image src="/logo.png" alt="" width={32} height={32} className="rounded-lg" priority />
          <span className="font-bold text-lg text-base">Evolveacademy</span>
        </div>
        <h1 className="text-2xl font-bold text-base">Entrar</h1>
        <p className="text-text text-sm">Acesse sua área de aluno ou o painel do professor.</p>

        <input type="hidden" name="next" value={safeNext(next, '')} />

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-base mb-1">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="username"
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </div>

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

        {erro === 'naoverificado' && (
          <p className="text-sm">
            <Link href="/verificar-email" className="underline underline-offset-2">
              Reenviar e-mail de confirmação
            </Link>
          </p>
        )}

        {ok === 'verificado' && (
          <p role="status" className="text-sm text-green-700">
            E-mail confirmado. Agora é só entrar.
          </p>
        )}

        {ok === 'senha' && (
          <p role="status" className="text-sm text-green-700">
            Senha redefinida. Entre com a nova senha.
          </p>
        )}

        {erro && MENSAGENS[erro] && (
          <p role="alert" className="text-sm text-red-700">
            {MENSAGENS[erro]}
          </p>
        )}

        <button type="submit" className="w-full rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">
          Entrar
        </button>
        <p className="text-xs text-text text-center">
          <Link href="/esqueci-senha" className="underline underline-offset-2">
            Esqueci a senha
          </Link>
        </p>
        <p className="text-xs text-text text-center">
          Ainda não tem conta?{' '}
          <Link href={`/cadastro${safeNext(next, '') ? `?next=${encodeURIComponent(safeNext(next, ''))}` : ''}`} className="underline underline-offset-2">
            Criar conta
          </Link>
        </p>
        <p className="text-xs text-text text-center">
          <Link href="/" className="underline underline-offset-2">
            Voltar para o site
          </Link>
        </p>
      </form>
    </main>
  );
}
