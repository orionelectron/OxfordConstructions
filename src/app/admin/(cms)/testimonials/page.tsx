import Link from 'next/link';
import { getDb, TestimonialRow } from '@/lib/db';
import { AdminTestimonialRow } from './AdminTestimonialRow';
import { Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AdminTestimonialsPage() {
  const db = getDb();
  const testimonials = db
    .prepare('SELECT * FROM testimonials ORDER BY display_order ASC, id ASC')
    .all() as TestimonialRow[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-brand-900">Testimonials</h1>
          <p className="text-brand-600 mt-1">
            {testimonials.length} total · {testimonials.filter((t) => t.featured).length} featured
          </p>
        </div>
        <Link href="/admin/testimonials/new" className="btn-primary">
          <Plus className="w-4 h-4" />
          Add Testimonial
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 overflow-hidden">
        {testimonials.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-brand-500 mb-4">No testimonials yet. Add your first one!</p>
            <Link href="/admin/testimonials/new" className="btn-primary">
              <Plus className="w-4 h-4" />
              Add Testimonial
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-brand-100">
            {testimonials.map((t) => (
              <AdminTestimonialRow key={t.id} testimonial={t} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
