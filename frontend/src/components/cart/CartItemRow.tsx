'use client';

import { motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';
import { CartItem } from '@/store/useCartStore';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export function CartItemRow({ item, onUpdateQuantity, onRemove }: CartItemRowProps) {
  const { product, quantity } = item;
  const coverImage = product.images[0] ?? '/images/products/smartphone-1.svg';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -24, scale: 0.97 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-border-subtle bg-surface-card p-4 shadow-soft"
    >
      <Link
        href={`/product/${product.id}`}
        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-border-subtle bg-white self-start sm:self-center"
      >
        <Image
          src={coverImage}
          alt={product.title}
          fill
          unoptimized={coverImage.endsWith('.svg')}
          sizes="96px"
          className="object-contain p-2"
        />
      </Link>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/product/${product.id}`}
              className="text-base font-semibold text-ink-heading hover:text-brand-cta transition-colors line-clamp-1 rounded"
            >
              {product.title}
            </Link>
            <p className="text-xs text-ink-muted mt-0.5">
              {product.category} · {product.brand}
            </p>
          </div>
          <span className="text-base font-bold text-ink-heading tabular-nums">
            {formatPrice(product.price * quantity)}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center rounded-lg border border-border-subtle bg-surface-page p-0.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              aria-label={`Decrease quantity of ${product.title}`}
              className="flex h-8 w-8 items-center justify-center rounded-md text-ink-heading hover:bg-white transition-colors"
            >
              <Minus className="h-3.5 w-3.5" />
            </motion.button>
            <span
              aria-label={`Quantity ${quantity}`}
              className="w-9 text-center text-sm font-semibold text-ink-heading tabular-nums"
            >
              {quantity}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              disabled={quantity >= product.stock}
              aria-label={`Increase quantity of ${product.title}`}
              className="flex h-8 w-8 items-center justify-center rounded-md text-ink-heading hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
            </motion.button>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-ink-muted">{formatPrice(product.price)} each</span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => onRemove(product.id)}
              aria-label={`Remove ${product.title} from cart`}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Remove
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
