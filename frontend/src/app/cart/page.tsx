'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { CartItemRow } from '@/components/cart/CartItemRow';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { Magnetic } from '@/components/ui/Magnetic';
import { useToastStore } from '@/components/ui/ToastProvider';
import { useHydrated } from '@/hooks/useHydrated';
import { useCartStore } from '@/store/useCartStore';

export default function CartPage() {
  const hydrated = useHydrated();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const showToast = useToastStore((state) => state.showToast);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleRemove = (productId: string, title: string) => {
    removeItem(productId);
    showToast('Removed from cart', title);
  };

  if (!hydrated) {
    return (
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="h-8 w-44 rounded bg-surface-subtle shimmer-overlay mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-32 rounded-xl bg-surface-subtle shimmer-overlay" />
            <div className="h-32 rounded-xl bg-surface-subtle shimmer-overlay" />
          </div>
          <div className="h-72 rounded-2xl bg-surface-subtle shimmer-overlay" />
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:text-brand-cta-hover mb-2 rounded"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Storefront
          </Link>
          <h1 className="text-[26px] font-bold tracking-tight text-ink-heading">
            Shopping Cart
          </h1>
        </div>

        {items.length > 0 && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-card px-3.5 py-2 text-xs font-semibold text-ink-muted hover:text-red-600 hover:border-red-200 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear Cart
          </motion.button>
        )}
      </div>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-border-subtle bg-surface-card px-6 py-16 text-center shadow-soft"
        >
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-surface-subtle text-brand-primary">
            <ShoppingBag className="h-10 w-10" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-ink-heading">Your cart is empty</h2>
          <p className="mt-2 max-w-md mx-auto text-sm text-ink-muted">
            Looks like you haven&apos;t added any items yet. Explore our latest electronics, clothing, and home essentials.
          </p>
          <div className="mt-6">
            <Magnetic strength={0.22} radius={75}>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-lg bg-brand-cta px-6 py-2.5 text-sm font-semibold text-white shadow-soft hover:bg-brand-cta-hover hover:shadow-glow transition-all"
              >
                Explore Products
              </Link>
            </Magnetic>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <CartItemRow
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={(id) => handleRemove(id, item.product.title)}
                />
              ))}
            </AnimatePresence>
          </div>

          <OrderSummary
            subtotal={subtotal}
            itemCount={totalItems}
            onCheckoutComplete={clearCart}
          />
        </div>
      )}
    </main>
  );
}
