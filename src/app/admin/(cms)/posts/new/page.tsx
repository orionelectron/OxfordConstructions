import { PostForm } from '@/components/PostForm';

export default function NewPostPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-brand-900">New Article</h1>
        <p className="text-brand-600 mt-1">Write a news post, insight, or announcement.</p>
      </div>
      <PostForm mode="create" />
    </div>
  );
}
