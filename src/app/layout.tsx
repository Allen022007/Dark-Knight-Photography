import type { Metadata } from 'next';
import { Bebas_Neue, Cormorant_Garamond, Space_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Grain from '@/components/Grain';

const bebasNeue = Bebas_Neue({
  variable: '--font-display',
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  variable: '--font-serif',
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
});

const spaceMono = Space_Mono({
  variable: '--font-mono',
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-body',
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dark Knight Photography | Cinematic Fine Art Studio',
  description: 'An independent photography studio at the intersection of fine art and commercial photography. Weddings, editorial portraits, and commercial campaigns — always with a cinematic, story-driven eye.',
  keywords: [
    'Cinematic Photography', 'Wedding Photography', 'Dark Knight Photography',
    'Editorial Portraits', 'Fine Art Photography', 'South India Photographer',
    'Tamil Nadu Wedding Photographer', 'Luxury Photography Studio'
  ],
  openGraph: {
    title: 'Dark Knight Photography | Cinematic Fine Art Studio',
    description: 'Fine art and commercial photography at the intersection of restraint and tension.',
    url: 'https://darkknightphotography.com/',
    siteName: 'Dark Knight Photography',
    locale: 'en_IN',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'PhotographyBusiness',
    name: 'Dark Knight Photography',
    description: 'Cinematic editorial, weddings, and luxury portraiture.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    telephone: '+919790845221',
    email: 'darkknightphotography24@gmail.com',
    url: 'https://darkknightphotography.com/',
    priceRange: '$$$$',
  };

  return (
    <html lang="en" className={`${bebasNeue.variable} ${cormorant.variable} ${spaceMono.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
          }
          window.addEventListener('load', function() {
            window.scrollTo(0, 0);
          });
          window.addEventListener('beforeunload', function() {
            window.scrollTo(0, 0);
          });
        ` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Grain />
        {children}
      </body>
    </html>
  );
}
