'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Phone, Trash2, ChevronDown, ChevronUp, Building2, Wallet, Loader2 } from 'lucide-react';
import { cn, formatDate, statusColor } from '@/lib/utils';
import { useConfirm } from '@/components/ui/confirm';
import { useToast } from '@/components/ui/toast';

export function AdminInquiryCard({ inquiry }: { inquiry: any }) {
  const router = useRouter();
  const { confirm } = useConfirm();
  const { toast } = useToast();
  const [expanded, setExpanded] = useState(inquiry.status === 'new');
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const updateStatus = async (status: string) => {
    setUpdating(true);
    try {
      const res = await fetch(`/api/inquiries/${inquiry.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        toast(status === 'new' ? 'Inquiry reopened' : `Marked as ${status}`);
        router.refresh();
      } else {
        toast('Failed to update inquiry', 'error');
      }
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    const ok = await confirm({
      title: 'Delete inquiry?',
      message: `The inquiry from ${inquiry.name} will be permanently deleted.`,
      confirmLabel: 'Delete',
      danger: true,
    });
    if (!ok) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/inquiries/${inquiry.id}`, { method: 'DELETE' });
      if (res.ok) {
        toast('Inquiry deleted');
        router.refresh();
      } else {
        toast('Failed to delete inquiry', 'error');
        setDeleting(false);
      }
    } catch {
      toast('Network error', 'error');
      setDeleting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-brand-100 overflow-hidden">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-full bg-accent-500 text-white flex items-center justify-center font-semibold flex-shrink-0">
            {inquiry.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <div className="font-semibold text-brand-900">{inquiry.name}</div>
                <div className="text-xs text-brand-500">
                  {formatDate(inquiry.created_at)} ·{' '}
                  <a href={`mailto:${inquiry.email}`} className="hover:text-accent-600">
                    {inquiry.email}
                  </a>
                </div>
              </div>
              <span
                className={cn(
                  'px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border flex-shrink-0',
                  statusColor(inquiry.status)
                )}
              >
                {inquiry.status}
              </span>
            </div>

            {inquiry.subject && (
              <div className="text-sm font-medium text-brand-800 mb-2">
                {inquiry.subject}
              </div>
            )}

            <p className="text-sm text-brand-700 leading-relaxed">{inquiry.message}</p>

            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-600 hover:text-accent-700"
            >
              {expanded ? 'Hide' : 'Show'} details
              {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="mt-4 pt-4 border-t border-brand-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {inquiry.phone && (
              <div className="flex items-center gap-2 text-brand-700">
                <Phone className="w-3.5 h-3.5 text-accent-600" />
                <a href={`tel:${inquiry.phone}`} className="hover:text-accent-600">
                  {inquiry.phone}
                </a>
              </div>
            )}
            <div className="flex items-center gap-2 text-brand-700">
              <Mail className="w-3.5 h-3.5 text-accent-600" />
              <a href={`mailto:${inquiry.email}`} className="hover:text-accent-600">
                {inquiry.email}
              </a>
            </div>
            {inquiry.project_type && (
              <div className="flex items-center gap-2 text-brand-700">
                <Building2 className="w-3.5 h-3.5 text-accent-600" />
                <span>{inquiry.project_type}</span>
              </div>
            )}
            {inquiry.budget_range && (
              <div className="flex items-center gap-2 text-brand-700">
                <Wallet className="w-3.5 h-3.5 text-accent-600" />
                <span>{inquiry.budget_range}</span>
              </div>
            )}
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-brand-100 flex flex-wrap gap-2 items-center">
          {inquiry.status !== 'contacted' && (
            <button
              onClick={() => updateStatus('contacted')}
              disabled={updating}
              className="px-3 py-1.5 text-xs font-semibold rounded-md bg-amber-50 text-amber-700 hover:bg-amber-100 transition disabled:opacity-50"
            >
              Mark Contacted
            </button>
          )}
          {inquiry.status !== 'closed' && (
            <button
              onClick={() => updateStatus('closed')}
              disabled={updating}
              className="px-3 py-1.5 text-xs font-semibold rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200 transition disabled:opacity-50"
            >
              Mark Closed
            </button>
          )}
          {inquiry.status !== 'new' && (
            <button
              onClick={() => updateStatus('new')}
              disabled={updating}
              className="px-3 py-1.5 text-xs font-semibold rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 transition disabled:opacity-50"
            >
              Reopen
            </button>
          )}
          <div className="flex-1" />
          <a
            href={`mailto:${inquiry.email}?subject=Re: ${encodeURIComponent(
              inquiry.subject || 'Your inquiry'
            )}`}
            className="px-3 py-1.5 text-xs font-semibold rounded-md bg-accent-500 text-white hover:bg-accent-600 transition"
          >
            Reply via Email
          </a>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="w-8 h-8 rounded-md hover:bg-red-50 flex items-center justify-center text-brand-400 hover:text-red-600 transition disabled:opacity-50"
            aria-label="Delete"
          >
            {deleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
