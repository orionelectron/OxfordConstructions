import { getDb, NewsletterSubscriberRow } from '@/lib/db';
import { AdminSubscriberRow } from './AdminSubscriberRow';
import { ExportButton } from './ExportButton';
import { Mail } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AdminNewsletterPage() {
  const db = getDb();
  const subs = db
    .prepare('SELECT * FROM newsletter_subscribers ORDER BY created_at DESC')
    .all() as NewsletterSubscriberRow[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-brand-900">Newsletter Subscribers</h1>
          <p className="text-brand-600 mt-1">
            {subs.length} total · {subs.filter((s) => s.status === 'active').length} active
          </p>
        </div>
        {subs.length > 0 && <ExportButton />}
      </div>

      <div className="bg-white rounded-lg border border-brand-100 overflow-hidden">
        {subs.length === 0 ? (
          <div className="text-center py-20">
            <Mail className="w-10 h-10 text-brand-300 mx-auto mb-3" />
            <p className="text-brand-500">No subscribers yet.</p>
            <p className="text-xs text-brand-400 mt-2">
              Subscribers will appear here when people sign up via the newsletter form.
            </p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-brand-50 border-b border-brand-100">
              <tr>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5">
                  Email
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden md:table-cell">
                  Name
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden lg:table-cell">
                  Subscribed
                </th>
                <th className="text-left text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5 hidden lg:table-cell">
                  Status
                </th>
                <th className="text-right text-xs uppercase tracking-wider font-semibold text-brand-600 px-5 py-3.5">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {subs.map((s) => (
                <AdminSubscriberRow key={s.id} sub={s} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
