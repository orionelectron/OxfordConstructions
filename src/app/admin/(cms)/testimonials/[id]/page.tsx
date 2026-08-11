import { notFound } from 'next/navigation';
import { TestimonialForm } from '@/components/TestimonialForm';
import { getDb, TestimonialRow } from '@/lib/db';
import { getAllProjects } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const db = getDb();
  const testimonial = db
    .prepare('SELECT * FROM testimonials WHERE id = ?')
    .get(parseInt(id, 10)) as TestimonialRow | undefined;
  if (!testimonial) return notFound();

  const projects = getAllProjects() as any[];

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-brand-900">Edit Testimonial</h1>
        <p className="text-brand-600 mt-1">From {testimonial.client_name}</p>
      </div>
      <TestimonialForm
        mode="edit"
        initial={testimonial}
        projects={projects.map((p) => ({ slug: p.slug, title: p.title }))}
      />
    </div>
  );
}
