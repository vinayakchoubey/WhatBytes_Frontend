import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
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
        {children}
      </body>
    </html>
  );
}
