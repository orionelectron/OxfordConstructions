'use client';

import { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface NewsletterSignupProps {
  variant?: 'inline' | 'card';
}

export function NewsletterSignup({ variant = 'card' }: NewsletterSignupProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setMessage('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setMessage(data.error || 'Failed to subscribe');
        return;
      }
      setStatus('success');
      setMessage(data.message || 'Subscribed!');
      setEmail('');
      setName('');
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
      setMessage('Network error');
    }
  };

  if (variant === 'inline') {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2 max-w-md">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="flex-1 px-4 py-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-md text-white placeholder:text-brand-300 focus:outline-none focus:ring-2 focus:ring-accent-500 text-sm"
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="px-4 py-2.5 bg-accent-500 hover:bg-accent-600 disabled:opacity-50 text-white text-sm font-semibold rounded-md transition flex items-center gap-1.5"
        >
          {status === 'submitting' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Subscribe'}
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex items-start gap-3 mb-2">
        <div className="w-10 h-10 rounded-md bg-accent-500 flex items-center justify-center flex-shrink-0">
          <Mail className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-brand-900">Stay in the loop</h3>
          <p className="text-sm text-brand-600">
            Project updates, industry insights, and career opportunities — once a month.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="px-4 py-2.5 border border-brand-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="px-4 py-2.5 border border-brand-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
        />
      </div>
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full px-4 py-2.5 bg-accent-500 hover:bg-accent-600 disabled:opacity-50 text-white text-sm font-semibold rounded-md transition flex items-center justify-center gap-1.5"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Subscribing…
          </>
        ) : (
          <>Subscribe to Newsletter</>
        )}
      </button>
      {status === 'success' && (
        <div className="flex items-center gap-2 p-3 rounded-md bg-green-50 border border-green-200 text-green-800 text-sm">
          <CheckCircle2 className="w-4 h-4" />
          {message}
        </div>
      )}
      {status === 'error' && (
        <div className="flex items-center gap-2 p-3 rounded-md bg-red-50 border border-red-200 text-red-800 text-sm">
          <AlertCircle className="w-4 h-4" />
          {message}
        </div>
      )}
      <p className="text-xs text-brand-500">
        We respect your privacy. Unsubscribe anytime. No spam, ever.
      </p>
    </form>
  );
}
