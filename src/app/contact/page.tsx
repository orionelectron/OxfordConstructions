import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';
import { InquiryForm } from '@/components/InquiryForm';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Contact Us | Oxford Constructions',
  description: 'Get in touch with Oxford Constructions. Visit our office in Lazimpat, Kathmandu, or send us a message.',
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-brand-900 to-brand-950 text-white">
          <div className="container-custom">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/20 text-accent-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-accent-500/30">
                Get in Touch
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-bold mb-4">
                Let's talk about your project
              </h1>
              <p className="text-brand-300 text-lg">
                Send us a message or visit our office. We respond to all inquiries within 24
                hours.
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Form */}
              <div className="lg:col-span-3">
                <h2 className="font-display text-3xl font-bold text-brand-900 mb-2">
                  Send us a message
                </h2>
                <p className="text-brand-600 mb-6">
                  Fill in the form below and a specialist from our team will get back to you
                  shortly.
                </p>
                <div className="bg-brand-50 rounded-lg p-7 border border-brand-100">
                  <InquiryForm />
                </div>
              </div>

              {/* Contact info */}
              <aside className="lg:col-span-2 space-y-4">
                <ContactCard
                  icon={MapPin}
                  title="Visit Our Office"
                  content={
                    <>
                      Oxford Constructions Pvt. Ltd.
                      <br />
                      Lazimpat, Ward 2
                      <br />
                      Kathmandu 44600, Bagmati
                      <br />
                      Nepal
                    </>
                  }
                />
                <ContactCard
                  icon={Phone}
                  title="Call Us"
                  content={
                    <>
                      <a href="tel:+977-1-5551234" className="hover:text-accent-600">
                        +977-1-5551234
                      </a>
                      <br />
                      <a href="tel:+9779851234567" className="hover:text-accent-600">
                        +977 985-1234567
                      </a>
                      <div className="text-xs text-brand-500 mt-1">(Mobile, 9 AM – 7 PM)</div>
                    </>
                  }
                />
                <ContactCard
                  icon={Mail}
                  title="Email Us"
                  content={
                    <>
                      <a
                        href="mailto:info@oxfordconstructions.com.np"
                        className="hover:text-accent-600"
                      >
                        info@oxfordconstructions.com.np
                      </a>
                      <br />
                      <a
                        href="mailto:projects@oxfordconstructions.com.np"
                        className="hover:text-accent-600"
                      >
                        projects@oxfordconstructions.com.np
                      </a>
                    </>
                  }
                />
                <ContactCard
                  icon={Clock}
                  title="Office Hours"
                  content={
                    <>
                      Sunday – Friday: 9:00 AM – 6:00 PM
                      <br />
                      Saturday: Closed
                    </>
                  }
                />
                <ContactCard
                  icon={MessageCircle}
                  title="WhatsApp / Viber"
                  content={
                    <a
                      href="https://wa.me/9779851234567"
                      className="hover:text-accent-600"
                    >
                      +977 985-1234567
                    </a>
                  }
                />
              </aside>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="bg-brand-100">
          <div className="container-custom py-0">
            <div className="aspect-[16/6] min-h-[300px] rounded-lg overflow-hidden bg-brand-200">
              <iframe
                title="Oxford Constructions Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=85.31%2C27.71%2C85.34%2C27.74&amp;layer=mapnik&amp;marker=27.7253%2C85.3256"
                className="w-full h-full"
                loading="lazy"
              />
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

function ContactCard({
  icon: Icon,
  title,
  content,
}: {
  icon: any;
  title: string;
  content: React.ReactNode;
}) {
  return (
    <div className="p-5 rounded-lg border border-brand-100 bg-white hover:border-accent-300 hover:shadow-md transition">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-md bg-accent-50 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-accent-600" />
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-brand-900 mb-1.5">{title}</h3>
          <div className="text-sm text-brand-700 leading-relaxed">{content}</div>
        </div>
      </div>
    </div>
  );
}
