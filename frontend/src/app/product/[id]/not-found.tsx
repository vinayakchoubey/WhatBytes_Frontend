'use client';

import { motion } from 'framer-motion';
import { PackageX } from 'lucide-react';
import Link from 'next/link';
import { Magnetic } from '@/components/ui/Magnetic';

export default function ProductNotFound() {
  return (
    <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full rounded-2xl border border-border-subtle bg-surface-card p-10 text-center shadow-soft"
      >
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-surface-subtle text-brand-primary">
          <PackageX className="h-10 w-10" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold text-ink-heading">Product Not Found</h1>
        <p className="mt-2 text-sm text-ink-muted">
          The item you&apos;re looking for doesn&apos;t exist or may have been removed from our
          catalog.
        </p>
        <div className="mt-6">
          <Magnetic strength={0.2} radius={70}>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg bg-brand-cta px-5 py-2.5 text-sm font-semibold text-white shadow-soft hover:bg-brand-cta-hover hover:shadow-glow transition-all"
            >
              Browse All Products
            </Link>
          </Magnetic>
        </div>
      </motion.div>
    </main>
  );
}
