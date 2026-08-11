import Link from 'next/link';
import { Plus } from 'lucide-react';
import { getAllProjects } from '@/lib/queries';
import { PageHeader } from '@/components/admin/PageHeader';
import { ProjectsTable } from '@/components/admin/ProjectsTable';

export const dynamic = 'force-dynamic';

export default function AdminProjectsPage() {
  const projects = getAllProjects() as any[];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Projects"
        subtitle={`${projects.length} total`}
        crumbs={[{ label: 'Projects' }]}
        actions={
          <Link href="/admin/projects/new" className="btn-primary">
            <Plus className="w-4 h-4" />
            New Project
          </Link>
        }
      />
      <ProjectsTable projects={projects} />
    </div>
  );
}
