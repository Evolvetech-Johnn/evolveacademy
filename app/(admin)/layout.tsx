import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import AdminShell from '@/components/AdminShell';
import { requireAdmin } from '@/lib/adminAuth';

export const metadata: Metadata = { robots: { index: false, follow: false } };

// Camada 1 do gate; cada página e a API repetem a checagem (layouts não re-renderizam em toda navegação).
export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  return <AdminShell>{children}</AdminShell>;
}
