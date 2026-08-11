import { notFound } from 'next/navigation';
import { ProjectForm } from '@/components/ProjectForm';
import { getProjectById } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project: any = getProjectById(parseInt(id, 10));
  if (!project) return notFound();

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-brand-900">Edit Project</h1>
        <p className="text-brand-600 mt-1">{project.title}</p>
      </div>
      <ProjectForm mode="edit" initial={project} />
    </div>
  );
}
