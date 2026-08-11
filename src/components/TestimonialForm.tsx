'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, Loader2, Star } from 'lucide-react';
import Link from 'next/link';

interface TestimonialFormProps {
  initial?: any;
  mode: 'create' | 'edit';
  projects: { slug: string; title: string }[];
}

export function TestimonialForm({ initial, mode, projects }: TestimonialFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    client_name: initial?.client_name || '',
    client_role: initial?.client_role || '',
    client_company: initial?.client_company || '',
    client_avatar: initial?.client_avatar || '',
    quote: initial?.quote || '',
    project_slug: initial?.project_slug || '',
    rating: initial?.rating || 5,
    featured: initial?.featured ? true : false,
    display_order: initial?.display_order || 0,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    const name = target.name;
    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setForm((f) => ({ ...f, [name]: target.checked }));
    } else {
      const value = target.value;
      setForm((f) => ({
        ...f,
        [name]: name === 'rating' || name === 'display_order' ? Number(value) || 0 : value,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const url = mode === 'create' ? '/api/testimonials' : `/api/testimonials/${initial.id}`;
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
      router.push('/admin/testimonials');
      router.refresh();
    } catch (err) {
      setError('Network error');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Link
        href="/admin/testimonials"
        className="inline-flex items-center gap-2 text-sm text-brand-600 hover:text-brand-900"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Testimonials
      </Link>

      <div className="bg-white rounded-lg border border-brand-100 p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-brand-900">Client</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="label-field">Client Name *</label>
            <input
              type="text"
              name="client_name"
              required
              value={form.client_name}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Role / Title</label>
            <input
              type="text"
              name="client_role"
              value={form.client_role}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g. CFO, Homeowner"
            />
          </div>
          <div>
            <label className="label-field">Company / Project</label>
            <input
              type="text"
              name="client_company"
              value={form.client_company}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Client Avatar URL</label>
            <input
              type="url"
              name="client_avatar"
              value={form.client_avatar}
              onChange={handleChange}
              className="input-field"
              placeholder="https://..."
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-brand-900">Testimonial</h2>
        <div>
          <label className="label-field">Quote *</label>
          <textarea
            name="quote"
            required
            rows={5}
            value={form.quote}
            onChange={handleChange}
            className="input-field"
            placeholder="The client's words..."
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label className="label-field">Linked Project</label>
            <select
              name="project_slug"
              value={form.project_slug || ''}
              onChange={handleChange}
              className="input-field"
            >
              <option value="">— None —</option>
              {projects.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-field">Rating (1-5)</label>
            <div className="flex items-center gap-1 pt-2.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  onClick={() => setForm((f) => ({ ...f, rating: n }))}
                  className="p-1"
                >
                  <Star
                    className={`w-5 h-5 ${
                      n <= form.rating
                        ? 'fill-accent-400 text-accent-400'
                        : 'text-brand-200'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label-field">Display Order</label>
            <input
              type="number"
              name="display_order"
              value={form.display_order}
              onChange={handleChange}
              className="input-field"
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
            Show on homepage (max 3 recommended)
          </label>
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
              {mode === 'create' ? 'Add Testimonial' : 'Save Changes'}
            </>
          )}
        </button>
        <Link href="/admin/testimonials" className="btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
