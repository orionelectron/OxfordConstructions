import Link from 'next/link';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { getAllSpecialists } from '@/lib/queries';
import { AdminSpecialistRow } from './AdminSpecialistRow';

export const dynamic = 'force-dynamic';

export default function AdminSpecialistsPage() {
  const specialists = getAllSpecialists() as any[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-brand-900">Team Specialists</h1>
          <p className="text-brand-600 mt-1">{specialists.length} total</p>
        </div>
        <Link href="/admin/specialists/new" className="btn-primary">
          <Plus className="w-4 h-4" />
          Add Specialist
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 overflow-hidden">
        {specialists.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-brand-500 mb-4">No team members yet. Add your first one!</p>
            <Link href="/admin/specialists/new" className="btn-primary">
              <Plus className="w-4 h-4" />
              Add Specialist
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-brand-50 border-b border-brand-100">
              <tr>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5">
                  Member
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden md:table-cell">
                  Role
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden lg:table-cell">
                  Department
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden lg:table-cell">
                  Experience
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden lg:table-cell">
                  Featured
                </th>
                <th className="text-right text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {specialists.map((s) => (
                <AdminSpecialistRow key={s.id} specialist={s} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
