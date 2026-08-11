import Link from 'next/link';
import { Plus } from 'lucide-react';
import { getAllSpecialists } from '@/lib/queries';
import { PageHeader } from '@/components/admin/PageHeader';
import { SpecialistsTable } from '@/components/admin/SpecialistsTable';

export const dynamic = 'force-dynamic';

export default function AdminSpecialistsPage() {
  const specialists = getAllSpecialists() as any[];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Team Specialists"
        subtitle={`${specialists.length} total`}
        crumbs={[{ label: 'Specialists' }]}
        actions={
          <Link href="/admin/specialists/new" className="btn-primary">
            <Plus className="w-4 h-4" />
            Add Specialist
          </Link>
        }
      />
      <SpecialistsTable specialists={specialists} />
    </div>
  );
}
