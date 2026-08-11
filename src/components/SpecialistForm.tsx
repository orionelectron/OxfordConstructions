'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, X, Plus, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface SpecialistFormProps {
  initial?: any;
  mode: 'create' | 'edit';
}

export function SpecialistForm({ initial, mode }: SpecialistFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: initial?.name || '',
    role: initial?.role || '',
    department: initial?.department || '',
    bio: initial?.bio || '',
    experience_years: initial?.experience_years || 0,
    email: initial?.email || '',
    phone: initial?.phone || '',
    linkedin: initial?.linkedin || '',
    avatar: initial?.avatar || '',
    featured: initial?.featured || false,
    expertise: initial?.expertise || [],
  });
  const [newSkill, setNewSkill] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    const name = target.name;
    const value = target.value;
    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setForm((f) => ({ ...f, [name]: target.checked }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !form.expertise.includes(newSkill.trim())) {
      setForm((f) => ({ ...f, expertise: [...f.expertise, newSkill.trim()] }));
      setNewSkill('');
    }
  };

  const removeSkill = (s: string) => {
    setForm((f) => ({ ...f, expertise: f.expertise.filter((x: string) => x !== s) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const url = mode === 'create' ? '/api/specialists' : `/api/specialists/${initial.id}`;
      const method = mode === 'create' ? 'POST' : 'PUT';
      const payload = { ...form, experience_years: Number(form.experience_years) || 0 };
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Save failed');
        setSaving(false);
        return;
      }
      router.push('/admin/specialists');
      router.refresh();
    } catch (err) {
      setError('Network error');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Link
          href="/admin/specialists"
          className="inline-flex items-center gap-2 text-sm text-brand-600 hover:text-brand-900"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Specialists
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-brand-900">Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="label-field">Full Name *</label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Role / Title *</label>
            <input
              type="text"
              name="role"
              required
              value={form.role}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g. Senior Structural Engineer"
            />
          </div>
          <div>
            <label className="label-field">Department</label>
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              className="input-field"
            >
              <option value="">Select department</option>
              <option>Architecture</option>
              <option>Engineering</option>
              <option>Project Management</option>
              <option>Construction</option>
              <option>Interior Design</option>
              <option>Finance & Admin</option>
              <option>Leadership</option>
            </select>
          </div>
          <div>
            <label className="label-field">Experience (years)</label>
            <input
              type="number"
              name="experience_years"
              value={form.experience_years}
              onChange={handleChange}
              min={0}
              max={70}
              className="input-field"
            />
          </div>
        </div>
        <div>
          <label className="label-field">Bio *</label>
          <textarea
            name="bio"
            required
            rows={5}
            value={form.bio}
            onChange={handleChange}
            className="input-field"
            placeholder="Background, education, special achievements..."
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            id="featured"
            type="checkbox"
            name="featured"
            checked={form.featured}
            onChange={handleChange}
            className="w-4 h-4 rounded border-brand-300 text-accent-500 focus:ring-accent-500"
          />
          <label htmlFor="featured" className="text-sm font-medium text-brand-700">
            Feature on homepage (max 4 recommended)
          </label>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-brand-900">Contact</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="label-field">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Phone</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="input-field"
              placeholder="+977 98XXXXXXXX"
            />
          </div>
          <div className="md:col-span-2">
            <label className="label-field">LinkedIn URL</label>
            <input
              type="url"
              name="linkedin"
              value={form.linkedin}
              onChange={handleChange}
              className="input-field"
              placeholder="https://linkedin.com/in/..."
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-brand-900">Profile & Expertise</h2>
        <div>
          <label className="label-field">Avatar URL</label>
          <input
            type="url"
            name="avatar"
            value={form.avatar}
            onChange={handleChange}
            className="input-field"
            placeholder="https://images.unsplash.com/..."
          />
          {form.avatar && (
            <div className="mt-3 relative w-32 h-32 rounded-full overflow-hidden bg-brand-100">
              <img src={form.avatar} alt="Avatar" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
        <div>
          <label className="label-field">Areas of Expertise</label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              className="input-field"
              placeholder="e.g. Seismic Design"
            />
            <button type="button" onClick={addSkill} className="btn-secondary !px-4">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          {form.expertise.length === 0 ? (
            <p className="text-sm text-brand-500 italic">No expertise tags yet.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {form.expertise.map((s: string) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md bg-accent-50 text-accent-700 border border-accent-100"
                >
                  {s}
                  <button type="button" onClick={() => removeSkill(s)}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-md bg-red-50 border border-red-200 text-red-800 text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-3 sticky bottom-0 bg-white p-4 -mx-6 md:-mx-8 border-t border-brand-100">
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving…
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              {mode === 'create' ? 'Add Specialist' : 'Save Changes'}
            </>
          )}
        </button>
        <Link href="/admin/specialists" className="btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
