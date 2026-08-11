'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Save, Loader2, PenLine, Eye, Columns2 } from 'lucide-react';
import { ImageUploader } from '@/components/ImageUploader';
import { MarkdownPreview } from '@/components/admin/MarkdownPreview';
import { useToast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

interface PostFormProps {
  initial?: any;
  mode: 'create' | 'edit';
}

const CATEGORIES = [
  { value: 'news', label: 'News' },
  { value: 'awards', label: 'Awards' },
  { value: 'insights', label: 'Insights' },
  { value: 'projects', label: 'Projects' },
  { value: 'careers', label: 'Careers' },
];

const VIEWS = [
  { value: 'write', label: 'Write', icon: PenLine },
  { value: 'preview', label: 'Preview', icon: Eye },
  { value: 'split', label: 'Split', icon: Columns2 },
] as const;

type ViewMode = (typeof VIEWS)[number]['value'];

export function PostForm({ initial, mode }: PostFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [view, setView] = useState<ViewMode>('write');

  const [form, setForm] = useState({
    title: initial?.title || '',
    excerpt: initial?.excerpt || '',
    body: initial?.body || '',
    category: initial?.category || 'news',
    cover_image: initial?.cover_image || '',
    author: initial?.author || 'Oxford Constructions',
    read_minutes: initial?.read_minutes || 5,
    published: initial?.published ? true : false,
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
      setForm((f) => ({ ...f, [name]: name === 'read_minutes' ? Number(value) || 5 : value }));
    }
  };

  const wordCount = form.body.trim() ? form.body.trim().split(/\s+/).length : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    if (!form.cover_image.trim()) {
      setError('Please add a cover image.');
      setSaving(false);
      return;
    }
    try {
      const url = mode === 'create' ? '/api/posts' : `/api/posts/${initial.id}`;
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
      toast(form.published ? 'Post published' : 'Draft saved');
      router.push('/admin/posts');
      router.refresh();
    } catch (err) {
      setError('Network error');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white rounded-lg border border-brand-100 p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-brand-900">Article</h2>
        <div>
          <label className="label-field">Title *</label>
          <input
            type="text"
            name="title"
            required
            value={form.title}
            onChange={handleChange}
            className="input-field"
            placeholder="A clear, compelling headline"
          />
        </div>
        <div>
          <label className="label-field">Excerpt *</label>
          <textarea
            name="excerpt"
            required
            rows={2}
            value={form.excerpt}
            onChange={handleChange}
            className="input-field"
            placeholder="A 1-2 sentence summary shown on listings and meta tags."
          />
        </div>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label className="label-field !mb-0">Body *</label>
            <div className="flex items-center gap-3">
              <span className="text-xs text-brand-500">{wordCount} words</span>
              <div className="flex items-center gap-1 p-1 bg-brand-100/70 rounded-md">
                {VIEWS.map((v) => (
                  <button
                    key={v.value}
                    type="button"
                    onClick={() => setView(v.value)}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded transition',
                      view === v.value
                        ? 'bg-white text-brand-900 shadow-sm'
                        : 'text-brand-500 hover:text-brand-800'
                    )}
                  >
                    <v.icon className="w-3 h-3" />
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div
            className={cn(
              'grid gap-4',
              view === 'split' && 'md:grid-cols-2'
            )}
          >
            {(view === 'write' || view === 'split') && (
              <textarea
                name="body"
                required
                rows={14}
                value={form.body}
                onChange={handleChange}
                className="input-field font-mono text-sm"
                placeholder="Write your article here. Use blank lines to separate paragraphs. Wrap a whole paragraph in **double asterisks** to make it bold."
              />
            )}
            {(view === 'preview' || view === 'split') && (
              <div className="rounded-md border border-brand-100 bg-brand-50/40 p-5 min-h-[240px]">
                <MarkdownPreview content={form.body} />
              </div>
            )}
          </div>
          <p className="text-xs text-brand-500 mt-1.5">
            Tip: separate paragraphs with blank lines. Wrap a whole paragraph in{' '}
            <span className="font-mono">**double asterisks**</span> to bold it.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-brand-100 p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-brand-900">Metadata</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="label-field">Category *</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="input-field"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-field">Read time (minutes)</label>
            <input
              type="number"
              name="read_minutes"
              value={form.read_minutes}
              onChange={handleChange}
              min={1}
              max={60}
              className="input-field"
            />
          </div>
          <div className="md:col-span-2">
            <label className="label-field">Author</label>
            <input
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div className="md:col-span-2">
            <ImageUploader
              label="Cover Image"
              required
              value={form.cover_image}
              onChange={(url) => setForm((f) => ({ ...f, cover_image: url }))}
              helper="JPG, PNG, WEBP or GIF up to 5MB."
            />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-2">
          <input
            id="published"
            type="checkbox"
            name="published"
            checked={form.published}
            onChange={handleChange}
            className="w-4 h-4 rounded border-brand-300 text-accent-500 focus:ring-accent-500"
          />
          <label htmlFor="published" className="text-sm font-medium text-brand-700">
            Published (uncheck to save as draft)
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
              {mode === 'create' ? 'Publish' : 'Save Changes'}
            </>
          )}
        </button>
        <Link href="/admin/posts" className="btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}
