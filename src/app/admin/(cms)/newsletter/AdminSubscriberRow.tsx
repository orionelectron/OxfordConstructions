'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export function AdminSubscriberRow({ sub }: { sub: any }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Remove ${sub.email} from the list?`)) return;
    setDeleting(true);
    try {
      await fetch(`/api/newsletter?id=${sub.id}`, { method: 'DELETE' });
      router.refresh();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <tr className="hover:bg-brand-50/50">
      <td className="px-5 py-3.5 font-medium text-brand-900">{sub.email}</td>
      <td className="px-5 py-3.5 text-sm text-brand-600 hidden md:table-cell">
        {sub.name || '—'}
      </td>
      <td className="px-5 py-3.5 text-sm text-brand-500 hidden lg:table-cell">
        {formatDate(sub.created_at)}
      </td>
      <td className="px-5 py-3.5 hidden lg:table-cell">
        <span
          className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded ${
            sub.status === 'active'
              ? 'bg-green-100 text-green-700'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          {sub.status}
        </span>
      </td>
      <td className="px-5 py-3.5 text-right">
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="w-8 h-8 rounded-md hover:bg-red-50 flex items-center justify-center text-brand-600 hover:text-red-600 disabled:opacity-50"
          aria-label="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </td>
    </tr>
  );
}
