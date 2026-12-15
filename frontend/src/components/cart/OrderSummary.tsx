'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { Magnetic } from '@/components/ui/Magnetic';
import { useToastStore } from '@/components/ui/ToastProvider';
import { formatPrice } from '@/lib/utils';

interface OrderSummaryProps {
  subtotal: number;
  itemCount: number;
  onCheckoutComplete: () => void;
}

const TAX_RATE = 0.08;

export function OrderSummary({
  subtotal,
  itemCount,
  onCheckoutComplete,
}: OrderSummaryProps) {
  const showToast = useToastStore((state) => state.showToast);

  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 9;
  const tax = Number((subtotal * TAX_RATE).toFixed(2));
  const total = Number((subtotal + tax + shipping).toFixed(2));

  const handleCheckout = () => {
    showToast(
      'Order placed!',
      `Thank you — your ${itemCount}-item order (${formatPrice(total)}) is confirmed.`,
    );
    onCheckoutComplete();
  };

  return (
    <aside
      aria-label="Order summary"
      className="rounded-2xl border border-border-subtle bg-surface-card p-6 shadow-soft sticky top-24"
    >
      <h2 className="text-lg font-bold text-ink-heading mb-4">Order Summary</h2>

      <dl className="space-y-3 text-sm">
        <div className="flex items-center justify-between text-ink-muted">
          <dt>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</dt>
          <dd className="font-semibold text-ink-heading tabular-nums">
            {formatPrice(subtotal)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-ink-muted">
          <dt>Shipping</dt>
          <dd className="font-semibold text-ink-heading tabular-nums">
            {shipping === 0 ? 'Free' : formatPrice(shipping)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-ink-muted">
          <dt>Estimated Tax (8%)</dt>
          <dd className="font-semibold text-ink-heading tabular-nums">{formatPrice(tax)}</dd>
        </div>

        <div className="pt-3 border-t border-border-subtle flex items-center justify-between">
          <dt className="text-base font-bold text-ink-heading">Total</dt>
          <dd className="text-xl font-bold text-ink-heading tabular-nums">
            {formatPrice(total)}
          </dd>
        </div>
      </dl>

      <div className="mt-6">
        <Magnetic className="w-full" strength={0.2} radius={75}>
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={handleCheckout}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-cta px-5 py-3 text-sm font-semibold text-white shadow-soft hover:bg-brand-cta-hover hover:shadow-glow transition-all"
          >
            Checkout
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </Magnetic>
      </div>

      <Link
        href="/"
        className="mt-3 block text-center text-xs font-semibold text-brand-primary hover:underline py-1"
      >
        Continue Shopping
      </Link>

      <div className="mt-5 pt-4 border-t border-border-subtle flex items-center gap-2 text-xs text-ink-muted">
        <ShieldCheck className="h-4 w-4 text-brand-primary shrink-0" aria-hidden="true" />
        <span>Encrypted checkout · Free returns within 30 days</span>
      </div>
    </aside>
  );
}
