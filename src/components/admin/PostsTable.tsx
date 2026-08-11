'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { ListToolbar, type FilterGroup } from '@/components/admin/ListToolbar';
import { AdminPostRow } from '@/app/admin/(cms)/posts/AdminPostRow';

const CATEGORY_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'news', label: 'News' },
  { value: 'awards', label: 'Awards' },
  { value: 'insights', label: 'Insights' },
  { value: 'projects', label: 'Projects' },
  { value: 'careers', label: 'Careers' },
];

const filterGroups: FilterGroup[] = [
  { key: 'category', label: 'Category', options: CATEGORY_OPTIONS },
  {
    key: 'status',
    label: 'Status',
    options: [
      { value: '', label: 'All' },
      { value: 'published', label: 'Published' },
      { value: 'draft', label: 'Draft' },
    ],
  },
];

export function PostsTable({ posts }: { posts: any[] }) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});

  const setFilter = (key: string, value: string) =>
    setFilters((f) => ({ ...f, [key]: value }));

  const query = search.trim().toLowerCase();
  const filtered = posts.filter((p) => {
    if (filters.category && p.category !== filters.category) return false;
    if (filters.status === 'published' && !p.published) return false;
    if (filters.status === 'draft' && p.published) return false;
    if (!query) return true;
    return [p.title, p.excerpt, p.author, p.category]
      .filter(Boolean)
      .some((f: string) => f.toLowerCase().includes(query));
  });

  return (
    <>
      <ListToolbar
        search={search}
        onSearch={setSearch}
        placeholder="Search articles…"
        filterGroups={filterGroups}
        filters={filters}
        onFilter={setFilter}
      />
      <div className="bg-white rounded-lg border border-brand-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-brand-500 mb-4">
              {posts.length === 0 ? 'No posts yet. Write your first article!' : 'No articles match your search.'}
            </p>
            {posts.length === 0 ? (
              <Link href="/admin/posts/new" className="btn-primary">
                <Plus className="w-4 h-4" />
                Write Post
              </Link>
            ) : null}
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-brand-50 border-b border-brand-100">
              <tr>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5">
                  Article
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden md:table-cell">
                  Category
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden lg:table-cell">
                  Author
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden lg:table-cell">
                  Status
                </th>
                <th className="text-right text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {filtered.map((p) => (
                <AdminPostRow key={p.id} post={p} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
