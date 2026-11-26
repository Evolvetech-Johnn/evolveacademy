import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { requireUser } from '@/lib/auth';

export const metadata: Metadata = { robots: { index: false, follow: false } };

// Área logada: qualquer usuário autenticado (aluno, professor ou dono). Cada página repete a
// checagem de matrícula — layouts não re-renderizam em toda navegação.
export default async function StudentLayout({ children }: { children: ReactNode }) {
  await requireUser();
  return <div className="min-h-screen bg-surface">{children}</div>;
}
