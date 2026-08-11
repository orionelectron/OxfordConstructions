import { getDb, InquiryRow } from '@/lib/db';
import { AdminInquiryCard } from './AdminInquiryCard';
import { PageHeader } from '@/components/admin/PageHeader';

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
    <div className="space-y-5">
      <PageHeader
        title="Inquiries"
        subtitle={`${inquiries.length} total · ${newCount} new · ${contactedCount} contacted · ${closedCount} closed`}
        crumbs={[{ label: 'Inquiries' }]}
      />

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
