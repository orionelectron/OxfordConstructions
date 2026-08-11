import Link from 'next/link';
import { ChevronRight, LayoutDashboard } from 'lucide-react';

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
  actions?: React.ReactNode;
}

export function PageHeader({ title, subtitle, crumbs, actions }: PageHeaderProps) {
  return (
    <div className="mb-6">
      {(crumbs || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-brand-500">
            <Link href="/admin" className="inline-flex items-center gap-1 hover:text-accent-600 transition">
              <LayoutDashboard className="w-3.5 h-3.5" />
              Dashboard
            </Link>
            {crumbs?.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3 text-brand-300" />
                {c.href ? (
                  <Link href={c.href} className="hover:text-accent-600 transition">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-brand-700">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div>
        <h1 className="font-display text-3xl font-bold text-brand-900">{title}</h1>
        {subtitle && <p className="text-brand-600 mt-1">{subtitle}</p>}
      </div>
    </div>
  );
}
