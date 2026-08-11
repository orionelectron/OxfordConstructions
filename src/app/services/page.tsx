import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';
import {
  Building2,
  Home as HomeIcon,
  Hammer,
  Ruler,
  PaintBucket,
  HardHat,
  Wrench,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export const metadata = {
  title: 'Services | Oxford Constructions',
  description:
    'Comprehensive construction services in Nepal: residential, commercial, infrastructure, renovation, and interior design.',
};

const services = [
  {
    icon: HomeIcon,
    title: 'Residential Construction',
    summary: 'Custom homes, villas, and apartments built with care.',
    description:
      'We build homes that families grow into. From initial design through handover, our team handles every detail — site prep, foundation, structure, MEP, finishes, and landscaping. Whether it\'s a 2,000 sqft starter home or a 20,000 sqft luxury estate, we bring the same level of craftsmanship and care.',
    features: [
      'Custom architectural design',
      'Seismic-resistant structural engineering',
      'Modern MEP systems (electrical, plumbing, HVAC)',
      'Premium interior and exterior finishes',
      'Landscaping and outdoor living',
      '10-year structural warranty',
    ],
  },
  {
    icon: Building2,
    title: 'Commercial Construction',
    summary: 'Office towers, retail, hospitality, and mixed-use developments.',
    description:
      'We partner with developers, investors, and brands to deliver commercial properties that perform. Our portfolio includes office complexes, shopping centers, hotels, and mixed-use developments across Kathmandu Valley and beyond.',
    features: [
      'High-rise structural design',
      'Commercial-grade MEP systems',
      'Fire safety and accessibility compliance',
      'Branded interior buildouts',
      'Tenant coordination',
      'LEED and green building consultation',
    ],
  },
  {
    icon: Ruler,
    title: 'Infrastructure & Roads',
    summary: 'Bridges, highways, drainage, and public infrastructure.',
    description:
      'Nepal\'s diverse terrain demands specialized expertise. Our infrastructure team has delivered roads, bridges, drainage systems, and municipal projects across the country — with full understanding of local geology, monsoons, and seismic risk.',
    features: [
      'Geotechnical and survey services',
      'Road and highway construction',
      'Bridge design and construction',
      'Stormwater and drainage systems',
      'Water and sanitation infrastructure',
      'Government contract experience',
    ],
  },
  {
    icon: Hammer,
    title: 'Renovation & Remodeling',
    summary: 'Modernize, expand, or transform existing structures.',
    description:
      'Sometimes the perfect space already exists — it just needs a fresh vision. We specialize in renovation work that respects what\'s there while transforming the result. Heritage homes, dated offices, underutilized warehouses: we bring new life to existing structures.',
    features: [
      'Heritage-sensitive restoration',
      'Structural assessment and retrofitting',
      'Modern system upgrades',
      'Space reconfiguration and expansion',
      'Minimal-occupant-disruption planning',
      'Phased delivery for occupied buildings',
    ],
  },
  {
    icon: PaintBucket,
    title: 'Interior Design',
    summary: 'End-to-end interior solutions and bespoke finishes.',
    description:
      'Our in-house interior design team works alongside our builders to deliver cohesive, refined interiors. From spatial planning to material selection to furniture and lighting — we handle the full design vision.',
    features: [
      'Spatial planning and layout design',
      'Material and finish selection',
      'Custom millwork and joinery',
      'Lighting design',
      'Furniture, fixtures, and equipment (FF&E)',
      'Show home and staging services',
    ],
  },
  {
    icon: HardHat,
    title: 'Project Management',
    summary: 'Turnkey delivery from planning to handover.',
    description:
      'Already have architects, engineers, and trades lined up? We can step in as your project management consultant to oversee the entire build, ensuring quality, timeline, and budget targets are met. We work well with external teams.',
    features: [
      'Pre-construction planning and budgeting',
      'Procurement and contract administration',
      'Site supervision and quality control',
      'Schedule management',
      'Owner representation',
      'Post-completion and warranty management',
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-brand-900 to-brand-950 text-white">
          <div className="container-custom">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/20 text-accent-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-accent-500/30">
                Our Capabilities
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-bold mb-4">Services</h1>
              <p className="text-brand-300 text-lg">
                Six core service areas covering the full lifecycle of construction — from concept
                to handover and beyond.
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom space-y-16">
            {services.map((service, i) => (
              <div
                key={service.title}
                className={`grid grid-cols-1 lg:grid-cols-5 gap-10 items-start ${
                  i % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="lg:col-span-2">
                  <div className="w-14 h-14 rounded-md bg-accent-500 flex items-center justify-center mb-5">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-900 mb-3">
                    {service.title}
                  </h2>
                  <p className="text-brand-500 text-sm uppercase tracking-wider font-semibold mb-4">
                    {service.summary}
                  </p>
                  <p className="text-brand-700 leading-relaxed">{service.description}</p>
                </div>
                <div className="lg:col-span-3">
                  <div className="bg-brand-50 rounded-lg p-7 border border-brand-100">
                    <h3 className="font-display text-lg font-bold text-brand-900 mb-5">
                      What's included
                    </h3>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                          <span className="text-brand-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brand-900 text-white py-20">
          <div className="container-custom text-center">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Not sure which service fits?
            </h2>
            <p className="text-brand-300 text-lg mb-8 max-w-2xl mx-auto">
              Tell us about your project and we'll recommend the right approach. No pressure, no
              obligation.
            </p>
            <Link href="/contact" className="btn-primary">
              Talk to a Specialist
              <ArrowRight className="w-4 h-4" />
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
