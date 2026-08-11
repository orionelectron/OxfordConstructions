import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CookieConsent } from '@/components/CookieConsent';
import { BackToTop } from '@/components/BackToTop';

export const metadata = {
  title: 'Privacy Policy | Oxford Constructions',
  description: 'Our privacy policy.',
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container-custom max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-900 mb-3">
            Privacy Policy
          </h1>
          <p className="text-brand-500 text-sm mb-10">Last updated: July 2025</p>
          <div className="prose prose-lg max-w-none text-brand-700 space-y-5">
            <p>
              Oxford Constructions ("we", "our", "us") respects your privacy. This page explains
              what data we collect, how we use it, and your rights.
            </p>
            <h2 className="font-display text-2xl font-bold text-brand-900 pt-4">What we collect</h2>
            <p>
              When you submit an inquiry form, we collect the information you provide: name,
              email, phone, project details, and message. When you subscribe to our newsletter, we
              store your email address.
            </p>
            <h2 className="font-display text-2xl font-bold text-brand-900 pt-4">How we use it</h2>
            <p>
              We use the information solely to respond to your inquiry, deliver the services you
              request, and (if you opt in) send periodic newsletter emails. We do not sell, rent,
              or share your data with third parties.
            </p>
            <h2 className="font-display text-2xl font-bold text-brand-900 pt-4">Cookies</h2>
            <p>
              We use essential cookies for site functionality and optional analytics cookies to
              understand how visitors use the site. You can accept or decline non-essential
              cookies via the banner shown on your first visit.
            </p>
            <h2 className="font-display text-2xl font-bold text-brand-900 pt-4">Your rights</h2>
            <p>
              You can request access, correction, or deletion of your personal data at any time
              by emailing info@oxfordconstructions.com.np.
            </p>
            <h2 className="font-display text-2xl font-bold text-brand-900 pt-4">Contact</h2>
            <p>
              Oxford Constructions Pvt. Ltd. · Lazimpat, Kathmandu 44600, Nepal ·{' '}
              <a className="text-accent-600 hover:underline" href="mailto:info@oxfordconstructions.com.np">
                info@oxfordconstructions.com.np
              </a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <CookieConsent />
      <BackToTop />
    </>
  );
}
