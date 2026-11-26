import { supabase } from '@/lib/supabase';
import { MIN_PASSWORD, requireStaff } from '@/lib/auth';
import { alterarAcesso, criarAluno } from './actions';

export const metadata = { title: 'Alunos' };
export const dynamic = 'force-dynamic';

const MENSAGENS: Record<string, string> = {
  dados: 'Confira nome e e-mail.',
  senha: `A senha inicial precisa ter ao menos ${MIN_PASSWORD} caracteres.`,
  existe: 'Já existe uma conta com esse e-mail.',
  indisponivel: 'Não foi possível salvar agora. Tente novamente.',
};

export default async function AlunosPage({ searchParams }: { searchParams: Promise<{ erro?: string; ok?: string }> }) {
  await requireStaff();
  const { erro, ok } = await searchParams;

  const [students, courses, enrollments] = await Promise.all([
    supabase.from('users').select('id, name, email, created_at').eq('role', 'student').order('created_at', { ascending: false }),
    supabase.from('courses').select('id, title').eq('is_published', true).order('title'),
    supabase.from('enrollments').select('user_id, course_id').eq('status', 'active'),
  ]);
  if (students.error || courses.error || enrollments.error) throw students.error ?? courses.error ?? enrollments.error;

  const active = new Set((enrollments.data ?? []).map((e) => `${e.user_id}:${e.course_id}`));
  const campo = 'w-full rounded-lg border border-gray-300 px-3 py-2';

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-base">Alunos</h1>
        <p className="text-text mt-1">Crie contas e controle quem acessa cada curso</p>
      </div>

      <form action={criarAluno} className="p-4 sm:p-6 border border-gray-100 rounded-xl bg-surface mb-8">
        <h2 className="text-lg font-semibold text-base mb-4">Novo aluno</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="nome" className="block text-sm font-medium text-base mb-1">Nome</label>
            <input id="nome" name="nome" required maxLength={120} className={campo} />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-base mb-1">E-mail</label>
            <input id="email" name="email" type="email" required className={campo} />
          </div>
          <div>
            <label htmlFor="senha" className="block text-sm font-medium text-base mb-1">Senha inicial</label>
            <input id="senha" name="senha" type="text" required minLength={MIN_PASSWORD} autoComplete="off" className={campo} />
          </div>
        </div>
        {erro && MENSAGENS[erro] && (
          <p role="alert" className="text-sm text-red-700 mt-3">{MENSAGENS[erro]}</p>
        )}
        {ok && <p role="status" className="text-sm text-green-700 mt-3">Aluno criado. Envie a senha inicial por um canal seguro e peça para ele trocá-la em Minha conta.</p>}
        <button type="submit" className="mt-4 rounded-lg bg-gray-900 text-white font-medium px-4 py-2.5">
          Criar aluno
        </button>
      </form>

      <div className="space-y-4">
        {(students.data ?? []).length === 0 && <p className="text-text">Nenhum aluno cadastrado ainda.</p>}
        {(students.data ?? []).map((student) => (
          <div key={student.id} className="p-4 sm:p-6 border border-gray-100 rounded-xl bg-surface">
            <p className="font-semibold text-base">{student.name}</p>
            <p className="text-sm text-text mb-4">{student.email}</p>
            <ul className="space-y-2">
              {(courses.data ?? []).map((course) => {
                const has = active.has(`${student.id}:${course.id}`);
                return (
                  <li key={course.id} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-text">
                      {course.title} — <strong className={has ? 'text-green-700' : 'text-gray-500'}>{has ? 'acesso ativo' : 'sem acesso'}</strong>
                    </span>
                    <form action={alterarAcesso}>
                      <input type="hidden" name="usuario" value={student.id} />
                      <input type="hidden" name="curso" value={course.id} />
                      <input type="hidden" name="acao" value={has ? 'revogar' : 'liberar'} />
                      <button type="submit" className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 whitespace-nowrap">
                        {has ? 'Revogar' : 'Liberar'}
                      </button>
                    </form>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
