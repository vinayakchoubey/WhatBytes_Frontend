'use client';

import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw, SlidersHorizontal, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { MobileFilterDrawer } from '@/components/layout/MobileFilterDrawer';
import { EmptyState } from '@/components/product/EmptyState';
import { FilterSidebar } from '@/components/product/FilterSidebar';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductGridSkeleton } from '@/components/product/ProductSkeletons';
import { useDebounce } from '@/hooks/useDebounce';
import { useProductFilters } from '@/hooks/useProductFilters';
import { fetchCategories, fetchProducts } from '@/lib/api';
import { Product } from '@/types/product';

const DEFAULT_CATEGORIES = ['Electronics', 'Clothing', 'Home'];
const DEFAULT_BRANDS = [
  'AeroWear',
  'ApexTech',
  'LumixPro',
  'NordicLiving',
  'RayCraft',
  'SonicWave',
  'StridePro',
  'UrbanCraft',
];

export function ProductListingClient() {
  const {
    filters,
    setCategory,
    setBrand,
    setPriceRange,
    clearFilters,
    hasActiveFilters,
  } = useProductFilters();

  const [draftPrice, setDraftPrice] = useState<[number, number]>([
    filters.minPrice,
    filters.maxPrice,
  ]);
  const debouncedPrice = useDebounce(draftPrice, 150);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>(DEFAULT_CATEGORIES);
  const [brands, setBrands] = useState<string[]>(DEFAULT_BRANDS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  // Sync draft price when URL changes externally (e.g. Clear filters or shared link)
  useEffect(() => {
    setDraftPrice([filters.minPrice, filters.maxPrice]);
  }, [filters.minPrice, filters.maxPrice]);

  // Push debounced slider changes to URL
  useEffect(() => {
    if (debouncedPrice[0] !== filters.minPrice || debouncedPrice[1] !== filters.maxPrice) {
      setPriceRange(debouncedPrice[0], debouncedPrice[1]);
    }
  }, [debouncedPrice, filters.maxPrice, filters.minPrice, setPriceRange]);

  // Fetch category metadata once
  useEffect(() => {
    fetchCategories()
      .then((list) => {
        if (list.length > 0) {
          setCategories(list.map((item) => item.name));
        }
      })
      .catch(() => {
        // Fallback categories remain active if metadata call fails
      });
  }, []);

  // Fetch filtered products whenever URL filter state changes
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchProducts(filters, controller.signal)
      .then((data) => {
        setProducts(data.products);
        if (data.brands.length > 0) {
          setBrands(data.brands);
        }
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const message = err instanceof Error ? err.message : 'Unable to fetch products';
        setError(message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [filters, reloadKey]);

  const handlePriceChange = useCallback((minVal: number, maxVal: number) => {
    setDraftPrice([minVal, maxVal]);
  }, []);

  const effectiveFilters = {
    ...filters,
    minPrice: draftPrice[0],
    maxPrice: draftPrice[1],
  };

  const sidebarContent = (
    <FilterSidebar
      filters={effectiveFilters}
      categories={categories}
      brands={brands}
      onCategoryChange={(cat) => {
        setCategory(cat);
        setMobileFiltersOpen(false);
      }}
      onBrandChange={(brand) => {
        setBrand(brand);
        setMobileFiltersOpen(false);
      }}
      onPriceChange={handlePriceChange}
      onClearFilters={() => {
        clearFilters();
        setMobileFiltersOpen(false);
      }}
      hasActiveFilters={hasActiveFilters}
    />
  );

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row items-start gap-8">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-64 shrink-0">{sidebarContent}</div>

        {/* Mobile Drawer */}
        <MobileFilterDrawer
          open={mobileFiltersOpen}
          onClose={() => setMobileFiltersOpen(false)}
        >
          {sidebarContent}
        </MobileFilterDrawer>

        {/* Product Grid Area */}
        <section aria-label="Product results" className="flex-1 min-w-0 w-full">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-baseline gap-3">
              <h1 className="text-[26px] font-bold tracking-tight text-ink-heading">
                Product Listing
              </h1>
              {!loading && !error && (
                <span className="text-sm font-medium text-ink-muted">
                  ({products.length} {products.length === 1 ? 'item' : 'items'})
                </span>
              )}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface-card px-3.5 py-2 text-sm font-semibold text-ink-heading shadow-soft hover:bg-surface-subtle transition-colors"
            >
              <SlidersHorizontal className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              Filters
            </motion.button>
          </div>

          {/* Active filter pills */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-5">
              {filters.category !== 'All' && (
                <button
                  type="button"
                  onClick={() => setCategory('All')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary hover:bg-brand-primary/15 transition-colors"
                >
                  Category: {filters.category}
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              {filters.brand !== 'All' && (
                <button
                  type="button"
                  onClick={() => setBrand('All')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary hover:bg-brand-primary/15 transition-colors"
                >
                  Brand: {filters.brand}
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              {(filters.minPrice > 0 || filters.maxPrice < 1000) && (
                <button
                  type="button"
                  onClick={() => setPriceRange(0, 1000)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary hover:bg-brand-primary/15 transition-colors"
                >
                  Price: ${filters.minPrice}–${filters.maxPrice}
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              {filters.search.trim() !== '' && (
                <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-ink-body">
                  Search: &ldquo;{filters.search.trim()}&rdquo;
                </span>
              )}
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold text-brand-cta hover:underline ml-1"
              >
                Clear all
              </button>
            </div>
          )}

          {loading ? (
            <ProductGridSkeleton count={6} />
          ) : error ? (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-soft"
            >
              <AlertCircle
                className="mx-auto h-10 w-10 text-red-500 mb-3"
                aria-hidden="true"
              />
              <h2 className="text-lg font-bold text-ink-heading">
                Couldn&apos;t load products
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">{error}</p>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setReloadKey((k) => k + 1)}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-cta px-4 py-2 text-sm font-medium text-white shadow-soft hover:bg-brand-cta-hover transition-colors"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Try again
              </motion.button>
            </div>
          ) : products.length === 0 ? (
            <EmptyState onClearFilters={clearFilters} searchTerm={filters.search} />
          ) : (
            <ProductGrid products={products} />
          )}
        </section>
      </div>
    </main>
  );
}
