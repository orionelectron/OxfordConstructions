import { SpecialistForm } from '@/components/SpecialistForm';
import { PageHeader } from '@/components/admin/PageHeader';

export default function NewSpecialistPage() {
  return (
    <div>
      <PageHeader
        title="Add Specialist"
        subtitle="Add a new team member."
        crumbs={[{ label: 'Specialists', href: '/admin/specialists' }, { label: 'New' }]}
      />
      <SpecialistForm mode="create" />
    </div>
  );
}
