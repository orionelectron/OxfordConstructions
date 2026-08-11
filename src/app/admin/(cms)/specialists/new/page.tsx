import { SpecialistForm } from '@/components/SpecialistForm';

export default function NewSpecialistPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-brand-900">Add Specialist</h1>
        <p className="text-brand-600 mt-1">Add a new team member.</p>
      </div>
      <SpecialistForm mode="create" />
    </div>
  );
}
