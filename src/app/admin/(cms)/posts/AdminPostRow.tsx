'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Edit, Trash2, Eye, EyeOff, Loader2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { useConfirm } from '@/components/ui/confirm';
import { useToast } from '@/components/ui/toast';

export function AdminPostRow({ post }: { post: any }) {
  const router = useRouter();
  const { confirm } = useConfirm();
  const { toast } = useToast();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    const ok = await confirm({
      title: 'Delete article?',
      message: `"${post.title}" will be permanently deleted. This cannot be undone.`,
      confirmLabel: 'Delete',
      danger: true,
    });
    if (!ok) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/posts/${post.id}`, { method: 'DELETE' });
      if (res.ok) {
        toast('Article deleted');
        router.refresh();
      } else {
        toast('Failed to delete article', 'error');
        setDeleting(false);
      }
    } catch {
      toast('Network error', 'error');
      setDeleting(false);
    }
  };

  return (
    <tr className="hover:bg-brand-50/50">
      <td className="px-5 py-3.5">
        <div className="font-semibold text-brand-900 line-clamp-1 mb-1">{post.title}</div>
        <div className="text-xs text-brand-500 line-clamp-1">{post.excerpt}</div>
        <div className="text-xs text-brand-400 mt-1">{formatDate(post.published_at)}</div>
      </td>
      <td className="px-5 py-3.5 hidden md:table-cell">
        <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded bg-accent-50 text-accent-700">
          {post.category}
        </span>
      </td>
      <td className="px-5 py-3.5 text-sm text-brand-700 hidden lg:table-cell">{post.author}</td>
      <td className="px-5 py-3.5 hidden lg:table-cell">
        {post.published ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700">
            <Eye className="w-3.5 h-3.5" />
            Published
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
            <EyeOff className="w-3.5 h-3.5" />
            Draft
          </span>
        )}
      </td>
      <td className="px-5 py-3.5 text-right">
        <div className="inline-flex items-center gap-1">
          <Link
            href={`/admin/posts/${post.id}`}
            className="w-8 h-8 rounded-md hover:bg-brand-100 flex items-center justify-center text-brand-600 hover:text-brand-900"
            aria-label="Edit"
          >
            <Edit className="w-4 h-4" />
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="w-8 h-8 rounded-md hover:bg-red-50 flex items-center justify-center text-brand-600 hover:text-red-600 disabled:opacity-50"
            aria-label="Delete"
          >
            {deleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-4 h-4" />}
          </button>
        </div>
      </td>
    </tr>
  );
}
