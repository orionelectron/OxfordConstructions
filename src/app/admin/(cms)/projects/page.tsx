import Link from 'next/link';
import Image from 'next/image';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { getAllProjects } from '@/lib/queries';
import { AdminProjectRow } from './AdminProjectRow';

export const dynamic = 'force-dynamic';

export default function AdminProjectsPage() {
  const projects = getAllProjects() as any[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-brand-900">Projects</h1>
          <p className="text-brand-600 mt-1">{projects.length} total</p>
        </div>
        <Link href="/admin/projects/new" className="btn-primary">
          <Plus className="w-4 h-4" />
          New Project
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 overflow-hidden">
        {projects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-brand-500 mb-4">No projects yet. Add your first one!</p>
            <Link href="/admin/projects/new" className="btn-primary">
              <Plus className="w-4 h-4" />
              Add Project
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-brand-50 border-b border-brand-100">
              <tr>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5">
                  Project
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden md:table-cell">
                  Category
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden lg:table-cell">
                  Status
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
              {projects.map((p) => (
                <AdminProjectRow key={p.id} project={p} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
