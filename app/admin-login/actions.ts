'use server';

import { redirect } from 'next/navigation';
import { adminConfigured, clearAdminCookie, passwordMatches, setAdminCookie } from '@/lib/adminAuth';

export async function entrar(formData: FormData) {
  if (!adminConfigured()) redirect('/admin-login?erro=config');

  const senha = String(formData.get('senha') ?? '');
  if (!passwordMatches(senha)) {
    await new Promise((resolve) => setTimeout(resolve, 600)); // atraso fixo contra tentativa em massa
    redirect('/admin-login?erro=senha');
  }

  await setAdminCookie();
  redirect('/dashboard');
}

export async function sair() {
  await clearAdminCookie();
  redirect('/admin-login');
}
