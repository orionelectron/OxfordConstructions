import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  User,
  Building,
  Tag,
  Wallet,
  Clock,
  Users as UsersIcon,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';
import { ImageLightbox } from '@/components/ImageLightbox';
import { getProjectBySlug, getAllProjects, getProjectTeam, getTestimonialsForProject } from '@/lib/queries';
import { cn, formatDate, statusColor } from '@/lib/utils';

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((p: any) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project: any = getProjectBySlug(slug);
  if (!project) return notFound();

  const team = getProjectTeam(project.id);
  const projectTestimonials = getTestimonialsForProject(slug);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero image */}
        <section className="relative h-[60vh] min-h-[400px] bg-brand-900">
          {project.cover_image && (
            <Image
              src={project.cover_image}
              alt={project.title}
              fill
              className="object-cover opacity-70"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/50 to-transparent" />
          <div className="absolute inset-0 container-custom flex flex-col justify-end pb-12">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-6 w-fit"
            >
              <ArrowLeft className="w-4 h-4" />
              All Projects
            </Link>
            <div className="flex flex-wrap gap-2 mb-4">
              <span
                className={cn(
                  'px-3 py-1 text-xs font-bold uppercase tracking-wider rounded border',
                  statusColor(project.status)
                )}
              >
                {project.status}
              </span>
              <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded bg-white/20 text-white backdrop-blur-sm">
                {project.category}
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl">
              {project.title}
            </h1>
          </div>
        </section>

        {/* Body */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <h2 className="font-display text-3xl font-bold text-brand-900 mb-4">
                  Project Overview
                </h2>
                <p className="text-brand-600 text-lg leading-relaxed mb-4">{project.summary}</p>
                <p className="text-brand-700 leading-relaxed whitespace-pre-line">
                  {project.description}
                </p>

                {/* Gallery with lightbox */}
                {project.gallery && project.gallery.length > 0 && (
                  <div className="mt-10">
                    <h3 className="font-display text-2xl font-bold text-brand-900 mb-5">
                      Project Gallery
                    </h3>
                    <ImageLightbox images={project.gallery} alt={project.title} />
                  </div>
                )}

                {/* Project team */}
                {team.length > 0 && (
                  <div className="mt-12">
                    <h3 className="font-display text-2xl font-bold text-brand-900 mb-5">
                      The Team Behind It
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {team.map((member: any) => (
                        <Link
                          key={member.id}
                          href={`/specialists/${member.slug}`}
                          className="group flex items-center gap-3 p-3 rounded-lg border border-brand-100 hover:border-accent-300 hover:shadow-sm transition"
                        >
                          <div className="relative w-12 h-12 rounded-full overflow-hidden bg-brand-200 flex-shrink-0">
                            {member.avatar ? (
                              <Image
                                src={member.avatar}
                                alt={member.name}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-lg">
                                {member.name.charAt(0)}
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-brand-900 group-hover:text-accent-600 transition-colors text-sm truncate">
                              {member.name}
                            </div>
                            <div className="text-xs text-brand-500 truncate">{member.role}</div>
                            {member.role_on_project && (
                              <div className="text-xs text-accent-600 font-semibold mt-0.5">
                                {member.role_on_project}
                              </div>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Project testimonials */}
                {projectTestimonials.length > 0 && (
                  <div className="mt-12">
                    <h3 className="font-display text-2xl font-bold text-brand-900 mb-5">
                      Client Feedback
                    </h3>
                    <div className="space-y-4">
                      {projectTestimonials.map((t: any) => (
                        <div
                          key={t.id}
                          className="p-6 rounded-lg border border-brand-100 bg-brand-50/50"
                        >
                          <p className="text-brand-700 italic leading-relaxed mb-4">
                            "{t.quote}"
                          </p>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-accent-500 text-white flex items-center justify-center font-semibold">
                              {t.client_name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-semibold text-brand-900 text-sm">
                                {t.client_name}
                              </div>
                              {(t.client_role || t.client_company) && (
                                <div className="text-xs text-brand-500">
                                  {[t.client_role, t.client_company].filter(Boolean).join(' · ')}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <aside className="lg:sticky lg:top-28 lg:self-start">
                <div className="bg-brand-50 rounded-lg p-6 border border-brand-100">
                  <h3 className="font-display text-lg font-bold text-brand-900 mb-5 pb-3 border-b border-brand-200">
                    Project Details
                  </h3>
                  <dl className="space-y-4 text-sm">
                    <DetailRow icon={MapPin} label="Location" value={project.location} />
                    {project.client && (
                      <DetailRow icon={User} label="Client" value={project.client} />
                    )}
                    <DetailRow icon={Building} label="Category" value={project.category} />
                    <DetailRow icon={Tag} label="Status" value={project.status} capitalize />
                    {project.start_date && (
                      <DetailRow
                        icon={Calendar}
                        label="Start Date"
                        value={formatDate(project.start_date)}
                      />
                    )}
                    {project.end_date && (
                      <DetailRow
                        icon={Clock}
                        label={project.status === 'completed' ? 'Completed' : 'Target Completion'}
                        value={formatDate(project.end_date)}
                      />
                    )}
                    {project.budget && (
                      <DetailRow icon={Wallet} label="Budget" value={project.budget} />
                    )}
                    {team.length > 0 && (
                      <DetailRow
                        icon={UsersIcon}
                        label="Team Size"
                        value={`${team.length} specialist${team.length !== 1 ? 's' : ''}`}
                      />
                    )}
                  </dl>

                  <Link
                    href="/contact"
                    className="btn-primary w-full mt-6 text-sm"
                  >
                    Inquire About This Project
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brand-900 text-white py-16">
          <div className="container-custom text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Have a similar project in mind?
            </h2>
            <p className="text-brand-300 mb-8 max-w-2xl mx-auto">
              Our team is ready to help you plan, design, and deliver a project that meets your
              vision and budget.
            </p>
            <Link href="/contact" className="btn-primary">
              Start a Conversation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <CookieConsent />
      <BackToTop />
    </>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
  capitalize,
}: {
  icon: any;
  label: string;
  value: string;
  capitalize?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" />
      <div className="flex-1">
        <dt className="text-xs uppercase tracking-wider text-brand-500 font-semibold mb-0.5">
          {label}
        </dt>
        <dd className={`text-brand-900 ${capitalize ? 'capitalize' : ''}`}>{value}</dd>
      </div>
    </div>
  );
}
