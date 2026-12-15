'use client';

import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import Link from 'next/link';
import { Magnetic } from '@/components/ui/Magnetic';

const FILTER_LINKS = [
  { label: 'All', href: '/' },
  { label: 'Electronics', href: '/?category=Electronics' },
  { label: 'Clothing', href: '/?category=Clothing' },
  { label: 'Home', href: '/?category=Home' },
];

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
];

export function Footer() {
  return (
    <footer className="w-full bg-brand-footer text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Filters</h2>
            <ul className="flex flex-wrap sm:flex-col gap-x-5 gap-y-2">
              {FILTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group relative inline-block text-sm text-blue-100/85 hover:text-white transition-colors py-0.5 rounded focus-visible:ring-white focus-visible:ring-offset-brand-footer"
                  >
                    {link.label}
                    <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white transition-transform duration-200 group-hover:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-4">About Us</h2>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="group relative inline-block text-sm text-blue-100/85 hover:text-white transition-colors py-0.5 rounded focus-visible:ring-white focus-visible:ring-offset-brand-footer"
                >
                  About Us
                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white transition-transform duration-200 group-hover:scale-x-100" />
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="group relative inline-block text-sm text-blue-100/85 hover:text-white transition-colors py-0.5 rounded focus-visible:ring-white focus-visible:ring-offset-brand-footer"
                >
                  Contact &amp; Orders
                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white transition-transform duration-200 group-hover:scale-x-100" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Follow Us</h2>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <Magnetic key={label} strength={0.35} radius={50}>
                  <motion.a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    whileTap={{ scale: 0.92 }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-circle text-brand-ice hover:bg-brand-cta shadow-soft hover:shadow-glow transition-all focus-visible:ring-white focus-visible:ring-offset-brand-footer"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </motion.a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-sm text-blue-100/80">
          © 2024 WhatBytes. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
