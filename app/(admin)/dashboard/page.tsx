import { requireStaff } from '@/lib/auth';
import DashboardView from './DashboardView';

export default async function DashboardPage() {
  await requireStaff();
  return <DashboardView />;
}
