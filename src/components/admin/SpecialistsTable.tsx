'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { ListToolbar, type FilterGroup } from '@/components/admin/ListToolbar';
import { AdminSpecialistRow } from '@/app/admin/(cms)/specialists/AdminSpecialistRow';

const DEPARTMENTS = ['Architecture', 'Engineering', 'Project Management', 'Construction', 'Interior Design', 'Finance & Admin', 'Leadership'];

const filterGroups: FilterGroup[] = [
  {
    key: 'department',
    label: 'Department',
    options: [{ value: '', label: 'All' }, ...DEPARTMENTS.map((d) => ({ value: d, label: d }))],
  },
];

export function SpecialistsTable({ specialists }: { specialists: any[] }) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});

  const setFilter = (key: string, value: string) =>
    setFilters((f) => ({ ...f, [key]: value }));

  const query = search.trim().toLowerCase();
  const filtered = specialists.filter((s) => {
    if (filters.department && s.department !== filters.department) return false;
    if (!query) return true;
    return [s.name, s.role, s.department, s.email]
      .filter(Boolean)
      .some((f: string) => f.toLowerCase().includes(query));
  });

  return (
    <>
      <ListToolbar
        search={search}
        onSearch={setSearch}
        placeholder="Search team members…"
        filterGroups={filterGroups}
        filters={filters}
        onFilter={setFilter}
      />
      <div className="bg-white rounded-lg border border-brand-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-brand-500 mb-4">
              {specialists.length === 0
                ? 'No team members yet. Add your first one!'
                : 'No team members match your search.'}
            </p>
            {specialists.length === 0 ? (
              <Link href="/admin/specialists/new" className="btn-primary">
                <Plus className="w-4 h-4" />
                Add Specialist
              </Link>
            ) : null}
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
              {filtered.map((s) => (
                <AdminSpecialistRow key={s.id} specialist={s} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
