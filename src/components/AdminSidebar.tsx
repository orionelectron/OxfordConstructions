'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  Building2,
  Users,
  Inbox,
  Newspaper,
  Quote,
  Mail,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/projects', label: 'Projects', icon: Building2 },
  { href: '/admin/specialists', label: 'Specialists', icon: Users },
  { href: '/admin/inquiries', label: 'Inquiries', icon: Inbox },
  { href: '/admin/posts', label: 'News & Articles', icon: Newspaper },
  { href: '/admin/testimonials', label: 'Testimonials', icon: Quote },
  { href: '/admin/newsletter', label: 'Newsletter', icon: Mail },
];

export function AdminSidebar({ user }: { user: { name: string; email: string } }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden fixed top-4 right-4 z-50 w-10 h-10 rounded-md bg-brand-900 text-white flex items-center justify-center shadow-lg"
        aria-label="Toggle menu"
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 bg-black/40 z-30"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 w-64 bg-brand-900 text-white flex flex-col z-40 transition-transform lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="p-6 border-b border-white/10">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-accent-700 rounded-md flex items-center justify-center">
              <span className="text-white font-display font-bold text-lg">O</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-sm font-bold text-white">Oxford CMS</span>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-accent-300">
                Admin
              </span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors',
                  active
                    ? 'bg-accent-500 text-white'
                    : 'text-brand-200 hover:bg-white/5 hover:text-white'
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}

          <div className="pt-3 mt-3 border-t border-white/10">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-brand-200 hover:bg-white/5 hover:text-white"
            >
              <ExternalLink className="w-4 h-4" />
              View Website
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="px-3 mb-3">
            <div className="text-xs text-brand-400 uppercase tracking-wider font-semibold">
              Signed in as
            </div>
            <div className="text-sm text-white truncate">{user.name}</div>
            <div className="text-xs text-brand-300 truncate">{user.email}</div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-brand-200 hover:bg-white/5 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
