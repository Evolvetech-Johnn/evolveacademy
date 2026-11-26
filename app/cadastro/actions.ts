'use server';

import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { clientIp, hashPassword, passwordProblem, recordFailure, safeNext, startSession, tooManyAttempts } from '@/lib/auth';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Cadastro aberto: cria só conta de ALUNO, sem acesso a nada pago (o acesso nasce do pagamento).
// ponytail: sem confirmação de e-mail ainda; como a conta não libera conteúdo sozinha, o risco é
// só alguém abrir conta com e-mail alheio. Adicionar verificação por e-mail junto da recuperação de senha.
export async function cadastrar(formData: FormData) {
  const next = safeNext(formData.get('next'), '');
  const volta = (erro: string) => redirect(`/cadastro?erro=${erro}${next ? `&next=${encodeURIComponent(next)}` : ''}`);

  const name = String(formData.get('nome') ?? '').trim().slice(0, 120);
  const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 254);
  const senha = String(formData.get('senha') ?? '').slice(0, 200);

  const chave = `cadastro:${await clientIp()}`;
  if (tooManyAttempts(chave)) volta('bloqueado');
  recordFailure(chave); // conta toda tentativa: cadastro em massa por IP é freado

  if (!name || !EMAIL.test(email)) volta('dados');
  if (passwordProblem(senha)) volta('senha');

  const password = await hashPassword(senha);
  const { data: user, error } = await supabase
    .from('users')
    .insert({ name, email, password, role: 'student' })
    .select('id')
    .single<{ id: string }>();
  if (error) {
    log('warn', 'cadastro.falha', { codigo: error.code });
    volta(error.code === '23505' ? 'existe' : 'indisponivel');
  }

  await startSession({ id: user!.id, password });
  log('info', 'cadastro.ok', { usuario: user!.id });
  redirect(safeNext(next, '/meus-cursos'));
}
