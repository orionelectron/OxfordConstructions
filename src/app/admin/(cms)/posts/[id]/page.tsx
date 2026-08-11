import { notFound } from 'next/navigation';
import { PostForm } from '@/components/PostForm';
import { getPostById } from '@/lib/queries';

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
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-brand-900">Edit Article</h1>
        <p className="text-brand-600 mt-1 line-clamp-1">{post.title}</p>
      </div>
      <PostForm mode="edit" initial={post} />
    </div>
  );
}
