import { PostForm } from '@/components/PostForm';
import { PageHeader } from '@/components/admin/PageHeader';

export default function NewPostPage() {
  return (
    <div>
      <PageHeader
        title="New Article"
        subtitle="Write a news post, insight, or announcement."
        crumbs={[{ label: 'News & Articles', href: '/admin/posts' }, { label: 'New' }]}
      />
      <PostForm mode="create" />
    </div>
  );
}
