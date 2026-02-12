import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import site from '@/content/site.json';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AnalyticsPlaceholder } from '@/components/analytics';

const baseUrl = 'https://krisraves.com';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${site.name} | Stand-Up Comedy`,
    template: `%s | ${site.name}`
  },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    images: ['/images/og/og-default.svg'],
    url: baseUrl,
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AnalyticsPlaceholder />
        <Header />
        <main className="container-shell min-h-[70vh] py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
