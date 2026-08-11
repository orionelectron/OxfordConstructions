'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Edit, Trash2, Star, Loader2 } from 'lucide-react';
import { cn, statusColor } from '@/lib/utils';
import { useConfirm } from '@/components/ui/confirm';
import { useToast } from '@/components/ui/toast';

export function AdminProjectRow({ project }: { project: any }) {
  const router = useRouter();
  const { confirm } = useConfirm();
  const { toast } = useToast();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    const ok = await confirm({
      title: 'Delete project?',
      message: `"${project.title}" will be permanently deleted. This cannot be undone.`,
      confirmLabel: 'Delete',
      danger: true,
    });
    if (!ok) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/projects/${project.id}`, { method: 'DELETE' });
      if (res.ok) {
        toast('Project deleted');
        router.refresh();
      } else {
        toast('Failed to delete project', 'error');
        setDeleting(false);
      }
    } catch (err) {
      toast('Network error', 'error');
      setDeleting(false);
    }
  };

  return (
    <tr className="hover:bg-brand-50/50">
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="relative w-14 h-14 rounded-md overflow-hidden bg-brand-100 flex-shrink-0">
            {project.cover_image && (
              <Image src={project.cover_image} alt={project.title} fill className="object-cover" />
            )}
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-brand-900 line-clamp-1">{project.title}</div>
            <div className="text-xs text-brand-500 line-clamp-1">{project.location}</div>
          </div>
        </div>
      </td>
      <td className="px-5 py-3.5 text-sm text-brand-700 hidden md:table-cell">{project.category}</td>
      <td className="px-5 py-3.5 hidden lg:table-cell">
        <span
          className={cn(
            'px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border',
            statusColor(project.status)
          )}
        >
          {project.status}
        </span>
      </td>
      <td className="px-5 py-3.5 hidden lg:table-cell">
        {project.featured ? (
          <Star className="w-4 h-4 text-accent-500 fill-accent-500" />
        ) : (
          <span className="text-brand-300">—</span>
        )}
      </td>
      <td className="px-5 py-3.5 text-right">
        <div className="inline-flex items-center gap-1">
          <Link
            href={`/admin/projects/${project.id}`}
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
