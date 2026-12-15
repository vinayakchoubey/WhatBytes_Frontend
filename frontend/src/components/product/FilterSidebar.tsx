'use client';

import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { PriceRangeSlider } from '@/components/product/PriceRangeSlider';
import { cn } from '@/lib/utils';
import { ProductFiltersState } from '@/types/product';

interface FilterSidebarProps {
  filters: ProductFiltersState;
  categories: string[];
  brands: string[];
  onCategoryChange: (category: string) => void;
  onBrandChange: (brand: string) => void;
  onPriceChange: (minPrice: number, maxPrice: number) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

export function FilterSidebar({
  filters,
  categories,
  brands,
  onCategoryChange,
  onBrandChange,
  onPriceChange,
  onClearFilters,
  hasActiveFilters,
}: FilterSidebarProps) {
  const categoryOptions = ['All', ...categories];
  const brandOptions = ['All', ...brands];

  return (
    <aside aria-label="Product filters" className="w-full space-y-5">
      {/* Primary Royal-Blue Filters Card (Category + Dual-Handle Price) */}
      <div className="rounded-xl bg-brand-primary p-5 text-white shadow-medium">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold tracking-tight">Filters</h2>
          {hasActiveFilters && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={onClearFilters}
              className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-1 text-xs font-medium text-white hover:bg-white/25 transition-colors focus-visible:ring-white focus-visible:ring-offset-brand-primary"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </motion.button>
          )}
        </div>

        <fieldset className="mb-6">
          <legend className="text-sm font-semibold text-white/95 mb-2.5">Category</legend>
          <div className="space-y-2">
            {categoryOptions.map((category) => {
              const selected =
                filters.category.toLowerCase() === category.toLowerCase();
              return (
                <label
                  key={category}
                  className="flex items-center gap-2.5 cursor-pointer group py-0.5"
                >
                  <input
                    type="radio"
                    name="category-filter"
                    value={category}
                    checked={selected}
                    onChange={() => onCategoryChange(category)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex h-4 w-4 items-center justify-center rounded-full border transition-all',
                      selected
                        ? 'border-white bg-white/15 ring-2 ring-white/40'
                        : 'border-white/55 group-hover:border-white',
                    )}
                  >
                    {selected && <span className="h-2 w-2 rounded-full bg-white" />}
                  </span>
                  <span
                    className={cn(
                      'text-sm transition-colors',
                      selected
                        ? 'font-semibold text-white'
                        : 'text-white/85 group-hover:text-white',
                    )}
                  >
                    {category}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <span className="block text-sm font-semibold text-white/95 mb-2">Price</span>
          <PriceRangeSlider
            min={0}
            max={1000}
            step={10}
            minValue={filters.minPrice}
            maxValue={filters.maxPrice}
            onChange={onPriceChange}
            variant="onBlue"
          />
        </div>
      </div>

      {/* Secondary White Card (Brand + Max Price Input) */}
      <div className="rounded-xl border border-border-subtle bg-surface-card p-5 shadow-soft">
        <fieldset className="mb-5">
          <legend className="text-base font-bold text-ink-heading mb-3">Brand</legend>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {brandOptions.map((brand) => {
              const selected = filters.brand.toLowerCase() === brand.toLowerCase();
              return (
                <label
                  key={brand}
                  className="flex items-center gap-2.5 cursor-pointer group py-0.5"
                >
                  <input
                    type="radio"
                    name="brand-filter"
                    value={brand}
                    checked={selected}
                    onChange={() => onBrandChange(brand)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex h-4 w-4 items-center justify-center rounded-full border transition-all',
                      selected
                        ? 'border-brand-cta bg-brand-cta'
                        : 'border-slate-300 bg-white group-hover:border-brand-cta',
                    )}
                  >
                    {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </span>
                  <span
                    className={cn(
                      'text-sm transition-colors',
                      selected
                        ? 'font-semibold text-ink-heading'
                        : 'text-ink-body group-hover:text-brand-cta',
                    )}
                  >
                    {brand}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="max-price-input"
            className="block text-sm font-bold text-ink-heading mb-2"
          >
            Max Price
          </label>
          <div className="relative">
            <span
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-muted"
              aria-hidden="true"
            >
              $
            </span>
            <input
              id="max-price-input"
              type="number"
              min={filters.minPrice + 10}
              max={1000}
              step={10}
              value={filters.maxPrice}
              onChange={(event) => {
                const raw = Number(event.target.value);
                if (Number.isNaN(raw)) return;
                const clamped = Math.min(1000, Math.max(filters.minPrice + 10, raw));
                onPriceChange(filters.minPrice, clamped);
              }}
              className="w-full rounded-lg border border-border-subtle bg-white py-2 pl-7 pr-3 text-sm font-medium text-ink-heading shadow-sm focus:border-brand-cta focus:outline-none focus:ring-2 focus:ring-brand-cta/20"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
