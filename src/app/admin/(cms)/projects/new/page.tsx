import { ProjectForm } from '@/components/ProjectForm';
import { PageHeader } from '@/components/admin/PageHeader';

export default function NewProjectPage() {
  return (
    <div>
      <PageHeader
        title="New Project"
        subtitle="Add a new project to your portfolio."
        crumbs={[{ label: 'Projects', href: '/admin/projects' }, { label: 'New' }]}
      />
      <ProjectForm mode="create" />
    </div>
  );
}
