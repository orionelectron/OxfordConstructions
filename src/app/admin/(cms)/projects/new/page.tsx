import { ProjectForm } from '@/components/ProjectForm';

export default function NewProjectPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-brand-900">New Project</h1>
        <p className="text-brand-600 mt-1">Add a new project to your portfolio.</p>
      </div>
      <ProjectForm mode="create" />
    </div>
  );
}
