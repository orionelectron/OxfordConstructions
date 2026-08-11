import { getDb, InquiryRow } from '@/lib/db';
import { AdminInquiryCard } from './AdminInquiryCard';

export const dynamic = 'force-dynamic';

export default function AdminInquiriesPage() {
  const db = getDb();
  const inquiries = db
    .prepare('SELECT * FROM inquiries ORDER BY created_at DESC')
    .all() as InquiryRow[];

  const newCount = inquiries.filter((i) => i.status === 'new').length;
  const contactedCount = inquiries.filter((i) => i.status === 'contacted').length;
  const closedCount = inquiries.filter((i) => i.status === 'closed').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-brand-900">Inquiries</h1>
        <p className="text-brand-600 mt-1">
          {inquiries.length} total · {newCount} new · {contactedCount} contacted · {closedCount} closed
        </p>
      </div>

      <div className="space-y-4">
        {inquiries.length === 0 ? (
          <div className="bg-white rounded-lg border border-brand-100 p-12 text-center">
            <p className="text-brand-500">No inquiries yet. They'll appear here when submitted.</p>
          </div>
        ) : (
          inquiries.map((inq) => <AdminInquiryCard key={inq.id} inquiry={inq} />)
        )}
      </div>
    </div>
  );
}
