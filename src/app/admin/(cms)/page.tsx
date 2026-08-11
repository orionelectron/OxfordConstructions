import Link from 'next/link';
import {
  Building2,
  Users,
  Inbox,
  Plus,
  ArrowUpRight,
  Newspaper,
  Quote,
  Mail,
  FileEdit,
  ImageOff,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { getDb, InquiryRow, PostRow } from '@/lib/db';
import { PageHeader } from '@/components/admin/PageHeader';
import { formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

function StatCard({
  icon: Icon,
  label,
  value,
  href,
  color,
}: {
  icon: any;
  label: string;
  value: number | string;
  href: string;
  color: string;
}) {
  return (
    <Link
      href={href}
      className="group relative bg-white p-6 rounded-lg border border-brand-100 hover:shadow-lg hover:border-accent-300 transition-all"
    >
      <div className={`w-12 h-12 rounded-md ${color} flex items-center justify-center mb-4`}>
        <Icon className="w-6 h-6" />
      </div>
      <div className="text-3xl font-display font-bold text-brand-900 mb-1">{value}</div>
      <div className="text-sm text-brand-600 mb-3">{label}</div>
      <div className="flex items-center gap-1 text-xs text-accent-600 font-semibold">
        Manage
        <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </div>
    </Link>
  );
}

export default function AdminDashboard() {
  const db = getDb();
  const projects = (db.prepare('SELECT COUNT(*) as c FROM projects').get() as { c: number }).c;
  const ongoing = (db
    .prepare("SELECT COUNT(*) as c FROM projects WHERE status = 'ongoing'")
    .get() as { c: number }).c;
  const specialists = (db.prepare('SELECT COUNT(*) as c FROM specialists').get() as { c: number })
    .c;
  const inquiries = (db.prepare('SELECT COUNT(*) as c FROM inquiries').get() as { c: number }).c;
  const newInquiries = (db
    .prepare("SELECT COUNT(*) as c FROM inquiries WHERE status = 'new'")
    .get() as { c: number }).c;
  const posts = (db.prepare('SELECT COUNT(*) as c FROM posts').get() as { c: number }).c;
  const draftPosts = (db
    .prepare('SELECT COUNT(*) as c FROM posts WHERE published = 0')
    .get() as { c: number }).c;
  const testimonials = (db.prepare('SELECT COUNT(*) as c FROM testimonials').get() as { c: number })
    .c;
  const subscribers = (db
    .prepare('SELECT COUNT(*) as c FROM newsletter_subscribers')
    .get() as { c: number }).c;

  const projectsNoCover = (db
    .prepare('SELECT COUNT(*) as c FROM projects WHERE cover_image IS NULL OR cover_image = ""')
    .get() as { c: number }).c;
  const specialistsNoAvatar = (db
    .prepare('SELECT COUNT(*) as c FROM specialists WHERE avatar IS NULL OR avatar = ""')
    .get() as { c: number }).c;

  const recentInquiries = db
    .prepare('SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 5')
    .all() as InquiryRow[];
  const recentPosts = db
    .prepare('SELECT * FROM posts ORDER BY published_at DESC LIMIT 5')
    .all() as PostRow[];

  const attentionItems = [];
  if (newInquiries > 0)
    attentionItems.push({
      href: '/admin/inquiries',
      icon: Inbox,
      color: 'bg-blue-50 text-blue-600',
      text: `${newInquiries} new ${newInquiries === 1 ? 'inquiry' : 'inquiries'} need${newInquiries === 1 ? 's' : ''} a response`,
    });
  if (draftPosts > 0)
    attentionItems.push({
      href: '/admin/posts',
      icon: FileEdit,
      color: 'bg-amber-50 text-amber-600',
      text: `${draftPosts} draft ${draftPosts === 1 ? 'post' : 'posts'} not yet published`,
    });
  if (projectsNoCover > 0)
    attentionItems.push({
      href: '/admin/projects',
      icon: ImageOff,
      color: 'bg-red-50 text-red-600',
      text: `${projectsNoCover} project${projectsNoCover === 1 ? '' : 's'} missing a cover image`,
    });
  if (specialistsNoAvatar > 0)
    attentionItems.push({
      href: '/admin/specialists',
      icon: ImageOff,
      color: 'bg-red-50 text-red-600',
      text: `${specialistsNoAvatar} team member${specialistsNoAvatar === 1 ? '' : 's'} missing an avatar`,
    });

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back. Here's what's happening."
      />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
        <StatCard
          icon={Building2}
          label="Projects"
          value={projects}
          href="/admin/projects"
          color="bg-accent-50 text-accent-600"
        />
        <StatCard
          icon={Building2}
          label="Ongoing"
          value={ongoing}
          href="/admin/projects"
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          icon={Users}
          label="Team"
          value={specialists}
          href="/admin/specialists"
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          icon={Inbox}
          label="Inquiries"
          value={inquiries}
          href="/admin/inquiries"
          color="bg-purple-50 text-purple-600"
        />
        <StatCard
          icon={Newspaper}
          label="Posts"
          value={posts}
          href="/admin/posts"
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          icon={Quote}
          label="Testimonials"
          value={testimonials}
          href="/admin/testimonials"
          color="bg-pink-50 text-pink-600"
        />
        <StatCard
          icon={Mail}
          label="Subscribers"
          value={subscribers}
          href="/admin/newsletter"
          color="bg-rose-50 text-rose-600"
        />
      </div>

      {/* Recent + attention */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg border border-brand-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-xl font-bold text-brand-900">Recent Inquiries</h2>
            <Link
              href="/admin/inquiries"
              className="text-sm font-semibold text-accent-600 hover:text-accent-700"
            >
              View all
            </Link>
          </div>
          {recentInquiries.length === 0 ? (
            <div className="text-center py-10 text-brand-500">
              <Inbox className="w-10 h-10 mx-auto mb-3 text-brand-300" />
              <p>No inquiries yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="flex items-start gap-4 p-4 rounded-md bg-brand-50 hover:bg-brand-100/70 transition"
                >
                  <div className="w-10 h-10 rounded-full bg-accent-500 text-white flex items-center justify-center font-semibold flex-shrink-0">
                    {inq.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="font-semibold text-brand-900 truncate">{inq.name}</div>
                      <span
                        className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                          inq.status === 'new'
                            ? 'bg-blue-100 text-blue-700'
                            : inq.status === 'contacted'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {inq.status}
                      </span>
                    </div>
                    <div className="text-xs text-brand-500 mb-1 truncate">{inq.email}</div>
                    <div className="text-sm text-brand-700 line-clamp-2">{inq.message}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-brand-100 p-6">
            <h2 className="font-display text-xl font-bold text-brand-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link
                href="/admin/projects/new"
                className="flex items-center gap-3 p-3 rounded-md bg-accent-50 hover:bg-accent-100 text-accent-700 font-semibold text-sm transition"
              >
                <Plus className="w-4 h-4" />
                Add New Project
              </Link>
              <Link
                href="/admin/specialists/new"
                className="flex items-center gap-3 p-3 rounded-md bg-brand-50 hover:bg-brand-100 text-brand-700 font-semibold text-sm transition"
              >
                <Plus className="w-4 h-4" />
                Add Team Member
              </Link>
              <Link
                href="/admin/posts/new"
                className="flex items-center gap-3 p-3 rounded-md bg-brand-50 hover:bg-brand-100 text-brand-700 font-semibold text-sm transition"
              >
                <Plus className="w-4 h-4" />
                Write Article
              </Link>
              <Link
                href="/admin/testimonials/new"
                className="flex items-center gap-3 p-3 rounded-md bg-brand-50 hover:bg-brand-100 text-brand-700 font-semibold text-sm transition"
              >
                <Plus className="w-4 h-4" />
                Add Testimonial
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-brand-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-bold text-brand-900">Needs Attention</h2>
              {attentionItems.length === 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  All caught up
                </span>
              )}
            </div>
            {attentionItems.length === 0 ? (
              <p className="text-sm text-brand-500">
                Everything looks good. No content needs your attention right now.
              </p>
            ) : (
              <div className="space-y-2">
                {attentionItems.map((item, i) => (
                  <Link
                    key={i}
                    href={item.href}
                    className="flex items-center gap-3 p-3 rounded-md bg-brand-50 hover:bg-brand-100/70 transition group"
                  >
                    <div className={`w-8 h-8 rounded-md ${item.color} flex items-center justify-center flex-shrink-0`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm text-brand-700 font-medium group-hover:text-brand-900">
                      {item.text}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-brand-900 to-brand-800 text-white rounded-lg p-6">
            <AlertTriangle className="w-6 h-6 text-accent-400 mb-3" />
            <div className="text-xs uppercase tracking-wider text-accent-300 font-semibold mb-1">
              Tip
            </div>
            <p className="text-sm text-brand-100 leading-relaxed">
              Mark inquiries as "contacted" once you've responded. This helps you track follow-ups
              and keep your inbox organized.
            </p>
          </div>
        </div>
      </div>

      {/* Recent posts */}
      <div className="bg-white rounded-lg border border-brand-100 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl font-bold text-brand-900">Recent Posts</h2>
          <Link
            href="/admin/posts"
            className="text-sm font-semibold text-accent-600 hover:text-accent-700"
          >
            View all
          </Link>
        </div>
        {recentPosts.length === 0 ? (
          <div className="text-center py-10 text-brand-500">
            <Newspaper className="w-10 h-10 mx-auto mb-3 text-brand-300" />
            <p>No posts yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {recentPosts.map((p) => (
              <Link
                key={p.id}
                href={`/admin/posts/${p.id}`}
                className="flex items-start gap-3 p-4 rounded-md bg-brand-50 hover:bg-brand-100/70 transition"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-brand-900 truncate">{p.title}</span>
                    {!p.published && (
                      <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-700 flex-shrink-0">
                        Draft
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-brand-500">
                    {formatDate(p.published_at)} · {p.category} · {p.author}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
