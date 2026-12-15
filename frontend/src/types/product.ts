export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  category: 'Electronics' | 'Clothing' | 'Home';
  brand: string;
  rating: number;
  reviewsCount: number;
  images: string[];
  stock: number;
  reviews?: ProductReview[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  brands: string[];
  priceRange: {
    min: number;
    max: number;
  };
}

export interface CategorySummary {
  name: string;
  count: number;
}

export interface ProductFiltersState {
  search: string;
  category: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
}

