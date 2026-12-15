import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/product/ProductDetailClient';
import { fetchProductById } from '@/lib/api';

interface ProductPageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  try {
    const product = await fetchProductById(params.id);
    if (!product) {
      return {
        title: 'Product Not Found',
        description: 'The requested product could not be found.',
      };
    }

    return {
      title: `${product.title} — $${product.price}`,
      description: product.description,
      openGraph: {
        title: `${product.title} | WhatBytes Store`,
        description: product.description,
        images: product.images[0] ? [product.images[0]] : undefined,
      },
    };
  } catch {
    return {
      title: 'Product Details',
      description: 'View product details and specifications at WhatBytes Store.',
    };
  }
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  let product = null;
  let loadError = false;

  try {
    product = await fetchProductById(params.id);
  } catch {
    loadError = true;
  }

  if (loadError) {
    return (
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="rounded-2xl border border-border-subtle bg-surface-card p-8 shadow-soft">
          <h1 className="text-xl font-bold text-ink-heading">Unable to load product</h1>
          <p className="mt-2 text-sm text-ink-muted">
            The product API could not be reached. Please make sure the backend server is running.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-brand-cta px-5 py-2.5 text-sm font-medium text-white shadow-soft hover:bg-brand-cta-hover transition-colors"
          >
            Back to Storefront
          </Link>
        </div>
      </main>
    );
  }

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
