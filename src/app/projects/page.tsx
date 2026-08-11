import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';
import { ProjectCard } from '@/components/ProjectCard';
import { getAllProjects } from '@/lib/queries';
import { Search, Filter } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Our Projects | Oxford Constructions',
  description: 'Explore Oxford Constructions\' portfolio of residential, commercial, and infrastructure projects across Nepal.',
};

interface ProjectsPageProps {
  searchParams: Promise<{ status?: string; category?: string; q?: string }>;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams;
  const filters = {
    status: params.status || undefined,
    category: params.category || undefined,
  };
  const allProjects = getAllProjects(filters);
  const q = (params.q || '').toLowerCase().trim();
  const projects = q
    ? allProjects.filter(
        (p: any) =>
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    : allProjects;

  const categories = Array.from(new Set(allProjects.map((p: any) => p.category)));
  const statuses = ['ongoing', 'completed', 'upcoming'];

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-brand-900 to-brand-950 text-white">
          <div className="container-custom">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/20 text-accent-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-accent-500/30">
                Portfolio
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-bold mb-4">
                Our Projects
              </h1>
              <p className="text-brand-300 text-lg">
                {allProjects.length} project{allProjects.length !== 1 ? 's' : ''} across Nepal —
                from residential homes to commercial landmarks and public infrastructure.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="bg-white border-b border-brand-100 sticky top-20 z-30 backdrop-blur-md bg-white/95">
          <div className="container-custom py-4">
            <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
              <form className="flex-1 max-w-md relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
                <input
                  name="q"
                  defaultValue={q}
                  placeholder="Search projects…"
                  className="input-field pl-10"
                />
              </form>
              <div className="flex flex-wrap gap-2 items-center">
                <Filter className="w-4 h-4 text-brand-500 hidden md:block" />
                <FilterChip href="/projects" label="All" active={!params.status && !params.category} />
                {statuses.map((s) => (
                  <FilterChip
                    key={s}
                    href={`/projects?status=${s}${params.category ? `&category=${params.category}` : ''}`}
                    label={s}
                    active={params.status === s}
                  />
                ))}
                <div className="w-px h-6 bg-brand-200 mx-1 hidden md:block" />
                {categories.map((c: any) => (
                  <FilterChip
                    key={c}
                    href={`/projects?category=${encodeURIComponent(c)}${params.status ? `&status=${params.status}` : ''}`}
                    label={c}
                    active={params.category === c}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="section-padding bg-brand-50">
          <div className="container-custom">
            {projects.length === 0 ? (
              <div className="text-center py-20">
                <h3 className="font-display text-2xl font-bold text-brand-900 mb-2">
                  No projects found
                </h3>
                <p className="text-brand-500">Try adjusting your filters or check back soon.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((p: any) => (
                  <ProjectCard key={p.id} {...p} />
                ))}
              </div>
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

function FilterChip({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <a
      href={href}
      className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors ${
        active
          ? 'bg-accent-500 text-white'
          : 'bg-white text-brand-700 border border-brand-200 hover:border-accent-300 hover:text-accent-600'
      }`}
    >
      {label}
    </a>
  );
}
