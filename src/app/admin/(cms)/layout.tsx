import { redirect } from 'next/navigation';
import { AdminSidebar } from '@/components/AdminSidebar';
import { AdminProviders } from '@/components/admin/AdminProviders';
import { getCurrentUser } from '@/lib/auth';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/admin/login');
  }
  return (
    <div className="min-h-screen bg-brand-50 flex">
      <AdminSidebar user={user} />
      <div className="flex-1 lg:ml-64">
        <AdminProviders>
          <main className="p-6 md:p-8">{children}</main>
        </AdminProviders>
      </div>
    </div>
  );
}
