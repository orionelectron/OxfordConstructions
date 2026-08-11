import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';
import { SpecialistCard } from '@/components/SpecialistCard';
import { getAllSpecialists } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Our Specialists | Oxford Constructions',
  description: 'Meet the architects, engineers, project managers, and craftsmen behind Oxford Constructions\' success.',
};

export default function SpecialistsPage() {
  const specialists = getAllSpecialists();

  // Group by department
  const grouped = specialists.reduce((acc: any, s: any) => {
    const dept = s.department || 'General';
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(s);
    return acc;
  }, {});

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-brand-900 to-brand-950 text-white">
          <div className="container-custom">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/20 text-accent-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-accent-500/30">
                Our People
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-bold mb-4">
                The Specialists
              </h1>
              <p className="text-brand-300 text-lg">
                {specialists.length} dedicated professionals — architects, engineers, project
                managers, and master craftsmen — united by a single passion: building excellence.
              </p>
            </div>
          </div>
        </section>

        {/* Specialists by department */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            {specialists.length === 0 ? (
              <div className="text-center py-20">
                <h3 className="font-display text-2xl font-bold text-brand-900 mb-2">
                  No team members yet
                </h3>
                <p className="text-brand-500">Check back soon.</p>
              </div>
            ) : (
              Object.entries(grouped).map(([dept, members]: any) => (
                <div key={dept} className="mb-16 last:mb-0">
                  <div className="flex items-center gap-3 mb-8">
                    <h2 className="font-display text-3xl font-bold text-brand-900">{dept}</h2>
                    <div className="flex-1 h-px bg-brand-200" />
                    <span className="text-sm text-brand-500">
                      {members.length} member{members.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {members.map((s: any) => (
                      <SpecialistCard key={s.id} {...s} />
                    ))}
                  </div>
                </div>
              ))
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
