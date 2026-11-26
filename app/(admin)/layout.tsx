import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import AdminShell from '@/components/AdminShell';
import { requireStaff } from '@/lib/auth';

export const metadata: Metadata = { robots: { index: false, follow: false } };

// Camada 1 do gate; cada página, action e a API repetem a checagem (layouts não re-renderizam em toda navegação).
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await requireStaff();
  return <AdminShell userName={user.name} role={user.role}>{children}</AdminShell>;
}
