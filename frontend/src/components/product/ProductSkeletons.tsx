export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      aria-label="Loading products"
      role="status"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="rounded-xl border border-border-subtle bg-surface-card p-4 shadow-soft"
        >
          <div className="aspect-[4/3] w-full rounded-lg bg-surface-subtle shimmer-overlay mb-3.5" />
          <div className="h-4 w-3/4 rounded bg-surface-subtle shimmer-overlay" />
          <div className="mt-2 flex items-center justify-between">
            <div className="h-5 w-16 rounded bg-surface-subtle shimmer-overlay" />
            <div className="h-3.5 w-14 rounded bg-surface-subtle shimmer-overlay" />
          </div>
          <div className="mt-2.5 h-3.5 w-28 rounded bg-surface-subtle shimmer-overlay mb-4" />
          <div className="h-10 w-full rounded-lg bg-surface-subtle shimmer-overlay" />
        </div>
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      aria-label="Loading product details"
      role="status"
    >
      <div className="h-4 w-32 rounded bg-surface-subtle shimmer-overlay mb-6" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-8 shadow-soft">
        <div>
          <div className="aspect-square w-full rounded-xl bg-surface-subtle shimmer-overlay" />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[4/3] rounded-lg bg-surface-subtle shimmer-overlay"
              />
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="h-6 w-24 rounded-full bg-surface-subtle shimmer-overlay" />
          <div className="h-8 w-3/4 rounded bg-surface-subtle shimmer-overlay" />
          <div className="h-7 w-24 rounded bg-surface-subtle shimmer-overlay" />
          <div className="h-4 w-36 rounded bg-surface-subtle shimmer-overlay" />
          <div className="space-y-2 pt-2">
            <div className="h-4 w-full rounded bg-surface-subtle shimmer-overlay" />
            <div className="h-4 w-5/6 rounded bg-surface-subtle shimmer-overlay" />
            <div className="h-4 w-2/3 rounded bg-surface-subtle shimmer-overlay" />
          </div>
          <div className="h-12 w-full rounded-lg bg-surface-subtle shimmer-overlay pt-4" />
        </div>
      </div>
    </div>
  );
}
