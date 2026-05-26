
import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: {
    default: 'Rudram | Data, Web & App Solutions — Perth, Australia',
    template: '%s | Rudram',
  },
  description: 'Rudram is a Perth-based Australian technology company delivering data solutions, web design & development, and custom mobile apps & software. Fixed prices, Australian-owned, results guaranteed.',
  keywords: [
    'data solutions Perth', 'web development Perth', 'app development Perth',
    'custom software Perth', 'CRM development Australia', 'website design Perth',
    'data analytics Perth', 'Australian web developer', 'mobile app developer Australia',
    'Rudram Data Solutions', 'Perth IT company', 'web design Western Australia'
  ],
  authors: [{ name: 'Rudram Data Solutions', url: 'https://rudramdata.com' }],
  creator: 'Rudram Data Solutions',
  publisher: 'Rudram Data Solutions',
  metadataBase: new URL('https://rudramdata.com'),
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: 'https://rudramdata.com',
    siteName: 'Rudram',
    title: 'Rudram | Data, Web & App Solutions — Perth, Australia',
    description: 'Perth-based technology company delivering data solutions, custom websites, mobile apps, and business software. Fixed prices, Australian-owned.',
    images: [{ url: '/images/logo.png', width: 512, height: 512, alt: 'Rudram Logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rudram | Data, Web & App Solutions — Perth, Australia',
    description: 'Perth-based technology company. Data solutions, web development, mobile apps & custom software. Australian-owned, fixed pricing.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://rudramdata.com/#business",
  "name": "Rudram Data Solutions",
  "alternateName": "Rudram IT Solutions",
  "url": "https://rudramdata.com",
  "logo": "https://rudramdata.com/images/logo.png",
  "image": "https://rudramdata.com/images/logo.png",
  "description": "Perth-based Australian technology company delivering data solutions, web design & development, custom mobile apps and bespoke business software. Fixed prices, Australian-owned, results guaranteed.",
  "telephone": "+61892884503",
  "email": "hello@rudramdata.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Level 28, 140 St George's Terrace",
    "addressLocality": "Perth",
    "addressRegion": "WA",
    "postalCode": "6000",
    "addressCountry": "AU"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -31.9535,
    "longitude": 115.8579
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "09:00",
      "closes": "18:00"
    }
  ],
  "priceRange": "$$",
  "currenciesAccepted": "AUD",
  "paymentAccepted": "Cash, Credit Card, Bank Transfer",
  "areaServed": [
    { "@type": "City", "name": "Perth", "sameAs": "https://en.wikipedia.org/wiki/Perth,_Western_Australia" },
    { "@type": "City", "name": "Sydney" },
    { "@type": "City", "name": "Melbourne" },
    { "@type": "City", "name": "Brisbane" },
    { "@type": "City", "name": "Adelaide" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Technology Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Web Design & Development",
          "url": "https://rudramdata.com/services/web-development",
          "description": "Custom website design and development for Australian businesses. From $1,499."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Mobile App & Software Development",
          "url": "https://rudramdata.com/services/app-development",
          "description": "iOS, Android and custom business software development. From $14,999."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Data Solutions & Analytics",
          "url": "https://rudramdata.com/services",
          "description": "Data health checks, business intelligence dashboards and data strategy."
        }
      }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          spaceGrotesk.variable
        )}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
