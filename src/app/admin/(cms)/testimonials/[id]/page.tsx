import { notFound } from 'next/navigation';
import { TestimonialForm } from '@/components/TestimonialForm';
import { getDb, TestimonialRow } from '@/lib/db';
import { getAllProjects } from '@/lib/queries';
import { PageHeader } from '@/components/admin/PageHeader';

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
      <PageHeader
        title="Edit Testimonial"
        subtitle={`From ${testimonial.client_name}`}
        crumbs={[{ label: 'Testimonials', href: '/admin/testimonials' }, { label: 'Edit' }]}
      />
      <TestimonialForm
        mode="edit"
        initial={testimonial}
        projects={projects.map((p) => ({ slug: p.slug, title: p.title }))}
      />
    </div>
  );
}
