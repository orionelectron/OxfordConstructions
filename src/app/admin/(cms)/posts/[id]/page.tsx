import { notFound } from 'next/navigation';
import { PostForm } from '@/components/PostForm';
import { getPostById } from '@/lib/queries';
import { PageHeader } from '@/components/admin/PageHeader';

export const dynamic = 'force-dynamic';

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = getPostById(parseInt(id, 10));
  if (!post) return notFound();

  return (
    <div>
      <PageHeader
        title="Edit Article"
        subtitle={post.title}
        crumbs={[{ label: 'News & Articles', href: '/admin/posts' }, { label: 'Edit' }]}
      />
      <PostForm mode="edit" initial={post} />
    </div>
  );
}
