import { requireAdmin } from '@/lib/adminAuth';

export default async function SettingsPage() {
  await requireAdmin();
  return (
    <div>
      <h1 className="text-3xl font-bold text-base mb-8">Configurações</h1>
      <div className="p-8 border border-gray-100 rounded-xl bg-surface text-center">
        <p className="text-text">Em breve...</p>
      </div>
    </div>
  );
}
