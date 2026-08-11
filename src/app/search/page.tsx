import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';
import { search } from '@/lib/queries';
import { Search, ArrowRight, Building2, Users, Newspaper } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Search | Oxford Constructions',
  description: 'Search Oxford Constructions — projects, specialists, news, and more.',
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

const typeIcon = {
  project: Building2,
  specialist: Users,
  post: Newspaper,
};

const typeLabel = {
  project: 'Project',
  specialist: 'Team Member',
  post: 'Article',
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const q = (params.q || '').trim();
  const results = q ? search(q) : [];

  const grouped = {
    project: results.filter((r) => r.type === 'project'),
    specialist: results.filter((r) => r.type === 'specialist'),
    post: results.filter((r) => r.type === 'post'),
  };

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="bg-gradient-to-b from-brand-900 to-brand-950 text-white py-16">
          <div className="container-custom">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/20 text-accent-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-accent-500/30">
                <Search className="w-3.5 h-3.5" />
                Search
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
                {q ? `Results for "${q}"` : 'Search Oxford Constructions'}
              </h1>
              <form action="/search" method="get" className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-400" />
                <input
                  name="q"
                  defaultValue={q}
                  autoFocus
                  placeholder="Search projects, specialists, articles..."
                  className="w-full pl-12 pr-32 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-md text-white placeholder:text-brand-300 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent text-base"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold rounded-md transition"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom max-w-4xl">
            {!q ? (
              <div className="text-center py-10">
                <p className="text-brand-500">Type a search term above to get started.</p>
              </div>
            ) : results.length === 0 ? (
              <div className="text-center py-20">
                <Search className="w-12 h-12 text-brand-300 mx-auto mb-4" />
                <h2 className="font-display text-2xl font-bold text-brand-900 mb-2">No results</h2>
                <p className="text-brand-500 mb-6">
                  We couldn't find anything matching "{q}". Try a different search term.
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['Kathmandu', 'Hillside villa', 'Sita Pradhan', 'Seismic', 'Heritage'].map(
                    (s) => (
                      <Link
                        key={s}
                        href={`/search?q=${encodeURIComponent(s)}`}
                        className="px-3 py-1.5 text-sm rounded-full bg-brand-100 text-brand-700 hover:bg-accent-100 hover:text-accent-700 transition"
                      >
                        {s}
                      </Link>
                    )
                  )}
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6 text-sm text-brand-500">
                  {results.length} result{results.length !== 1 ? 's' : ''} across projects,
                  team, and news
                </div>

                {(['project', 'specialist', 'post'] as const).map((type) => {
                  const items = grouped[type];
                  if (items.length === 0) return null;
                  return (
                    <div key={type} className="mb-10">
                      <h2 className="font-display text-xl font-bold text-brand-900 mb-4 flex items-center gap-2">
                        {(() => {
                          const Icon = typeIcon[type];
                          return <Icon className="w-5 h-5 text-accent-600" />;
                        })()}
                        {typeLabel[type]}s ({items.length})
                      </h2>
                      <div className="space-y-3">
                        {items.map((r, i) => (
                          <Link
                            key={i}
                            href={r.href}
                            className="group flex items-center gap-4 p-4 rounded-lg border border-brand-100 hover:border-accent-300 hover:shadow-md transition bg-white"
                          >
                            <div className="relative w-16 h-16 rounded-md overflow-hidden bg-brand-100 flex-shrink-0">
                              {r.image && (
                                <Image
                                  src={r.image}
                                  alt={r.title}
                                  fill
                                  className="object-cover"
                                />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-display text-lg font-bold text-brand-900 group-hover:text-accent-600 transition-colors line-clamp-1">
                                {r.title}
                              </h3>
                              <p className="text-sm text-brand-600 line-clamp-1 mb-1">
                                {r.excerpt}
                              </p>
                              <span className="text-xs text-brand-500">{r.meta}</span>
                            </div>
                            <ArrowRight className="w-4 h-4 text-brand-400 group-hover:text-accent-500 group-hover:translate-x-1 transition flex-shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <CookieConsent />
      <BackToTop />
    </>
  );
}
