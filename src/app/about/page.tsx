import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';
import {
  Building2,
  Users,
  Award,
  Hammer,
  CheckCircle2,
  ArrowRight,
  Target,
  Heart,
  Eye,
} from 'lucide-react';

export const metadata = {
  title: 'About Us | Oxford Constructions',
  description:
    'Founded in 2008 in Kathmandu, Oxford Constructions has grown into one of Nepal\'s most trusted construction firms.',
};

const timeline = [
  { year: '2008', title: 'Founded in Kathmandu', desc: 'Started as a 5-person residential builder in Bag Bazaar.' },
  { year: '2012', title: 'First commercial project', desc: 'Delivered our first office building in Naxal — 35,000 sqft.' },
  { year: '2015', title: 'Post-earthquake reconstruction', desc: 'Played a key role in rebuilding heritage structures after the Gorkha earthquake.' },
  { year: '2018', title: 'Crossed 100 projects', desc: 'Reached the milestone of 100 completed projects across Nepal.' },
  { year: '2021', title: 'ISO 9001 certified', desc: 'Certified for quality management systems — first in our segment in Nepal.' },
  { year: '2024', title: '150+ projects delivered', desc: 'Now 50+ specialists strong with work across 7 provinces.' },
];

const values = [
  {
    icon: Target,
    title: 'Precision',
    desc: 'Every measurement, every joint, every finish — done with precision or not at all.',
  },
  {
    icon: Heart,
    title: 'Care',
    desc: 'We build as if we\'re building for our own families. Because in many ways, we are.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    desc: 'Detailed quotes, weekly progress reports, and no hidden costs. Ever.',
  },
  {
    icon: Award,
    title: 'Excellence',
    desc: 'Good enough is never good enough. We pursue excellence in every detail.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-brand-900 to-brand-950 text-white">
          <div className="container-custom">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/20 text-accent-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-accent-500/30">
                About Us
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-bold mb-4 leading-tight">
                Building Nepal's future,
                <br />
                <span className="italic text-accent-400">one structure at a time.</span>
              </h1>
              <p className="text-brand-300 text-lg">
                Founded in 2008 in the heart of Kathmandu, Oxford Constructions has grown from a
                small local builder into one of Nepal's most trusted construction firms.
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80"
                  alt="Our team"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-display text-4xl font-bold text-brand-900 mb-4">Our Story</h2>
                <div className="space-y-4 text-brand-700 leading-relaxed">
                  <p>
                    Oxford Constructions was founded in 2008 by a group of civil engineers who
                    shared a frustration: too many construction projects in Nepal were delivered
                    late, over budget, and with quality that didn't match international standards.
                  </p>
                  <p>
                    Starting with a single residential project in Bag Bazaar, we built our
                    reputation project by project — through word of mouth from clients who saw
                    what careful, honest construction looked like.
                  </p>
                  <p>
                    Sixteen years and 150+ projects later, we remain privately held and still
                    obsessed with the same thing: delivering buildings that stand the test of time
                    — literally and figuratively. From the post-earthquake reconstruction work
                    that defined a chapter of our history to the modern commercial towers
                    reshaping Kathmandu's skyline, every Oxford project carries our name and our
                    standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission / Vision */}
        <section className="section-padding bg-brand-50">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg border border-brand-100">
                <div className="text-xs uppercase tracking-widest text-accent-600 font-semibold mb-3">
                  Our Mission
                </div>
                <h3 className="font-display text-2xl font-bold text-brand-900 mb-4">
                  To build structures that improve lives.
                </h3>
                <p className="text-brand-700 leading-relaxed">
                  We believe construction is fundamentally about people. Every home we build
                  shelters a family. Every office enables livelihoods. Every public space brings
                  communities together. Our mission is to make sure these spaces are built right —
                  safely, sustainably, and beautifully.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg border border-brand-100">
                <div className="text-xs uppercase tracking-widest text-accent-600 font-semibold mb-3">
                  Our Vision
                </div>
                <h3 className="font-display text-2xl font-bold text-brand-900 mb-4">
                  To be Nepal's most trusted construction partner.
                </h3>
                <p className="text-brand-700 leading-relaxed">
                  We envision a Nepal where every client — from a first-time homeowner in
                  Lalitpur to an institutional developer — has access to construction services
                  that meet international quality, safety, and ethical standards. That's the bar
                  we set for ourselves every day.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold uppercase tracking-wider mb-4">
                Our Values
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-900 mb-4">
                What we stand for
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="text-center p-6 rounded-lg border border-brand-100 hover:border-accent-300 hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 rounded-full bg-accent-50 flex items-center justify-center mx-auto mb-4">
                    <v.icon className="w-6 h-6 text-accent-600" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-brand-900 mb-2">{v.title}</h3>
                  <p className="text-sm text-brand-600 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-padding bg-brand-50">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold uppercase tracking-wider mb-4">
                Our Journey
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-900">
                Sixteen years, one story
              </h2>
            </div>
            <div className="max-w-3xl mx-auto">
              {timeline.map((item, i) => (
                <div key={item.year} className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-accent-500 text-white flex items-center justify-center font-display font-bold text-sm flex-shrink-0">
                      {item.year.slice(2)}
                    </div>
                    {i < timeline.length - 1 && (
                      <div className="w-px flex-1 bg-brand-200 mt-2" />
                    )}
                  </div>
                  <div className="pb-4">
                    <div className="text-xs uppercase tracking-wider text-accent-600 font-semibold mb-1">
                      {item.year}
                    </div>
                    <h3 className="font-display text-xl font-bold text-brand-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-brand-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brand-900 text-white py-20">
          <div className="container-custom text-center">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Ready to work with us?
            </h2>
            <p className="text-brand-300 text-lg mb-8 max-w-2xl mx-auto">
              Whether you're planning a home, an office, or a community space — we'd love to
              start a conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-md transition border border-white/20"
              >
                See Our Work
              </Link>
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
