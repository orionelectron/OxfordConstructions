'use client';

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  project_type: string;
  budget_range: string;
}

export function InquiryForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    project_type: '',
    budget_range: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to send inquiry');
      }
      setStatus('success');
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        project_type: '',
        budget_range: '',
      });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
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
            placeholder="Hari Sharma"
          />
        </div>
        <div>
          <label className="label-field">Email *</label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className="input-field"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
        <div>
          <label className="label-field">Project Type</label>
          <select
            name="project_type"
            value={form.project_type}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Select type</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="infrastructure">Infrastructure</option>
            <option value="renovation">Renovation</option>
            <option value="interior">Interior Design</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="label-field">Subject</label>
          <input
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            className="input-field"
            placeholder="Project inquiry"
          />
        </div>
        <div>
          <label className="label-field">Budget Range</label>
          <select
            name="budget_range"
            value={form.budget_range}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Select range</option>
            <option value="under-50-lakhs">Under NPR 50 Lakhs</option>
            <option value="50l-1cr">NPR 50L – 1 Crore</option>
            <option value="1cr-5cr">NPR 1 – 5 Crore</option>
            <option value="5cr-10cr">NPR 5 – 10 Crore</option>
            <option value="above-10cr">Above NPR 10 Crore</option>
            <option value="discuss">Prefer to discuss</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label-field">Message *</label>
        <textarea
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          className="input-field resize-none"
          placeholder="Tell us about your project, timeline, requirements..."
        />
      </div>

      {status === 'success' && (
        <div className="flex items-start gap-3 p-4 rounded-md bg-green-50 border border-green-200 text-green-800">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Inquiry sent successfully!</p>
            <p className="text-sm">Our team will get back to you within 24 hours.</p>
          </div>
        </div>
      )}
      {status === 'error' && (
        <div className="flex items-start gap-3 p-4 rounded-md bg-red-50 border border-red-200 text-red-800">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Failed to send</p>
            <p className="text-sm">{errorMsg}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary w-full md:w-auto"
      >
        {status === 'submitting' ? 'Sending…' : 'Send Inquiry'}
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
