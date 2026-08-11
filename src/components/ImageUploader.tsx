'use client';

import { useRef, useState } from 'react';
import { UploadCloud, Loader2, X, Link2 } from 'lucide-react';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_SIZE = 5 * 1024 * 1024;

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  required?: boolean;
  previewClassName?: string;
  helper?: string;
}

export function ImageUploader({
  label,
  value,
  onChange,
  required,
  previewClassName = 'aspect-video w-full max-w-md rounded-md overflow-hidden bg-brand-100',
  helper,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState('');
  const [showUrl, setShowUrl] = useState(false);
  const [urlDraft, setUrlDraft] = useState('');

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Please choose a JPG, PNG, WEBP or GIF image.');
      return;
    }
    if (file.size > MAX_SIZE) {
      setError('Image must be 5MB or smaller.');
      return;
    }

    setError('');
    setUploading(true);
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      URL.revokeObjectURL(objectUrl);
      setPreview('');
    }
  };

  const src = preview || value;

  return (
    <div>
      <label className="label-field">
        {label}
        {required && ' *'}
      </label>
      <div className="flex flex-wrap items-start gap-4">
        {src ? (
          <div className={`relative ${previewClassName}`}>
            <img src={src} alt={label} className="w-full h-full object-cover" />
            {uploading && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <Loader2 className="w-6 h-6 text-white animate-spin" />
              </div>
            )}
            {value && !uploading && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition"
                aria-label="Remove image"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ) : (
          <div
            className={`${previewClassName} flex items-center justify-center bg-brand-50 border border-dashed border-brand-200`}
          >
            <div className="text-center px-4">
              <UploadCloud className="w-6 h-6 mx-auto mb-1 text-brand-400" />
              <p className="text-xs text-brand-400">No image yet</p>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_TYPES.join(',')}
            className="hidden"
            onChange={handleFile}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="btn-secondary"
          >
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Uploading…
              </>
            ) : (
              <>
                <UploadCloud className="w-4 h-4" />
                Upload Image
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowUrl((s) => {
                if (!s) setUrlDraft(value.startsWith('/uploads/') ? '' : value);
                return !s;
              });
            }}
            className="flex items-center gap-1.5 text-sm text-brand-500 hover:text-brand-900 transition"
          >
            <Link2 className="w-3.5 h-3.5" />
            {showUrl ? 'Hide URL field' : 'Or paste a URL instead'}
          </button>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {helper && <p className="text-xs text-brand-500">{helper}</p>}
          {showUrl && (
            <div className="flex gap-2">
              <input
                type="url"
                value={urlDraft}
                onChange={(e) => setUrlDraft(e.target.value)}
                placeholder="https://..."
                className="input-field !py-2"
              />
              <button
                type="button"
                onClick={() => onChange(urlDraft.trim())}
                className="btn-primary !px-3 !py-2"
              >
                Use
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
