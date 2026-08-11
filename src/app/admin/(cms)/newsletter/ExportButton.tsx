'use client';

import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';

export function ExportButton() {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/newsletter');
      if (!res.ok) {
        alert('Failed to fetch subscribers');
        return;
      }
      const data = await res.json();
      const csv = ['email,name,status,subscribed_at']
        .concat(
          (data.subscribers || []).map(
            (s: any) => `${s.email},${s.name || ''},${s.status},"${s.created_at}"`
          )
        )
        .join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `newsletter-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleExport} disabled={loading} className="btn-secondary">
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
      Export CSV
    </button>
  );
}
