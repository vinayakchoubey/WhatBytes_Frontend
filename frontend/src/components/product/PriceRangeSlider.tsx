'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface PriceRangeSliderProps {
  min?: number;
  max?: number;
  step?: number;
  minValue: number;
  maxValue: number;
  onChange: (minVal: number, maxVal: number) => void;
  variant?: 'onBlue' | 'onLight';
}

export function PriceRangeSlider({
  min = 0,
  max = 1000,
  step = 10,
  minValue,
  maxValue,
  onChange,
  variant = 'onBlue',
}: PriceRangeSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [draggingThumb, setDraggingThumb] = useState<'min' | 'max' | null>(null);

  const clampValue = useCallback(
    (raw: number) => {
      const stepped = Math.round(raw / step) * step;
      return Math.min(max, Math.max(min, stepped));
    },
    [max, min, step],
  );

  const valueFromClientX = useCallback(
    (clientX: number) => {
      if (!trackRef.current) return min;
      const rect = trackRef.current.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      return clampValue(min + ratio * (max - min));
    },
    [clampValue, max, min],
  );

  useEffect(() => {
    if (!draggingThumb) return;

    const handlePointerMove = (event: PointerEvent) => {
      const next = valueFromClientX(event.clientX);
      if (draggingThumb === 'min') {
        onChange(Math.min(next, maxValue - step), maxValue);
      } else {
        onChange(minValue, Math.max(next, minValue + step));
      }
    };

    const handlePointerUp = () => {
      setDraggingThumb(null);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [draggingThumb, maxValue, minValue, onChange, step, valueFromClientX]);

  const handleTrackPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const clicked = valueFromClientX(event.clientX);
    const distToMin = Math.abs(clicked - minValue);
    const distToMax = Math.abs(clicked - maxValue);

    if (distToMin <= distToMax) {
      const nextMin = Math.min(clicked, maxValue - step);
      onChange(nextMin, maxValue);
      setDraggingThumb('min');
    } else {
      const nextMax = Math.max(clicked, minValue + step);
      onChange(minValue, nextMax);
      setDraggingThumb('max');
    }
  };

  const handleKeyDown = (thumb: 'min' | 'max', event: React.KeyboardEvent) => {
    const delta =
      event.key === 'ArrowRight' || event.key === 'ArrowUp'
        ? step
        : event.key === 'ArrowLeft' || event.key === 'ArrowDown'
          ? -step
          : 0;

    if (delta === 0) return;
    event.preventDefault();

    if (thumb === 'min') {
      const next = clampValue(minValue + delta);
      onChange(Math.min(next, maxValue - step), maxValue);
    } else {
      const next = clampValue(maxValue + delta);
      onChange(minValue, Math.max(next, minValue + step));
    }
  };

  const minPercent = ((minValue - min) / (max - min)) * 100;
  const maxPercent = ((maxValue - min) / (max - min)) * 100;

  return (
    <div className="select-none pt-1">
      <div
        ref={trackRef}
        onPointerDown={handleTrackPointerDown}
        className={cn(
          'relative h-2 w-full cursor-pointer rounded-full',
          variant === 'onBlue' ? 'bg-white/30' : 'bg-slate-200',
        )}
      >
        <div
          className={cn(
            'absolute top-0 h-full rounded-full',
            variant === 'onBlue' ? 'bg-white/90' : 'bg-brand-cta',
          )}
          style={{
            left: `${minPercent}%`,
            width: `${Math.max(0, maxPercent - minPercent)}%`,
          }}
        />

        <motion.button
          type="button"
          role="slider"
          aria-label="Minimum price"
          aria-valuemin={min}
          aria-valuemax={maxValue - step}
          aria-valuenow={minValue}
          onPointerDown={(e) => {
            e.stopPropagation();
            setDraggingThumb('min');
          }}
          onKeyDown={(e) => handleKeyDown('min', e)}
          animate={{
            scale: !prefersReducedMotion && draggingThumb === 'min' ? 1.25 : 1,
          }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.15 }}
          transition={{ type: 'spring', stiffness: 450, damping: 24 }}
          style={{ left: `${minPercent}%` }}
          className={cn(
            'absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full shadow-medium cursor-grab active:cursor-grabbing',
            variant === 'onBlue'
              ? 'bg-white ring-2 ring-brand-primary'
              : 'bg-white border-2 border-brand-cta',
          )}
        />

        <motion.button
          type="button"
          role="slider"
          aria-label="Maximum price"
          aria-valuemin={minValue + step}
          aria-valuemax={max}
          aria-valuenow={maxValue}
          onPointerDown={(e) => {
            e.stopPropagation();
            setDraggingThumb('max');
          }}
          onKeyDown={(e) => handleKeyDown('max', e)}
          animate={{
            scale: !prefersReducedMotion && draggingThumb === 'max' ? 1.25 : 1,
          }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.15 }}
          transition={{ type: 'spring', stiffness: 450, damping: 24 }}
          style={{ left: `${maxPercent}%` }}
          className={cn(
            'absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full shadow-medium cursor-grab active:cursor-grabbing',
            variant === 'onBlue'
              ? 'bg-white ring-2 ring-brand-primary'
              : 'bg-white border-2 border-brand-cta',
          )}
        />
      </div>

      <div
        className={cn(
          'mt-2.5 flex items-center justify-between text-xs font-medium',
          variant === 'onBlue' ? 'text-white/95' : 'text-ink-muted',
        )}
      >
        <span>${minValue}</span>
        <span>${maxValue}</span>
      </div>
    </div>
  );
}
