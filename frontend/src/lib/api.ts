import { CategorySummary, Product, ProductFiltersState, ProductsResponse } from '@/types/product';

export function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:4000';
}

export async function fetchProducts(
  filters: Partial<ProductFiltersState>,
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  const params = new URLSearchParams();

  if (filters.search?.trim()) {
    params.set('search', filters.search.trim());
  }
  if (filters.category && filters.category !== 'All') {
    params.set('category', filters.category);
  }
  if (filters.brand && filters.brand !== 'All') {
    params.set('brand', filters.brand);
  }
  if (typeof filters.minPrice === 'number' && filters.minPrice > 0) {
    params.set('minPrice', String(filters.minPrice));
  }
  if (typeof filters.maxPrice === 'number' && filters.maxPrice < 1000) {
    params.set('maxPrice', String(filters.maxPrice));
  }

  const queryString = params.toString();
  const url = `${getApiBaseUrl()}/api/products${queryString ? `?${queryString}` : ''}`;

  const response = await fetch(url, {
    signal,
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to load products (${response.status})`);
  }

  return response.json() as Promise<ProductsResponse>;
}

export async function fetchProductById(id: string): Promise<Product | null> {
  const url = `${getApiBaseUrl()}/api/products/${encodeURIComponent(id)}`;
  const response = await fetch(url, {
    cache: 'no-store',
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to load product (${response.status})`);
  }

  return response.json() as Promise<Product>;
}

export async function fetchCategories(): Promise<CategorySummary[]> {
  const url = `${getApiBaseUrl()}/api/categories`;
  const response = await fetch(url, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to load categories (${response.status})`);
  }

  const data = (await response.json()) as { categories: CategorySummary[] };
  return data.categories;
}

