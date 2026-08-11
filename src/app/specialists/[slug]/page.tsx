import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone, Linkedin, Briefcase, Award, Building2 } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';
import { getSpecialistBySlug, getAllSpecialists, getSpecialistProjects } from '@/lib/queries';
import { formatDate } from '@/lib/utils';

export async function generateStaticParams() {
  const specialists = getAllSpecialists();
  return specialists.map((s: any) => ({ slug: s.slug }));
}

export default async function SpecialistDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const specialist: any = getSpecialistBySlug(slug);
  if (!specialist) return notFound();

  const projects = getSpecialistProjects(specialist.id);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="bg-white">
          <div className="container-custom py-12">
            <Link
              href="/specialists"
              className="inline-flex items-center gap-2 text-brand-500 hover:text-brand-900 text-sm mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              All Specialists
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-1">
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-brand-100 shadow-xl">
                  {specialist.avatar ? (
                    <Image
                      src={specialist.avatar}
                      alt={specialist.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-brand-300 to-brand-500 flex items-center justify-center">
                      <span className="font-display text-9xl text-white/60 font-bold">
                        {specialist.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-6 space-y-3">
                  {specialist.email && (
                    <a
                      href={`mailto:${specialist.email}`}
                      className="flex items-center gap-3 p-3 rounded-md bg-brand-50 hover:bg-brand-100 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-accent-600" />
                      <span className="text-sm text-brand-700">{specialist.email}</span>
                    </a>
                  )}
                  {specialist.phone && (
                    <a
                      href={`tel:${specialist.phone}`}
                      className="flex items-center gap-3 p-3 rounded-md bg-brand-50 hover:bg-brand-100 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-accent-600" />
                      <span className="text-sm text-brand-700">{specialist.phone}</span>
                    </a>
                  )}
                  {specialist.linkedin && (
                    <a
                      href={specialist.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-md bg-brand-50 hover:bg-brand-100 transition-colors"
                    >
                      <Linkedin className="w-4 h-4 text-accent-600" />
                      <span className="text-sm text-brand-700">LinkedIn Profile</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="text-xs uppercase tracking-widest text-accent-600 font-semibold mb-2">
                  {specialist.department || 'Specialist'}
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-900 mb-2">
                  {specialist.name}
                </h1>
                <p className="text-xl text-brand-600 mb-6">{specialist.role}</p>

                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-10 h-10 rounded-md bg-accent-50 flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-accent-600" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-brand-500 font-semibold">
                        Experience
                      </div>
                      <div className="font-semibold text-brand-900">
                        {specialist.experience_years}+ years
                      </div>
                    </div>
                  </div>
                  {specialist.expertise && specialist.expertise.length > 0 && (
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-10 h-10 rounded-md bg-accent-50 flex items-center justify-center">
                        <Award className="w-5 h-5 text-accent-600" />
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-wider text-brand-500 font-semibold">
                          Expertise Areas
                        </div>
                        <div className="font-semibold text-brand-900">
                          {specialist.expertise.length}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="prose prose-lg max-w-none">
                  <h2 className="font-display text-2xl font-bold text-brand-900 mb-3">About</h2>
                  <p className="text-brand-700 leading-relaxed whitespace-pre-line">
                    {specialist.bio}
                  </p>
                </div>

                {specialist.expertise && specialist.expertise.length > 0 && (
                  <div className="mt-8">
                    <h3 className="font-display text-xl font-bold text-brand-900 mb-4">
                      Areas of Expertise
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {specialist.expertise.map((skill: string) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 text-sm font-medium rounded-md bg-accent-50 text-accent-700 border border-accent-100"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {projects.length > 0 && (
                  <div className="mt-10">
                    <h3 className="font-display text-xl font-bold text-brand-900 mb-4 flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-accent-600" />
                      Projects ({projects.length})
                    </h3>
                    <div className="space-y-3">
                      {projects.map((p: any) => (
                        <Link
                          key={p.id}
                          href={`/projects/${p.slug}`}
                          className="group flex items-center gap-3 p-3 rounded-lg border border-brand-100 hover:border-accent-300 hover:shadow-sm transition"
                        >
                          <div className="relative w-16 h-16 rounded-md overflow-hidden bg-brand-100 flex-shrink-0">
                            {p.cover_image && (
                              <Image
                                src={p.cover_image}
                                alt={p.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-brand-900 group-hover:text-accent-600 transition-colors text-sm line-clamp-1">
                              {p.title}
                            </div>
                            <div className="text-xs text-brand-500 line-clamp-1">{p.location}</div>
                            {p.role_on_project && (
                              <div className="text-xs text-accent-600 font-semibold mt-0.5">
                                {p.role_on_project}
                              </div>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-10 pt-8 border-t border-brand-100">
                  <Link href="/contact" className="btn-primary">
                    Get in Touch
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CookieConsent />
      <BackToTop />
    </>
  );
}
