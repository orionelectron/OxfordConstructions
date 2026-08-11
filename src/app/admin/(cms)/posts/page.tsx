import Link from 'next/link';
import { getDb, PostRow } from '@/lib/db';
import { AdminPostRow } from './AdminPostRow';
import { Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AdminPostsPage() {
  const db = getDb();
  const posts = db
    .prepare('SELECT * FROM posts ORDER BY published_at DESC')
    .all() as PostRow[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-brand-900">News & Articles</h1>
          <p className="text-brand-600 mt-1">
            {posts.length} total · {posts.filter((p) => p.published).length} published ·{' '}
            {posts.filter((p) => !p.published).length} draft
          </p>
        </div>
        <Link href="/admin/posts/new" className="btn-primary">
          <Plus className="w-4 h-4" />
          New Post
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 overflow-hidden">
        {posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-brand-500 mb-4">No posts yet. Write your first article!</p>
            <Link href="/admin/posts/new" className="btn-primary">
              <Plus className="w-4 h-4" />
              Write Post
            </Link>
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
              {posts.map((p) => (
                <AdminPostRow key={p.id} post={p} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
