import { supabase } from '@/lib/supabase';
import { MIN_PASSWORD, requireOwner } from '@/lib/auth';
import { alterarPapel, criarUsuario, excluirUsuario, redefinirSenha } from './actions';

export const metadata = { title: 'Usuários' };
export const dynamic = 'force-dynamic';

const MENSAGENS: Record<string, string> = {
  dados: 'Confira os dados informados.',
  senha: `A senha precisa ter ao menos ${MIN_PASSWORD} caracteres e não pode ser repetitiva.`,
  existe: 'Já existe uma conta com esse e-mail.',
  proprio: 'Você não pode alterar ou excluir a sua própria conta por aqui (senha: Minha conta).',
  ultimo: 'A plataforma precisa ter ao menos um administrador.',
  confirmar: 'Marque a confirmação para excluir.',
  indisponivel: 'Não foi possível salvar agora. Tente novamente.',
};
const OK: Record<string, string> = {
  criado: 'Usuário criado. Envie a senha por um canal seguro.',
  papel: 'Papel alterado.',
  senha: 'Senha redefinida. As sessões abertas dessa conta foram encerradas.',
  excluido: 'Usuário excluído.',
};
const ROTULO: Record<string, string> = { owner: 'Administrador', professor: 'Professor', student: 'Aluno' };

export default async function UsuariosPage({ searchParams }: { searchParams: Promise<{ erro?: string; ok?: string }> }) {
  const me = await requireOwner();
  const { erro, ok } = await searchParams;

  const { data: users, error } = await supabase
    .from('users')
    .select('id, name, email, role, created_at')
    .order('role')
    .order('created_at', { ascending: false });
  if (error) throw error;

  const campo = 'w-full rounded-lg border border-gray-300 px-3 py-2';
  const botao = 'rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 whitespace-nowrap text-sm';
  const papeis = (
    <>
      <option value="student">Aluno</option>
      <option value="professor">Professor</option>
      <option value="owner">Administrador</option>
    </>
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-base">Usuários</h1>
        <p className="text-text mt-1">Administração de contas e papéis (exclusivo do administrador)</p>
        {erro && MENSAGENS[erro] && <p role="alert" className="text-sm text-red-700 mt-2">{MENSAGENS[erro]}</p>}
        {ok && OK[ok] && <p role="status" className="text-sm text-green-700 mt-2">{OK[ok]}</p>}
      </div>

      <form action={criarUsuario} className="p-4 sm:p-6 border border-gray-100 rounded-xl bg-surface mb-8">
        <h2 className="text-lg font-semibold text-base mb-4">Novo usuário</h2>
        <div className="grid gap-4 md:grid-cols-4">
          <div>
            <label htmlFor="n-nome" className="block text-sm font-medium text-base mb-1">Nome</label>
            <input id="n-nome" name="nome" required maxLength={120} className={campo} />
          </div>
          <div>
            <label htmlFor="n-email" className="block text-sm font-medium text-base mb-1">E-mail</label>
            <input id="n-email" name="email" type="email" required className={campo} />
          </div>
          <div>
            <label htmlFor="n-senha" className="block text-sm font-medium text-base mb-1">Senha inicial</label>
            <input id="n-senha" name="senha" required minLength={MIN_PASSWORD} autoComplete="off" className={campo} />
          </div>
          <div>
            <label htmlFor="n-papel" className="block text-sm font-medium text-base mb-1">Papel</label>
            <select id="n-papel" name="papel" defaultValue="professor" className={campo}>{papeis}</select>
          </div>
        </div>
        <button type="submit" className="mt-4 rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">Criar usuário</button>
      </form>

      <div className="space-y-4">
        {(users ?? []).map((u) => {
          const self = u.id === me.id;
          return (
            <div key={u.id} className="p-4 sm:p-6 border border-gray-100 rounded-xl bg-surface">
              <p className="font-semibold text-base">
                {u.name} {self && <span className="text-xs font-normal text-text">(você)</span>}
              </p>
              <p className="text-sm text-text mb-4">
                {u.email} · <strong>{ROTULO[u.role]}</strong>
              </p>
              {self ? (
                <p className="text-sm text-text">Sua conta é gerenciada em Minha conta.</p>
              ) : (
                <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
                  <form action={alterarPapel} className="flex items-center gap-2">
                    <input type="hidden" name="usuario" value={u.id} />
                    <select name="papel" defaultValue={u.role} aria-label={`Papel de ${u.name}`} className="rounded-lg border border-gray-300 px-2 py-1.5 text-sm">{papeis}</select>
                    <button type="submit" className={botao}>Salvar papel</button>
                  </form>
                  <form action={redefinirSenha} className="flex items-center gap-2">
                    <input type="hidden" name="usuario" value={u.id} />
                    <input name="senha" required minLength={MIN_PASSWORD} autoComplete="off" placeholder="Nova senha" aria-label={`Nova senha de ${u.name}`} className="rounded-lg border border-gray-300 px-2 py-1.5 text-sm w-40" />
                    <button type="submit" className={botao}>Redefinir senha</button>
                  </form>
                  <form action={excluirUsuario} className="flex items-center gap-2">
                    <input type="hidden" name="usuario" value={u.id} />
                    <label className="flex items-center gap-1 text-sm text-text">
                      <input type="checkbox" name="confirmar" value="sim" required /> confirmo
                    </label>
                    <button type="submit" className={`${botao} text-red-700`}>Excluir</button>
                  </form>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
