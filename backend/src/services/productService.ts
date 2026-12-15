import rawProducts from '../data/products.json';
import { CategorySummary, Product, ProductFiltersQuery } from '../types/product';

const products: Product[] = rawProducts as Product[];

export function getFilteredProducts(filters: ProductFiltersQuery): {
  products: Product[];
  total: number;
  brands: string[];
  priceRange: { min: number; max: number };
} {
  const searchTerm = filters.search?.trim().toLowerCase() ?? '';
  const category = filters.category?.trim().toLowerCase() ?? '';
  const brand = filters.brand?.trim().toLowerCase() ?? '';
  const minPrice =
    filters.minPrice !== undefined && !Number.isNaN(filters.minPrice)
      ? filters.minPrice
      : undefined;
  const maxPrice =
    filters.maxPrice !== undefined && !Number.isNaN(filters.maxPrice)
      ? filters.maxPrice
      : undefined;

  const filtered = products.filter((product) => {
    if (category && category !== 'all' && product.category.toLowerCase() !== category) {
      return false;
    }

    if (brand && brand !== 'all' && product.brand.toLowerCase() !== brand) {
      return false;
    }

    if (minPrice !== undefined && product.price < minPrice) {
      return false;
    }

    if (maxPrice !== undefined && product.price > maxPrice) {
      return false;
    }

    if (searchTerm) {
      const searchable =
        `${product.title} ${product.description} ${product.category} ${product.brand}`.toLowerCase();
      if (!searchable.includes(searchTerm)) {
        return false;
      }
    }

    return true;
  });

  const brands = Array.from(new Set(products.map((product) => product.brand))).sort();
  const prices = products.map((product) => product.price);

  return {
    products: filtered,
    total: filtered.length,
    brands,
    priceRange: {
      min: prices.length > 0 ? Math.min(...prices) : 0,
      max: prices.length > 0 ? Math.max(...prices) : 1000,
    },
  };
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getCategories(): CategorySummary[] {
  const counts = new Map<string, number>();

  for (const product of products) {
    counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
