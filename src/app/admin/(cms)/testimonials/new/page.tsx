import { TestimonialForm } from '@/components/TestimonialForm';
import { getAllProjects } from '@/lib/queries';
import { PageHeader } from '@/components/admin/PageHeader';

export default function NewTestimonialPage() {
  const projects = getAllProjects() as any[];
  return (
    <div>
      <PageHeader
        title="New Testimonial"
        subtitle="Add a client testimonial."
        crumbs={[{ label: 'Testimonials', href: '/admin/testimonials' }, { label: 'New' }]}
      />
      <TestimonialForm
        mode="create"
        projects={projects.map((p) => ({ slug: p.slug, title: p.title }))}
      />
    </div>
  );
}
