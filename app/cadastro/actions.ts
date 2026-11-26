'use server';

import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import { clientIp, hashPassword, passwordProblem, recordFailure, safeNext, tooManyAttempts } from '@/lib/auth';
import { sendVerificationEmail } from '@/lib/verification';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Cadastro aberto: cria só conta de ALUNO, sem acesso a nada pago (o acesso nasce do pagamento).
// A conta nasce sem e-mail confirmado e só entra depois de clicar no link enviado (impede abrir
// conta com e-mail alheio). Contas criadas pela equipe em /alunos e /usuarios já nascem confirmadas.
export async function cadastrar(formData: FormData) {
  const next = safeNext(formData.get('next'), '');
  const volta = (erro: string) => redirect(`/cadastro?erro=${erro}${next ? `&next=${encodeURIComponent(next)}` : ''}`);

  const name = String(formData.get('nome') ?? '').trim().slice(0, 120);
  const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 254);
  const senha = String(formData.get('senha') ?? '').slice(0, 200);

  const chave = `cadastro:${await clientIp()}`;
  if (await tooManyAttempts(chave)) volta('bloqueado');
  await recordFailure(chave); // conta toda tentativa: cadastro em massa por IP é freado

  if (!name || !EMAIL.test(email)) volta('dados');
  if (passwordProblem(senha)) volta('senha');

  const password = await hashPassword(senha);
  const { data: user, error } = await supabase
    .from('users')
    .insert({ name, email, password, role: 'student' })
    .select('id, name, email')
    .single<{ id: string; name: string; email: string }>();
  if (error) {
    log('warn', 'cadastro.falha', { codigo: error.code });
    volta(error.code === '23505' ? 'existe' : 'indisponivel');
  }

  await sendVerificationEmail(user!); // se falhar, o aluno pede novo link em /verificar-email
  log('info', 'cadastro.ok', { usuario: user!.id });
  redirect('/verificar-email?ok=criado');
}
