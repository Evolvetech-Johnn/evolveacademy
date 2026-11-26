'use server';

import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { log } from '@/lib/log';
import {
  authConfigured,
  clearFailures,
  clientIp,
  endSession,
  getDummyHash,
  isStaff,
  recordFailure,
  safeNext,
  startSession,
  tooManyAttempts,
  verifyPassword,
} from '@/lib/auth';
import type { UserRole } from '@/lib/types';

export async function entrar(formData: FormData) {
  const next = safeNext(formData.get('next'), '');
  const volta = (erro: string) => redirect(`/login?erro=${erro}${next ? `&next=${encodeURIComponent(next)}` : ''}`);

  if (!authConfigured()) volta('config');

  const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 254);
  const senha = String(formData.get('senha') ?? '').slice(0, 200);
  const ip = await clientIp();
  // duas chaves: por IP (varredura de e-mails) e por e-mail (força bruta numa conta)
  const chaves = [`ip:${ip}`, `email:${email}`];

  if (chaves.some(tooManyAttempts)) {
    log('warn', 'auth.bloqueado', { ip });
    volta('bloqueado');
  }

  const { data: user, error } = await supabase
    .from('users')
    .select('id, password, role')
    .eq('email', email)
    .maybeSingle<{ id: string; password: string; role: UserRole }>();
  if (error) {
    log('error', 'auth.db', { mensagem: error.message });
    volta('indisponivel');
  }

  const ok = await verifyPassword(senha, user?.password ?? (await getDummyHash()));
  if (!user || !ok) {
    chaves.forEach(recordFailure);
    log('warn', 'auth.falha', { ip });
    await new Promise((resolve) => setTimeout(resolve, 400));
    volta('credenciais');
  }

  chaves.forEach(clearFailures);
  await startSession(user!);
  log('info', 'auth.entrou', { usuario: user!.id, papel: user!.role });
  redirect(safeNext(next, isStaff(user!.role) ? '/dashboard' : '/meus-cursos'));
}

export async function sair() {
  await endSession();
  redirect('/login');
}
