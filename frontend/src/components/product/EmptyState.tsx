'use client';

import { motion } from 'framer-motion';
import { PackageSearch, RotateCcw } from 'lucide-react';
import { Magnetic } from '@/components/ui/Magnetic';

interface EmptyStateProps {
  onClearFilters: () => void;
  searchTerm?: string;
}

export function EmptyState({ onClearFilters, searchTerm }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-surface-card px-6 py-16 text-center shadow-soft"
    >
      <div className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-surface-subtle text-brand-primary">
        <PackageSearch className="h-11 w-11" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white shadow-soft"
        >
          0
        </span>
      </div>

      <h2 className="text-xl font-bold text-ink-heading">No products found</h2>
      <p className="mt-2 max-w-md text-sm text-ink-muted">
        {searchTerm
          ? `We couldn't find any products matching "${searchTerm}" with your selected filters.`
          : 'No products match the selected category, brand, and price range.'}
      </p>

      <div className="mt-6">
        <Magnetic strength={0.22} radius={70}>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onClearFilters}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-cta px-5 py-2.5 text-sm font-medium text-white shadow-soft hover:bg-brand-cta-hover hover:shadow-glow transition-all"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Clear filters
          </motion.button>
        </Magnetic>
      </div>
    </motion.div>
  );
}
