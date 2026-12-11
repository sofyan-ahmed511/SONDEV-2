import type { Metadata } from 'next';
import {
  Mogra,
  Pacifico,
  Plus_Jakarta_Sans,
  Alexandria,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/app-context';
import { IntroExperience } from '@/components/intro/intro-experience';
import { MegaNavbar } from '@/components/layout/mega-navbar';
import { Footer } from '@/components/layout/footer';
import { FloatingActions } from '@/components/ui/floating-actions';

const mogra = Mogra({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--font-mogra',
  display: 'swap',
});

const pacifico = Pacifico({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--font-pacifico',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-alexandria',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const baseUrl = process.env.APP_URL || 'https://sondev.digital';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'SONDEV — Build · Innovate · Grow | Elite Digital Engineering',
    template: '%s | SONDEV DIGITAL',
  },
  description:
    'SONDEV engineers high-performance digital experiences, bespoke web applications, mobile apps, and offshore dedicated engineering squads for modern enterprises worldwide.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Software Development Agency',
    'Custom Web Design',
    'Mobile Apps iOS Android',
    'Offshore Developers Egypt',
    'AI Systems & Automation',
    'E-Commerce Platforms',
    'SONDEV Digital Studio',
  ],
  authors: [{ name: 'SONDEV DIGITAL' }],
  creator: 'SONDEV DIGITAL',
  publisher: 'SONDEV DIGITAL',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'SONDEV — Build · Innovate · Grow | Elite Digital Engineering',
    description:
      'SONDEV engineers high-performance digital experiences, bespoke web applications, mobile apps, and offshore engineering teams.',
    type: 'website',
    url: '/',
    locale: 'en_US',
    siteName: 'SONDEV DIGITAL',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SONDEV — Build · Innovate · Grow | Elite Digital Engineering',
    description:
      'SONDEV engineers high-performance digital experiences, bespoke web applications, and conversion-focused architectures.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'SONDEV DIGITAL',
  description:
    'Elite software engineering studio and offshore development teams. Designing websites, iOS & Android apps, and custom enterprise architectures.',
  url: baseUrl,
  telephone: '+201080182554',
  priceRange: '$$$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Arcade Chambers, 8 Kings Road',
    addressLocality: 'Bristol',
    postalCode: 'BS8 4AB',
    addressCountry: 'GB',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 51.4545,
    longitude: -2.5879,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '08:00',
    closes: '20:00',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`light ${mogra.variable} ${pacifico.variable} ${jakarta.variable} ${alexandria.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(window.location.pathname==='/'&&!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){document.documentElement.setAttribute('data-intro','pending');setTimeout(function(){document.documentElement.removeAttribute('data-intro');},4200);}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-screen flex flex-col antialiased selection:bg-[#0066FF] selection:text-white"
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#0066FF] focus:text-white focus:font-bold focus:text-sm focus:shadow-xl"
        >
          Skip to main content
        </a>
        <AppProvider>
          <IntroExperience />
          <MegaNavbar />
          <main id="main-content" className="flex-1 relative">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </AppProvider>
      </body>
    </html>
  );
}
