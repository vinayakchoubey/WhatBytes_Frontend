import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MotionProvider } from '@/components/ui/MotionProvider';
import { ToastContainer } from '@/components/ui/ToastProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'WhatBytes Store — Modern Tech, Apparel & Home Essentials',
    template: '%s | WhatBytes Store',
  },
  description:
    'Explore curated electronics, clothing, and home essentials with instant search, multi-filter discovery, and seamless cart checkout.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col font-sans bg-surface-page text-ink-body">
        <MotionProvider>
          <Header />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
          <ToastContainer />
        </MotionProvider>
      </body>
    </html>
  );
}
