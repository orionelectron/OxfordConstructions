import { notFound } from 'next/navigation';
import { ProjectForm } from '@/components/ProjectForm';
import { getProjectById } from '@/lib/queries';
import { PageHeader } from '@/components/admin/PageHeader';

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
      <PageHeader
        title="Edit Project"
        subtitle={project.title}
        crumbs={[{ label: 'Projects', href: '/admin/projects' }, { label: 'Edit' }]}
      />
      <ProjectForm mode="edit" initial={project} />
    </div>
  );
}
