'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, ShoppingCart, Truck } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { ProductImageCarousel } from '@/components/product/ProductImageCarousel';
import { Magnetic } from '@/components/ui/Magnetic';
import { RatingStars } from '@/components/ui/RatingStars';
import { useToastStore } from '@/components/ui/ToastProvider';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import { Product } from '@/types/product';

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useToastStore((state) => state.showToast);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const decrement = () => setQuantity((prev) => Math.max(1, prev - 1));
  const increment = () => setQuantity((prev) => Math.min(product.stock, prev + 1));

  const handleAddToCart = () => {
    if (product.stock <= 0) return;
    addItem(product, quantity);
    setAdded(true);
    showToast(
      'Added to cart',
      `${quantity} × ${product.title} (${formatPrice(product.price * quantity)})`,
    );
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-cta-hover transition-colors rounded"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Product Listing
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-8 shadow-soft">
        <ProductImageCarousel images={product.images} title={product.title} />

        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
              {product.category}
            </span>
            <span className="inline-flex items-center rounded-full bg-surface-subtle px-3 py-1 text-xs font-medium text-ink-muted">
              {product.brand}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-heading">
            {product.title}
          </h1>

          <p className="mt-2 text-2xl font-bold text-ink-heading">
            {formatPrice(product.price)}
          </p>

          <RatingStars
            rating={product.rating}
            reviewsCount={product.reviewsCount}
            size="md"
            className="mt-2.5"
          />

          <p className="mt-5 text-sm sm:text-base leading-relaxed text-ink-muted">
            {product.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-border-subtle bg-surface-page p-4 text-sm">
            <div>
              <span className="block text-xs font-medium text-ink-muted">Category</span>
              <span className="mt-0.5 block font-semibold text-ink-heading">
                {product.category}
              </span>
            </div>
            <div>
              <span className="block text-xs font-medium text-ink-muted">Availability</span>
              <span className="mt-0.5 block font-semibold text-ink-heading">
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="inline-flex items-center justify-between rounded-lg border border-border-subtle bg-white px-2 py-1.5 shadow-soft sm:w-36">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={decrement}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="flex h-8 w-8 items-center justify-center rounded-md text-ink-heading hover:bg-surface-subtle disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="h-4 w-4" />
              </motion.button>
              <span
                aria-label={`Quantity ${quantity}`}
                className="px-3 text-sm font-bold text-ink-heading tabular-nums"
              >
                {quantity}
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={increment}
                disabled={quantity >= product.stock}
                aria-label="Increase quantity"
                className="flex h-8 w-8 items-center justify-center rounded-md text-ink-heading hover:bg-surface-subtle disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Plus className="h-4 w-4" />
              </motion.button>
            </div>

            <Magnetic className="flex-1" strength={0.2} radius={80} disabled={product.stock <= 0}>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-cta px-6 py-3 text-sm font-semibold text-white shadow-soft hover:bg-brand-cta-hover hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {added ? (
                    <motion.span
                      key="added"
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.75, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Added to Cart
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.85, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-2"
                    >
                      <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                      Add to Cart
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </Magnetic>
          </div>

          <div className="mt-6 pt-5 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-brand-primary shrink-0" aria-hidden="true" />
              <span>Free express shipping on orders over $75</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand-primary shrink-0" aria-hidden="true" />
              <span>30-day hassle-free returns &amp; warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section aria-label="Customer reviews" className="mt-8 rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-8 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-bold text-ink-heading">Customer Reviews</h2>
            <p className="text-sm text-ink-muted">
              {product.rating.toFixed(1)} average rating across {product.reviewsCount} verified reviews
            </p>
          </div>
          <RatingStars rating={product.rating} size="md" />
        </div>

        {product.reviews && product.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-xl border border-border-subtle bg-surface-page p-4"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm font-semibold text-ink-heading">
                    {review.author}
                  </span>
                  <span className="text-xs text-ink-muted">{review.date}</span>
                </div>
                <RatingStars rating={review.rating} className="mb-2" />
                <p className="text-sm text-ink-muted leading-relaxed">{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-muted">
            Rated {product.rating.toFixed(1)}/5 by {product.reviewsCount} customers.
          </p>
        )}
      </section>
    </main>
  );
}
