'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Phone, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/specialists', label: 'Specialists' },
  { href: '/services', label: 'Services' },
  { href: '/news', label: 'News' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    handler();
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      const input = document.getElementById('navbar-search-input');
      input?.focus();
    }
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) {
      router.push(`/search?q=${encodeURIComponent(q.trim())}`);
      setSearchOpen(false);
      setQ('');
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-brand-100'
          : 'bg-transparent'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 bg-gradient-to-br from-accent-500 to-accent-700 rounded-md flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-white font-display font-bold text-xl">O</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className={cn(
                  'font-display text-lg font-bold transition-colors',
                  scrolled ? 'text-brand-900' : 'text-white'
                )}
              >
                Oxford
              </span>
              <span
                className={cn(
                  'text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors',
                  scrolled ? 'text-accent-600' : 'text-accent-300'
                )}
              >
                Constructions
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-3 py-2 text-sm font-medium rounded-md transition-colors',
                    active
                      ? scrolled
                        ? 'text-accent-600 bg-accent-50'
                        : 'text-accent-300 bg-white/10'
                      : scrolled
                      ? 'text-brand-700 hover:text-accent-600 hover:bg-brand-50'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className={cn(
                'w-9 h-9 rounded-md flex items-center justify-center transition-colors',
                scrolled ? 'text-brand-700 hover:bg-brand-50' : 'text-white hover:bg-white/10'
              )}
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
            <a
              href="tel:+977-1-5551234"
              className={cn(
                'flex items-center gap-2 text-sm font-medium transition-colors',
                scrolled ? 'text-brand-700 hover:text-accent-600' : 'text-white/90 hover:text-white'
              )}
            >
              <Phone className="w-4 h-4" />
              +977-1-5551234
            </a>
            <Link href="/contact" className="btn-primary !py-2.5 !px-5 text-sm">
              Get a Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className={cn(
              'lg:hidden p-2 rounded-md transition-colors',
              scrolled ? 'text-brand-900 hover:bg-brand-50' : 'text-white hover:bg-white/10'
            )}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Search overlay */}
        {searchOpen && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white shadow-lg border-t border-brand-100 animate-fade-in">
            <div className="container-custom py-4">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-400" />
                <input
                  id="navbar-search-input"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search projects, specialists, articles..."
                  className="w-full pl-12 pr-24 py-3 border border-brand-200 rounded-md text-brand-900 focus:outline-none focus:ring-2 focus:ring-accent-500"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold rounded text-sm"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-brand-100 shadow-lg">
          <div className="container-custom py-4">
            <form onSubmit={handleSearch} className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2.5 border border-brand-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
              />
            </form>
          </div>
          <nav className="container-custom pb-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-4 py-3 text-sm font-medium rounded-md',
                    active
                      ? 'text-accent-600 bg-accent-50'
                      : 'text-brand-700 hover:bg-brand-50'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 mt-2 border-t border-brand-100 flex flex-col gap-2">
              <a
                href="tel:+977-1-5551234"
                className="px-4 py-3 text-sm font-medium text-brand-700 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                +977-1-5551234
              </a>
              <Link href="/contact" className="btn-primary text-sm">
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
