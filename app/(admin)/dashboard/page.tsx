import { requireAdmin } from '@/lib/adminAuth';
import DashboardView from './DashboardView';

export default async function DashboardPage() {
  await requireAdmin();
  return <DashboardView />;
}
