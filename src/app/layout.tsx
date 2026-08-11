import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Oxford Constructions | Building Nepal\'s Future',
  description:
    'Oxford Constructions is a premier construction company in Nepal delivering world-class residential, commercial, and infrastructure projects with uncompromising quality.',
  keywords: [
    'construction company Nepal',
    'Kathmandu construction',
    'Oxford Constructions',
    'residential construction Nepal',
    'commercial construction Nepal',
    'Nepal builders',
  ],
  openGraph: {
    title: 'Oxford Constructions | Building Nepal\'s Future',
    description:
      'Premier construction company in Nepal. Residential, commercial & infrastructure projects.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Oxford Constructions',
    legalName: 'Oxford Constructions Pvt. Ltd.',
    url: 'https://oxfordconstructions.com.np',
    logo: 'https://oxfordconstructions.com.np/logo.png',
    description:
      "Oxford Constructions is a premier construction company in Nepal delivering residential, commercial, and infrastructure projects.",
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Lazimpat, Ward 2',
      addressLocality: 'Kathmandu',
      postalCode: '44600',
      addressRegion: 'Bagmati',
      addressCountry: 'NP',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+977-1-5551234',
      contactType: 'customer service',
      email: 'info@oxfordconstructions.com.np',
      areaServed: 'NP',
      availableLanguage: ['English', 'Nepali'],
    },
    sameAs: [
      'https://facebook.com/oxfordconstructions',
      'https://instagram.com/oxfordconstructions',
      'https://linkedin.com/company/oxfordconstructions',
    ],
    foundingDate: '2008',
    numberOfEmployees: '50+',
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
