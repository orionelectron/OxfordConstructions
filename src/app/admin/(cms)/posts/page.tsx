import Link from 'next/link';
import { getDb, PostRow } from '@/lib/db';
import { PageHeader } from '@/components/admin/PageHeader';
import { PostsTable } from '@/components/admin/PostsTable';
import { Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AdminPostsPage() {
  const db = getDb();
  const posts = db
    .prepare('SELECT * FROM posts ORDER BY published_at DESC')
    .all() as PostRow[];

  const published = posts.filter((p) => p.published).length;
  const drafts = posts.length - published;

  return (
    <div className="space-y-5">
      <PageHeader
        title="News & Articles"
        subtitle={`${posts.length} total · ${published} published · ${drafts} draft`}
        crumbs={[{ label: 'News & Articles' }]}
        actions={
          <Link href="/admin/posts/new" className="btn-primary">
            <Plus className="w-4 h-4" />
            New Post
          </Link>
        }
      />
      <PostsTable posts={posts} />
    </div>
  );
}
