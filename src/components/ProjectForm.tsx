'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, X, Plus, Image as ImageIcon, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface ProjectFormProps {
  initial?: any;
  mode: 'create' | 'edit';
}

export function ProjectForm({ initial, mode }: ProjectFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: initial?.title || '',
    summary: initial?.summary || '',
    description: initial?.description || '',
    location: initial?.location || '',
    client: initial?.client || '',
    category: initial?.category || 'Residential',
    status: initial?.status || 'ongoing',
    start_date: initial?.start_date ? initial.start_date.split('T')[0] : '',
    end_date: initial?.end_date ? initial.end_date.split('T')[0] : '',
    budget: initial?.budget || '',
    cover_image: initial?.cover_image || '',
    featured: initial?.featured || false,
    gallery: initial?.gallery || [],
  });
  const [newImage, setNewImage] = useState('');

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

  const addImage = () => {
    if (newImage.trim()) {
      setForm((f) => ({ ...f, gallery: [...f.gallery, newImage.trim()] }));
      setNewImage('');
    }
  };

  const removeImage = (i: number) => {
    setForm((f) => ({ ...f, gallery: f.gallery.filter((_: any, idx: number) => idx !== i) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const url = mode === 'create' ? '/api/projects' : `/api/projects/${initial.id}`;
      const method = mode === 'create' ? 'POST' : 'PUT';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Save failed');
        setSaving(false);
        return;
      }
      router.push('/admin/projects');
      router.refresh();
    } catch (err) {
      setError('Network error');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-2 text-sm text-brand-600 hover:text-brand-900"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-brand-900">Basic Information</h2>
        <div>
          <label className="label-field">Title *</label>
          <input
            type="text"
            name="title"
            required
            value={form.title}
            onChange={handleChange}
            className="input-field"
          />
        </div>
        <div>
          <label className="label-field">Summary *</label>
          <textarea
            name="summary"
            required
            rows={2}
            value={form.summary}
            onChange={handleChange}
            className="input-field"
            placeholder="A one-liner shown on cards and listings."
          />
        </div>
        <div>
          <label className="label-field">Description *</label>
          <textarea
            name="description"
            required
            rows={6}
            value={form.description}
            onChange={handleChange}
            className="input-field"
            placeholder="Full project description shown on the detail page."
          />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-brand-900">Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="label-field">Location *</label>
            <input
              type="text"
              name="location"
              required
              value={form.location}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g. Lalitpur, Nepal"
            />
          </div>
          <div>
            <label className="label-field">Client</label>
            <input
              type="text"
              name="client"
              value={form.client}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Category *</label>
            <select
              name="category"
              required
              value={form.category}
              onChange={handleChange}
              className="input-field"
            >
              <option>Residential</option>
              <option>Commercial</option>
              <option>Infrastructure</option>
              <option>Industrial</option>
              <option>Hospitality</option>
              <option>Institutional</option>
              <option>Mixed-Use</option>
            </select>
          </div>
          <div>
            <label className="label-field">Status *</label>
            <select
              name="status"
              required
              value={form.status}
              onChange={handleChange}
              className="input-field"
            >
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
              <option value="upcoming">Upcoming</option>
              <option value="on-hold">On Hold</option>
            </select>
          </div>
          <div>
            <label className="label-field">Start Date</label>
            <input
              type="date"
              name="start_date"
              value={form.start_date}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">
              {form.status === 'completed' ? 'Completion Date' : 'Target Date'}
            </label>
            <input
              type="date"
              name="end_date"
              value={form.end_date}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div className="md:col-span-2">
            <label className="label-field">Budget</label>
            <input
              type="text"
              name="budget"
              value={form.budget}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g. NPR 5 Crore"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-2">
          <input
            id="featured"
            type="checkbox"
            name="featured"
            checked={form.featured}
            onChange={handleChange}
            className="w-4 h-4 rounded border-brand-300 text-accent-500 focus:ring-accent-500"
          />
          <label htmlFor="featured" className="text-sm font-medium text-brand-700">
            Feature on homepage (max 3 recommended)
          </label>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-brand-900">Images</h2>
        <div>
          <label className="label-field">Cover Image URL *</label>
          <input
            type="url"
            name="cover_image"
            required
            value={form.cover_image}
            onChange={handleChange}
            className="input-field"
            placeholder="https://images.unsplash.com/..."
          />
          {form.cover_image && (
            <div className="mt-3 relative aspect-video rounded-md overflow-hidden bg-brand-100 max-w-md">
              <img src={form.cover_image} alt="Cover" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-brand-100">
          <label className="label-field">Gallery Images</label>
          <div className="flex gap-2 mb-3">
            <input
              type="url"
              value={newImage}
              onChange={(e) => setNewImage(e.target.value)}
              className="input-field"
              placeholder="Image URL"
            />
            <button type="button" onClick={addImage} className="btn-secondary !px-4">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          {form.gallery.length === 0 ? (
            <p className="text-sm text-brand-500 italic">No gallery images yet.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {form.gallery.map((img: string, i: number) => (
                <div
                  key={i}
                  className="relative group aspect-square rounded-md overflow-hidden bg-brand-100"
                >
                  <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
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
              {mode === 'create' ? 'Create Project' : 'Save Changes'}
            </>
          )}
        </button>
        <Link href="/admin/projects" className="btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
