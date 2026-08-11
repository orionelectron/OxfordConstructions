import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Building2,
  Home as HomeIcon,
  Hammer,
  Ruler,
  PaintBucket,
  HardHat,
  Wrench,
  CheckCircle2,
  Award,
  Shield,
  Clock,
  Users,
  Sparkles,
  Quote,
  Star,
  Calendar,
  Newspaper,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { ProjectCard } from '@/components/ProjectCard';
import { SpecialistCard } from '@/components/SpecialistCard';
import { InquiryForm } from '@/components/InquiryForm';
import { NewsletterSignup } from '@/components/NewsletterSignup';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';
import {
  getFeaturedProjects,
  getFeaturedSpecialists,
  getServices,
  getStats,
  getFeaturedTestimonials,
  getFeaturedPosts,
} from '@/lib/queries';
import { formatDate } from '@/lib/utils';

const ICONS: Record<string, any> = {
  Building2,
  Home: HomeIcon,
  Hammer,
  Ruler,
  PaintBucket,
  HardHat,
  Wrench,
};

export default function HomePage() {
  const featuredProjects = getFeaturedProjects(3);
  const featuredSpecialists = getFeaturedSpecialists(4);
  const services = getServices();
  const stats = getStats();
  const testimonials = getFeaturedTestimonials(3);
  const recentPosts = getFeaturedPosts(3);

  const defaultServices = [
    {
      id: 0,
      title: 'Residential Construction',
      description:
        'Custom homes, villas, and apartments built with care — from foundation to finishing, tailored to your family.',
      icon: 'Home',
      display_order: 1,
    },
    {
      id: 1,
      title: 'Commercial Buildings',
      description:
        'Office towers, retail spaces, and mixed-use developments engineered for performance and prestige.',
      icon: 'Building2',
      display_order: 2,
    },
    {
      id: 2,
      title: 'Infrastructure & Roads',
      description:
        'Bridges, highways, drainage, and public infrastructure built to withstand Nepal\'s diverse terrain.',
      icon: 'Ruler',
      display_order: 3,
    },
    {
      id: 3,
      title: 'Renovation & Remodeling',
      description:
        'Modernize, expand, or transform existing structures with minimal disruption and maximum impact.',
      icon: 'Hammer',
      display_order: 4,
    },
    {
      id: 4,
      title: 'Interior Design',
      description:
        'End-to-end interior solutions — spatial planning, materials, lighting, and bespoke finishes.',
      icon: 'PaintBucket',
      display_order: 5,
    },
    {
      id: 6,
      title: 'Project Management',
      description:
        'Turnkey delivery: planning, procurement, supervision, and quality control across all phases.',
      icon: 'HardHat',
      display_order: 6,
    },
  ];

  const displayServices = services.length > 0 ? services : defaultServices;

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* About / Intro */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="relative">
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
                    alt="Construction site"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-accent-500 text-white p-6 rounded-lg shadow-2xl max-w-[200px] hidden md:block">
                  <div className="text-4xl font-display font-bold mb-1">16+</div>
                  <div className="text-sm uppercase tracking-wider font-semibold">
                    Years of Building
                    <br />
                    Nepal's Future
                  </div>
                </div>
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-brand-100 rounded-lg -z-10" />
              </div>

              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold uppercase tracking-wider mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  About Oxford Constructions
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-900 leading-tight mb-6">
                  A legacy of <span className="italic text-accent-600">craftsmanship</span> rooted
                  in Nepal.
                </h2>
                <p className="text-brand-600 text-lg leading-relaxed mb-6">
                  Founded in 2008 in the heart of Kathmandu, Oxford Constructions has grown from a
                  small local builder into one of Nepal's most trusted construction firms. We
                  combine international engineering standards with deep local knowledge of Nepal's
                  geology, climate, and culture.
                </p>
                <p className="text-brand-600 leading-relaxed mb-8">
                  Every project we take on is a promise — to deliver on time, on budget, and to a
                  standard we'd be proud to put our name on. Whether it's a family home in Lalitpur
                  or a commercial complex in Pokhara, we bring the same unwavering attention to
                  detail.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    'Nepal Engineering Council certified',
                    'ISO 9001:2015 quality management',
                    'In-house team of 50+ specialists',
                    'Sustainable & seismic-resistant design',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent-500 flex-shrink-0" />
                      <span className="text-brand-700">{item}</span>
                    </div>
                  ))}
                </div>

                <Link href="/about" className="btn-primary">
                  Learn More About Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats band */}
        <section className="bg-brand-900 text-white py-12">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { value: stats.projects, label: 'Total Projects', suffix: '+' },
                { value: stats.ongoing, label: 'Ongoing Now', suffix: '' },
                { value: stats.completed, label: 'Completed', suffix: '' },
                { value: stats.specialists, label: 'Specialists', suffix: '+' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl md:text-5xl font-display font-bold text-accent-400 mb-1">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs md:text-sm uppercase tracking-wider text-brand-300">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section-padding bg-brand-50">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold uppercase tracking-wider mb-4">
                What We Do
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-900 mb-4">
                Comprehensive construction services
              </h2>
              <p className="text-brand-600 text-lg">
                From concept to completion, we offer a full suite of services tailored to Nepal's
                unique landscape and regulatory environment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayServices.map((service) => {
                const Icon = ICONS[service.icon || 'Building2'] || Building2;
                return (
                  <div
                    key={service.id}
                    className="group p-7 bg-white rounded-lg border border-brand-100 hover:border-accent-300 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-md bg-accent-50 group-hover:bg-accent-500 flex items-center justify-center mb-5 transition-colors">
                      <Icon className="w-6 h-6 text-accent-600 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-brand-900 mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-brand-600 leading-relaxed text-sm">{service.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold uppercase tracking-wider mb-4">
                    Featured Work
                  </div>
                  <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-900">
                    Projects we're proud of
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-accent-600 hover:text-accent-700 font-semibold"
                >
                  View All Projects
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProjects.map((p: any) => (
                  <ProjectCard key={p.id} {...p} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Why Choose Us */}
        <section className="section-padding bg-brand-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-50" />
          <div className="container-custom relative">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/20 text-accent-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-accent-500/30">
                Why Oxford
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Built on trust, delivered with excellence
              </h2>
              <p className="text-brand-300 text-lg">
                Six reasons clients across Nepal choose Oxford Constructions again and again.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Award,
                  title: 'Award-Winning Quality',
                  desc: 'Recognized by the Nepal Engineers\' Association for excellence in residential construction.',
                },
                {
                  icon: Shield,
                  title: 'Seismic-Safe Design',
                  desc: 'Every structure engineered to withstand Nepal\'s seismic reality — your safety is non-negotiable.',
                },
                {
                  icon: Clock,
                  title: 'On-Time Delivery',
                  desc: '95% of our projects are delivered on or before the contracted deadline.',
                },
                {
                  icon: Users,
                  title: 'In-House Specialists',
                  desc: 'No outsourcing. Our architects, engineers, and craftsmen are full-time Oxford team members.',
                },
                {
                  icon: CheckCircle2,
                  title: 'Transparent Pricing',
                  desc: 'Detailed quotations, no hidden costs, and weekly progress reports for every project.',
                },
                {
                  icon: Sparkles,
                  title: '10-Year Structural Warranty',
                  desc: 'We stand behind our work with an industry-leading 10-year structural warranty.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-7 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:border-accent-500/30 transition-all"
                >
                  <div className="w-12 h-12 rounded-md bg-accent-500/20 flex items-center justify-center mb-5">
                    <item.icon className="w-6 h-6 text-accent-400" />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-2.5">{item.title}</h3>
                  <p className="text-brand-300 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specialists */}
        {featuredSpecialists.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold uppercase tracking-wider mb-4">
                    Our Team
                  </div>
                  <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-900">
                    Meet the specialists
                  </h2>
                </div>
                <Link
                  href="/specialists"
                  className="inline-flex items-center gap-2 text-accent-600 hover:text-accent-700 font-semibold"
                >
                  View All Specialists
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredSpecialists.map((s: any) => (
                  <SpecialistCard key={s.id} {...s} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Testimonials */}
        {testimonials.length > 0 && (
          <section className="section-padding bg-brand-50">
            <div className="container-custom">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold uppercase tracking-wider mb-4">
                  <Quote className="w-3.5 h-3.5" />
                  Client Stories
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-900 mb-4">
                  What our clients say
                </h2>
                <p className="text-brand-600 text-lg">
                  From hillside villas to industrial parks, the relationships we build are as
                  important as the structures.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((t: any) => (
                  <div
                    key={t.id}
                    className="bg-white p-7 rounded-lg border border-brand-100 flex flex-col"
                  >
                    <div className="flex items-center gap-0.5 mb-4">
                      {Array.from({ length: t.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-accent-400 text-accent-400" />
                      ))}
                    </div>
                    <p className="text-brand-700 leading-relaxed mb-6 flex-1 italic">
                      "{t.quote}"
                    </p>
                    <div className="flex items-center gap-3 pt-5 border-t border-brand-100">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden bg-brand-200 flex-shrink-0">
                        {t.client_avatar ? (
                          <Image
                            src={t.client_avatar}
                            alt={t.client_name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-bold text-lg">
                            {t.client_name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-brand-900 text-sm truncate">
                          {t.client_name}
                        </div>
                        {(t.client_role || t.client_company) && (
                          <div className="text-xs text-brand-500 truncate">
                            {[t.client_role, t.client_company].filter(Boolean).join(' · ')}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* News / Insights */}
        {recentPosts.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold uppercase tracking-wider mb-4">
                    <Newspaper className="w-3.5 h-3.5" />
                    Latest News
                  </div>
                  <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-900">
                    From the field
                  </h2>
                </div>
                <Link
                  href="/news"
                  className="inline-flex items-center gap-2 text-accent-600 hover:text-accent-700 font-semibold"
                >
                  View All Articles
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recentPosts.map((post: any) => (
                  <Link
                    key={post.id}
                    href={`/news/${post.slug}`}
                    className="group block card overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-brand-100">
                      {post.cover_image && (
                        <Image
                          src={post.cover_image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                    </div>
                    <div className="p-5">
                      <div className="text-xs uppercase tracking-wider text-accent-600 font-semibold mb-2">
                        {post.category}
                      </div>
                      <h3 className="font-display text-lg font-bold text-brand-900 group-hover:text-accent-600 transition-colors line-clamp-2 mb-3">
                        {post.title}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-brand-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDate(post.published_at)}
                        </span>
                        <span>·</span>
                        <span>{post.read_minutes} min read</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Newsletter */}
        <section className="section-padding bg-gradient-to-br from-brand-900 to-brand-950 text-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  Insights in your inbox
                </h2>
                <p className="text-brand-300 leading-relaxed text-lg">
                  One thoughtful email per month: project updates, industry insights, and the
                  occasional career opportunity. No spam, no sales pitches.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 text-brand-900">
                <NewsletterSignup />
              </div>
            </div>
          </div>
        </section>

        {/* Inquiry */}
        <section id="inquiry" className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold uppercase tracking-wider mb-4">
                  Start a Project
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-900 leading-tight mb-6">
                  Let's build something
                  <br />
                  <span className="italic text-accent-600">remarkable</span> together.
                </h2>
                <p className="text-brand-600 text-lg leading-relaxed mb-8">
                  Whether you have a completed design ready for construction, an idea sketched on
                  a napkin, or a space that needs reimagining — we'd love to hear from you. Our
                  specialists will respond within 24 hours.
                </p>
                <div className="space-y-4">
                  {[
                    { label: 'Office', value: 'Lazimpat, Kathmandu 44600, Nepal' },
                    { label: 'Phone', value: '+977-1-5551234 / +977 9851234567' },
                    { label: 'Email', value: 'info@oxfordconstructions.com.np' },
                    { label: 'Hours', value: 'Sun – Fri, 9:00 AM – 6:00 PM' },
                  ].map((row) => (
                    <div key={row.label} className="flex items-start gap-4">
                      <div className="w-24 text-xs uppercase tracking-wider font-semibold text-accent-600 pt-0.5">
                        {row.label}
                      </div>
                      <div className="text-brand-700">{row.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-brand-50 rounded-lg p-8 border border-brand-100">
                <InquiryForm />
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
