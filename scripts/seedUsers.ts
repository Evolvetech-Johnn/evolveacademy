// Cria (ou confirma) as contas iniciais da plataforma:
//   johnn@evolvetech.com.br   -> professor e administrador (role "owner": painel completo)
//   marcio@evolvetech.com.br  -> aluno, com acesso a todos os cursos publicados
//
// Uso:  npm run seed:users
// Senhas: SEED_PROFESSOR_PASSWORD / SEED_STUDENT_PASSWORD, ou geradas aleatoriamente e mostradas
// UMA vez no terminal. Idempotente: conta que já existe não tem a senha trocada (a menos que
// RESET_PASSWORDS=1). Nenhuma senha fica no código nem no git.
import { randomBytes } from 'node:crypto';
import * as dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import { hashPassword, passwordProblem } from '../lib/password';

dotenv.config({ path: '.env.local' });

const ACCOUNTS = [
  { email: 'johnn@evolvetech.com.br', name: 'Johnn', role: 'owner', envVar: 'SEED_PROFESSOR_PASSWORD', enrollAll: false },
  { email: 'marcio@evolvetech.com.br', name: 'Marcio', role: 'student', envVar: 'SEED_STUDENT_PASSWORD', enrollAll: true },
] as const;

async function main() {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) throw new Error('Defina SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.');
  const db = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
  const reset = process.env.RESET_PASSWORDS === '1';

  const { data: courses, error: coursesError } = await db.from('courses').select('id, slug').eq('is_published', true);
  if (coursesError) throw coursesError;

  for (const account of ACCOUNTS) {
    const { data: existing, error } = await db.from('users').select('id').eq('email', account.email).maybeSingle();
    if (error) throw error;

    let userId = existing?.id as string | undefined;
    if (!userId || reset) {
      const given = process.env[account.envVar];
      const password = given ?? randomBytes(15).toString('base64url');
      const problem = passwordProblem(password);
      if (problem) throw new Error(`${account.envVar}: ${problem}`);

      const row = { email: account.email, name: account.name, role: account.role, password: await hashPassword(password), email_verified_at: new Date().toISOString() };
      const result = userId
        ? await db.from('users').update(row).eq('id', userId).select('id').single()
        : await db.from('users').insert(row).select('id').single();
      if (result.error) throw result.error;
      userId = result.data.id as string;
      console.log(`${userId === existing?.id ? 'atualizado' : 'criado'}: ${account.email} (${account.role})`);
      console.log(`   senha inicial: ${given ? '(a definida em ' + account.envVar + ')' : password}`);
    } else {
      console.log(`já existe: ${account.email} (senha mantida)`);
    }

    if (account.enrollAll) {
      for (const course of courses ?? []) {
        const { error: enrollError } = await db
          .from('enrollments')
          .upsert({ user_id: userId, course_id: course.id, status: 'active' }, { onConflict: 'user_id,course_id' });
        if (enrollError) throw enrollError;
      }
      console.log(`   matriculado em: ${(courses ?? []).map((c) => c.slug).join(', ')}`);
    }
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
