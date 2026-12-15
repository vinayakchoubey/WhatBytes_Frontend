'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { ProductFiltersState } from '@/types/product';

const DEFAULT_MIN_PRICE = 0;
const DEFAULT_MAX_PRICE = 1000;

function parsePriceParam(
  priceParam: string | null,
  minParam: string | null,
  maxParam: string | null,
): { minPrice: number; maxPrice: number } {
  if (priceParam && priceParam.includes('-')) {
    const [rawMin, rawMax] = priceParam.split('-');
    const parsedMin = Number(rawMin);
    const parsedMax = Number(rawMax);
    if (Number.isFinite(parsedMin) && Number.isFinite(parsedMax)) {
      const safeMin = Math.max(DEFAULT_MIN_PRICE, Math.min(parsedMin, DEFAULT_MAX_PRICE - 10));
      const safeMax = Math.min(DEFAULT_MAX_PRICE, Math.max(parsedMax, safeMin + 10));
      return { minPrice: safeMin, maxPrice: safeMax };
    }
  }

  const parsedMin = minParam ? Number(minParam) : DEFAULT_MIN_PRICE;
  const parsedMax = maxParam ? Number(maxParam) : DEFAULT_MAX_PRICE;

  const safeMin = Number.isFinite(parsedMin)
    ? Math.max(DEFAULT_MIN_PRICE, Math.min(parsedMin, DEFAULT_MAX_PRICE - 10))
    : DEFAULT_MIN_PRICE;
  const safeMax = Number.isFinite(parsedMax)
    ? Math.min(DEFAULT_MAX_PRICE, Math.max(parsedMax, safeMin + 10))
    : DEFAULT_MAX_PRICE;

  return { minPrice: safeMin, maxPrice: safeMax };
}

export function useProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo<ProductFiltersState>(() => {
    const { minPrice, maxPrice } = parsePriceParam(
      searchParams.get('price'),
      searchParams.get('minPrice'),
      searchParams.get('maxPrice'),
    );

    return {
      search: searchParams.get('search') ?? '',
      category: searchParams.get('category') ?? 'All',
      brand: searchParams.get('brand') ?? 'All',
      minPrice,
      maxPrice,
    };
  }, [searchParams]);

  const updateParams = useCallback(
    (updater: (params: URLSearchParams) => void) => {
      const nextParams = new URLSearchParams(searchParams.toString());
      updater(nextParams);
      const qs = nextParams.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const setCategory = useCallback(
    (category: string) => {
      updateParams((params) => {
        if (!category || category.toLowerCase() === 'all') {
          params.delete('category');
        } else {
          params.set('category', category);
        }
      });
    },
    [updateParams],
  );

  const setBrand = useCallback(
    (brand: string) => {
      updateParams((params) => {
        if (!brand || brand.toLowerCase() === 'all') {
          params.delete('brand');
        } else {
          params.set('brand', brand);
        }
      });
    },
    [updateParams],
  );

  const setPriceRange = useCallback(
    (minPrice: number, maxPrice: number) => {
      updateParams((params) => {
        params.delete('minPrice');
        params.delete('maxPrice');
        if (minPrice <= DEFAULT_MIN_PRICE && maxPrice >= DEFAULT_MAX_PRICE) {
          params.delete('price');
        } else {
          params.set('price', `${minPrice}-${maxPrice}`);
        }
      });
    },
    [updateParams],
  );

  const clearFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const hasActiveFilters = useMemo(() => {
    return (
      filters.search.trim() !== '' ||
      filters.category.toLowerCase() !== 'all' ||
      filters.brand.toLowerCase() !== 'all' ||
      filters.minPrice > DEFAULT_MIN_PRICE ||
      filters.maxPrice < DEFAULT_MAX_PRICE
    );
  }, [filters]);

  return {
    filters,
    setCategory,
    setBrand,
    setPriceRange,
    clearFilters,
    hasActiveFilters,
  };
}
