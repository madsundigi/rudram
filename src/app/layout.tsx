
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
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
