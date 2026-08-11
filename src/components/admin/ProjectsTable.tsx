'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { ListToolbar, type FilterGroup } from '@/components/admin/ListToolbar';
import { AdminProjectRow } from '@/app/admin/(cms)/projects/AdminProjectRow';

const STATUS_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'completed', label: 'Completed' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'on-hold', label: 'On Hold' },
];

const filterGroups: FilterGroup[] = [
  { key: 'status', label: 'Status', options: STATUS_OPTIONS },
  {
    key: 'featured',
    label: 'Featured',
    options: [
      { value: '', label: 'All' },
      { value: '1', label: 'Featured' },
      { value: '0', label: 'Not featured' },
    ],
  },
];

export function ProjectsTable({ projects }: { projects: any[] }) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});

  const setFilter = (key: string, value: string) =>
    setFilters((f) => ({ ...f, [key]: value }));

  const query = search.trim().toLowerCase();
  const filtered = projects.filter((p) => {
    if (filters.status && p.status !== filters.status) return false;
    if (filters.featured && String(p.featured ? 1 : 0) !== filters.featured) return false;
    if (!query) return true;
    return [p.title, p.location, p.category, p.client, p.status]
      .filter(Boolean)
      .some((f: string) => f.toLowerCase().includes(query));
  });

  return (
    <>
      <ListToolbar
        search={search}
        onSearch={setSearch}
        placeholder="Search projects…"
        filterGroups={filterGroups}
        filters={filters}
        onFilter={setFilter}
      />
      <div className="bg-white rounded-lg border border-brand-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-brand-500 mb-4">
              {projects.length === 0
                ? 'No projects yet. Add your first one!'
                : 'No projects match your search.'}
            </p>
            {projects.length === 0 ? (
              <Link href="/admin/projects/new" className="btn-primary">
                <Plus className="w-4 h-4" />
                Add Project
              </Link>
            ) : null}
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
              {filtered.map((p) => (
                <AdminProjectRow key={p.id} project={p} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
