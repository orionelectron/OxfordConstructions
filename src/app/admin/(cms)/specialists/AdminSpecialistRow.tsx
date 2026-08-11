'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Edit, Trash2, Star, Loader2 } from 'lucide-react';
import { useConfirm } from '@/components/ui/confirm';
import { useToast } from '@/components/ui/toast';

export function AdminSpecialistRow({ specialist }: { specialist: any }) {
  const router = useRouter();
  const { confirm } = useConfirm();
  const { toast } = useToast();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    const ok = await confirm({
      title: 'Remove team member?',
      message: `"${specialist.name}" will be removed from the team. This cannot be undone.`,
      confirmLabel: 'Remove',
      danger: true,
    });
    if (!ok) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/specialists/${specialist.id}`, { method: 'DELETE' });
      if (res.ok) {
        toast('Specialist removed');
        router.refresh();
      } else {
        toast('Failed to remove specialist', 'error');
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
          <div className="relative w-12 h-12 rounded-full overflow-hidden bg-brand-200 flex-shrink-0">
            {specialist.avatar ? (
              <Image
                src={specialist.avatar}
                alt={specialist.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-display font-bold text-white bg-gradient-to-br from-brand-400 to-brand-600">
                {specialist.name.charAt(0)}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-brand-900">{specialist.name}</div>
            <div className="text-xs text-brand-500 truncate">{specialist.email || '—'}</div>
          </div>
        </div>
      </td>
      <td className="px-5 py-3.5 text-sm text-brand-700 hidden md:table-cell">
        {specialist.role}
      </td>
      <td className="px-5 py-3.5 text-sm text-brand-600 hidden lg:table-cell">
        {specialist.department || '—'}
      </td>
      <td className="px-5 py-3.5 text-sm text-brand-700 hidden lg:table-cell">
        {specialist.experience_years}+ yrs
      </td>
      <td className="px-5 py-3.5 hidden lg:table-cell">
        {specialist.featured ? (
          <Star className="w-4 h-4 text-accent-500 fill-accent-500" />
        ) : (
          <span className="text-brand-300">—</span>
        )}
      </td>
      <td className="px-5 py-3.5 text-right">
        <div className="inline-flex items-center gap-1">
          <Link
            href={`/admin/specialists/${specialist.id}`}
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
