'use client';

import { useEffect, useState } from 'react';
import { Cookie, X } from 'lucide-react';
import Link from 'next/link';

const STORAGE_KEY = 'oxford-cookie-consent';

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Wait a tick so it doesn't pop in immediately
    const t = setTimeout(() => {
      const consent = localStorage.getItem(STORAGE_KEY);
      if (!consent) setShow(true);
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    setShow(false);
  };

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, 'declined');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-50 animate-slide-up">
      <div className="bg-brand-900 text-white rounded-lg shadow-2xl p-5 border border-white/10">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-9 h-9 rounded-md bg-accent-500/20 flex items-center justify-center flex-shrink-0">
            <Cookie className="w-4 h-4 text-accent-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-display text-sm font-bold mb-1">We use cookies</h3>
            <p className="text-xs text-brand-200 leading-relaxed">
              We use essential cookies to run this site and optional analytics cookies to understand how you use it.{' '}
              <Link href="/privacy" className="text-accent-300 hover:text-accent-200 underline">
                Read our policy
              </Link>
            </p>
          </div>
          <button
            onClick={decline}
            className="text-brand-300 hover:text-white p-1 -mt-1 -mr-1"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-2">
          <button
            onClick={accept}
            className="flex-1 px-3 py-2 bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold rounded-md transition"
          >
            Accept
          </button>
          <button
            onClick={decline}
            className="px-3 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-md transition"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}
