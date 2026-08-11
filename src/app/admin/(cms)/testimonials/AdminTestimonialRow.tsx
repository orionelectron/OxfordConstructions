'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Edit, Trash2, Star, Quote, Loader2 } from 'lucide-react';
import { useConfirm } from '@/components/ui/confirm';
import { useToast } from '@/components/ui/toast';

export function AdminTestimonialRow({ testimonial }: { testimonial: any }) {
  const router = useRouter();
  const { confirm } = useConfirm();
  const { toast } = useToast();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    const ok = await confirm({
      title: 'Delete testimonial?',
      message: `The testimonial from ${testimonial.client_name} will be permanently deleted.`,
      confirmLabel: 'Delete',
      danger: true,
    });
    if (!ok) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/testimonials/${testimonial.id}`, { method: 'DELETE' });
      if (res.ok) {
        toast('Testimonial deleted');
        router.refresh();
      } else {
        toast('Failed to delete testimonial', 'error');
        setDeleting(false);
      }
    } catch {
      toast('Network error', 'error');
      setDeleting(false);
    }
  };

  return (
    <div className="p-5 flex items-start gap-4 hover:bg-brand-50/30">
      <div className="w-12 h-12 rounded-full bg-accent-500 text-white flex items-center justify-center font-semibold flex-shrink-0">
        {testimonial.client_name.charAt(0)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-brand-900">{testimonial.client_name}</span>
          {testimonial.client_company && (
            <span className="text-xs text-brand-500">· {testimonial.client_company}</span>
          )}
          {testimonial.featured ? (
            <Star className="w-3.5 h-3.5 text-accent-500 fill-accent-500" />
          ) : null}
        </div>
        <div className="flex items-center gap-0.5 mb-2">
          {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-accent-400 text-accent-400" />
          ))}
        </div>
        <p className="text-sm text-brand-700 italic line-clamp-2">
          <Quote className="w-3 h-3 inline mr-0.5" />
          {testimonial.quote}
        </p>
      </div>
      <div className="flex items-center gap-1 flex-shrink-0">
        <Link
          href={`/admin/testimonials/${testimonial.id}`}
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
    </div>
  );
}
