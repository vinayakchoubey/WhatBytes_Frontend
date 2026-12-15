import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RatingStarsProps {
  rating: number;
  reviewsCount?: number;
  size?: 'sm' | 'md';
  className?: string;
}

export function RatingStars({ rating, reviewsCount, size = 'sm', className }: RatingStarsProps) {
  const filledCount = Math.round(rating);
  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <div
      className={cn('inline-flex items-center gap-1', className)}
      aria-label={`Rated ${rating.toFixed(1)} out of 5 stars`}
    >
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => {
          const filled = index < filledCount;
          return (
            <Star
              key={index}
              className={cn(
                iconSize,
                filled
                  ? 'fill-ink-star text-ink-star'
                  : 'fill-ink-star-empty/50 text-ink-star-empty',
              )}
              aria-hidden="true"
            />
          );
        })}
      </div>
      {reviewsCount !== undefined && (
        <span className="text-xs font-medium text-ink-muted">({reviewsCount})</span>
      )}
    </div>
  );
}
