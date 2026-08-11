import { notFound } from 'next/navigation';
import { SpecialistForm } from '@/components/SpecialistForm';
import { getSpecialistById } from '@/lib/queries';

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
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-brand-900">Edit Specialist</h1>
        <p className="text-brand-600 mt-1">{specialist.name}</p>
      </div>
      <SpecialistForm mode="edit" initial={specialist} />
    </div>
  );
}
