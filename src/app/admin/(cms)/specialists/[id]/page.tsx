import { notFound } from 'next/navigation';
import { SpecialistForm } from '@/components/SpecialistForm';
import { getSpecialistById } from '@/lib/queries';
import { PageHeader } from '@/components/admin/PageHeader';

export const dynamic = 'force-dynamic';

export default async function EditSpecialistPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const specialist: any = getSpecialistById(parseInt(id, 10));
  if (!specialist) return notFound();

  return (
    <div>
      <PageHeader
        title="Edit Specialist"
        subtitle={specialist.name}
        crumbs={[{ label: 'Specialists', href: '/admin/specialists' }, { label: 'Edit' }]}
      />
      <SpecialistForm mode="edit" initial={specialist} />
    </div>
  );
}
