import { Suspense } from 'react';
import { ProductListingClient } from '@/components/product/ProductListingClient';
import { ProductGridSkeleton } from '@/components/product/ProductSkeletons';

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="hidden lg:block w-64 h-96 rounded-xl bg-surface-subtle shimmer-overlay shrink-0" />
            <div className="flex-1">
              <div className="h-8 w-48 rounded bg-surface-subtle shimmer-overlay mb-5" />
              <ProductGridSkeleton count={6} />
            </div>
          </div>
        </main>
      }
    >
      <ProductListingClient />
    </Suspense>
  );
}
