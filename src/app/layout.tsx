import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import { QueryProvider } from '@/lib/query-provider';

import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'BookMe.Ph - Find Trusted Service Providers',
  description:
    'Connect with verified professionals for babysitting, beauty services, home cleaning, pet care, tutoring, and more. Book services instantly with secure payments.',
  keywords: [
    'service booking',
    'babysitting',
    'beauty services',
    'home cleaning',
    'pet care',
    'tutoring',
    'service providers',
  ],
  authors: [{ name: 'BookMe.Ph Team' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  openGraph: {
    title: 'BookMe.Ph - Find Trusted Service Providers',
    description:
      'Connect with verified professionals for all your service needs',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
