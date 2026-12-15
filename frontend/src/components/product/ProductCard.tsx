'use client';

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Check, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { memo, useEffect, useState } from 'react';
import { Magnetic } from '@/components/ui/Magnetic';
import { RatingStars } from '@/components/ui/RatingStars';
import { useToastStore } from '@/components/ui/ToastProvider';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  index: number;
}

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      delay: Math.min(index * 0.04, 0.28),
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.18 },
  },
};

export const ProductCard = memo(function ProductCard({ product, index }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useToastStore((state) => state.showToast);
  const prefersReducedMotion = useReducedMotion();

  const [added, setAdded] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const springRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || isTouch) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width - 0.5;
    const yPct = (event.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-yPct * 5);
    rotateY.set(xPct * 5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const handleAddToCart = () => {
    if (product.stock <= 0) return;
    addItem(product, 1);
    setAdded(true);
    showToast('Added to cart', `${product.title} — ${formatPrice(product.price)}`);
    setTimeout(() => setAdded(false), 1300);
  };

  const coverImage = product.images[0] ?? '/images/products/smartphone-1.svg';

  return (
    <motion.article
      layout
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion || isTouch
          ? undefined
          : {
              rotateX: springRotateX,
              rotateY: springRotateY,
              transformPerspective: 900,
            }
      }
      className="group relative flex flex-col rounded-xl border border-border-subtle bg-surface-card p-4 shadow-soft hover:shadow-lifted transition-shadow duration-200"
    >
      <Link
        href={`/product/${product.id}`}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-white mb-3.5 block"
        aria-label={`View details for ${product.title}`}
      >
        <Image
          src={coverImage}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-105"
          priority={index < 3}
        />
      </Link>

      <div className="flex flex-col flex-1">
        <Link
          href={`/product/${product.id}`}
          className="text-[15px] font-semibold text-ink-body leading-snug line-clamp-1 group-hover:text-brand-cta transition-colors rounded"
        >
          {product.title}
        </Link>

        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="text-base font-bold text-ink-heading">
            {formatPrice(product.price)}
          </span>
          <span className="text-[11px] font-medium text-ink-muted">{product.brand}</span>
        </div>

        <RatingStars
          rating={product.rating}
          reviewsCount={product.reviewsCount}
          className="mt-1.5 mb-3.5"
        />

        <div className="mt-auto">
          <Magnetic className="w-full" strength={0.18} radius={70} disabled={product.stock <= 0}>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              aria-label={`Add ${product.title} to cart`}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-cta px-4 py-2.5 text-sm font-medium text-white shadow-soft hover:bg-brand-cta-hover hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span
                    key="added"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Added
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </Magnetic>
        </div>
      </div>
    </motion.article>
  );
});
