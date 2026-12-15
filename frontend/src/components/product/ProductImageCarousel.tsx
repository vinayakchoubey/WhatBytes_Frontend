'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface ProductImageCarouselProps {
  images: string[];
  title: string;
}

export function ProductImageCarousel({ images, title }: ProductImageCarouselProps) {
  const safeImages = images.length > 0 ? images : ['/images/products/smartphone-1.svg'];
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const prefersReducedMotion = useReducedMotion();

  const selectIndex = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(nextIndex);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % safeImages.length);
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <div className="space-y-4">
      <div
        onMouseEnter={() => !prefersReducedMotion && setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border-subtle bg-white group cursor-zoom-in"
      >
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={safeImages[activeIndex]}
            custom={direction}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -direction * 36 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full"
          >
            <Image
              src={safeImages[activeIndex]}
              alt={`${title} — image ${activeIndex + 1}`}
              fill
              unoptimized={safeImages[activeIndex].endsWith('.svg')}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              style={{
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                transform: isZoomed ? 'scale(1.55)' : 'scale(1)',
              }}
              className="object-contain p-6 transition-transform duration-200 ease-out"
            />
          </motion.div>
        </AnimatePresence>

        {!isZoomed && !prefersReducedMotion && (
          <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-surface-subtle/90 px-2.5 py-1 text-[11px] font-medium text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity">
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            Hover to zoom
          </span>
        )}

        {safeImages.length > 1 && (
          <>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-white/90 text-ink-heading shadow-soft hover:bg-white transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-white/90 text-ink-heading shadow-soft hover:bg-white transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </>
        )}
      </div>

      {safeImages.length > 1 && (
        <div
          className="grid grid-cols-3 gap-3"
          role="tablist"
          aria-label="Product image thumbnails"
        >
          {safeImages.map((img, index) => {
            const active = index === activeIndex;
            return (
              <motion.button
                key={img}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View image ${index + 1}`}
                whileTap={{ scale: 0.97 }}
                onClick={() => selectIndex(index)}
                className={cn(
                  'relative aspect-[4/3] overflow-hidden rounded-lg border-2 bg-white transition-all',
                  active
                    ? 'border-brand-cta shadow-soft ring-2 ring-brand-cta/20'
                    : 'border-border-subtle opacity-75 hover:opacity-100 hover:border-slate-300',
                )}
              >
                <Image
                  src={img}
                  alt={`${title} thumbnail ${index + 1}`}
                  fill
                  unoptimized={img.endsWith('.svg')}
                  sizes="120px"
                  className="object-contain p-2"
                />
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}
