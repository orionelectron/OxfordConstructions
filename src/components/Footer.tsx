import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-gradient-to-br from-accent-500 to-accent-700 rounded-md flex items-center justify-center shadow-md">
                <span className="text-white font-display font-bold text-xl">O</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-lg font-bold text-white">Oxford</span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-accent-300">
                  Constructions
                </span>
              </div>
            </Link>
            <p className="text-brand-300 text-sm leading-relaxed mb-5">
              Building Nepal's future with world-class craftsmanship, sustainable practices, and
              an unwavering commitment to quality.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Linkedin, label: 'LinkedIn' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-md bg-white/5 hover:bg-accent-500 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base font-semibold mb-5 text-white">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/projects', label: 'Our Projects' },
                { href: '/specialists', label: 'Our Team' },
                { href: '/services', label: 'Services' },
                { href: '/news', label: 'News & Insights' },
                { href: '/contact', label: 'Contact' },
                { href: '/admin', label: 'Admin' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-300 hover:text-accent-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-base font-semibold mb-5 text-white">Services</h4>
            <ul className="space-y-2.5 text-sm text-brand-300">
              <li>Residential Construction</li>
              <li>Commercial Buildings</li>
              <li>Infrastructure & Roads</li>
              <li>Interior Design</li>
              <li>Renovation & Remodeling</li>
              <li>Project Management</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-base font-semibold mb-5 text-white">Get in Touch</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3 text-brand-300">
                <MapPin className="w-4 h-4 text-accent-400 mt-0.5 flex-shrink-0" />
                <span>
                  Lazimpat, Kathmandu 44600
                  <br />
                  Bagmati Province, Nepal
                </span>
              </li>
              <li>
                <a
                  href="tel:+977-1-5551234"
                  className="flex items-center gap-3 text-brand-300 hover:text-accent-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent-400 flex-shrink-0" />
                  +977-1-5551234
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@oxfordconstructions.com.np"
                  className="flex items-center gap-3 text-brand-300 hover:text-accent-300 transition-colors"
                >
                  <Mail className="w-4 h-4 text-accent-400 flex-shrink-0" />
                  info@oxfordconstructions.com.np
                </a>
              </li>
              <li className="flex items-start gap-3 text-brand-300">
                <Clock className="w-4 h-4 text-accent-400 mt-0.5 flex-shrink-0" />
                <span>
                  Sun - Fri: 9:00 AM - 6:00 PM
                  <br />
                  Saturday: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-brand-400">
          <p>© {new Date().getFullYear()} Oxford Constructions Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-accent-300 transition-colors">
              Privacy
            </Link>
            <span>Crafted with care in Kathmandu, Nepal 🇳🇵</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
