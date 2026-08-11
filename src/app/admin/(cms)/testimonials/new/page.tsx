import { TestimonialForm } from '@/components/TestimonialForm';
import { getAllProjects } from '@/lib/queries';

export default function NewTestimonialPage() {
  const projects = getAllProjects() as any[];
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-brand-900">New Testimonial</h1>
        <p className="text-brand-600 mt-1">Add a client testimonial.</p>
      </div>
      <TestimonialForm
        mode="create"
        projects={projects.map((p) => ({ slug: p.slug, title: p.title }))}
      />
    </div>
  );
}
