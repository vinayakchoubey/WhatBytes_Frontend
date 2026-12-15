'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Search, ShoppingCart, User, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { Magnetic } from '@/components/ui/Magnetic';
import { useDebounce } from '@/hooks/useDebounce';
import { useHydrated } from '@/hooks/useHydrated';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';

function HeaderSearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlSearch = searchParams.get('search') ?? '';

  const [query, setQuery] = useState(urlSearch);
  const debouncedQuery = useDebounce(query, 300);

  // Sync local input when URL search changes externally (e.g., Clear filters)
  useEffect(() => {
    setQuery(urlSearch);
  }, [urlSearch]);

  // Apply debounced search to URL when on the listing page
  useEffect(() => {
    if (pathname !== '/') return;
    if (debouncedQuery.trim() === urlSearch.trim()) return;

    const params = new URLSearchParams(searchParams.toString());
    if (debouncedQuery.trim()) {
      params.set('search', debouncedQuery.trim());
    } else {
      params.delete('search');
    }
    const qs = params.toString();
    router.replace(qs ? `/?${qs}` : '/', { scroll: false });
  }, [debouncedQuery, pathname, router, searchParams, urlSearch]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams(pathname === '/' ? searchParams.toString() : '');
    if (query.trim()) {
      params.set('search', query.trim());
    } else {
      params.delete('search');
    }
    const qs = params.toString();
    router.push(qs ? `/?${qs}` : '/', { scroll: false });
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search products"
      className="flex-1 max-w-md mx-2 sm:mx-6"
    >
      <div className="relative flex items-center rounded-lg border border-white/40 bg-white/5 transition-all duration-200 focus-within:border-white focus-within:bg-white/10 focus-within:ring-2 focus-within:ring-white/35 focus-within:shadow-[0_0_24px_rgba(255,255,255,0.28)]">
        <Search
          className="pointer-events-none absolute left-3 h-4 w-4 text-white/85"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for products..."
          aria-label="Search for products"
          className="w-full bg-transparent py-2 pl-9 pr-8 text-sm text-white placeholder:text-white/80 focus:outline-none focus-visible:ring-0 [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-2 rounded p-0.5 text-white/75 hover:bg-white/15 hover:text-white transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </form>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const hydrated = useHydrated();
  const items = useCartStore((state) => state.items);
  const totalItems = hydrated ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-200',
        scrolled
          ? 'bg-brand-primary/95 backdrop-blur-md shadow-medium'
          : 'bg-brand-primary',
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-6 shrink-0">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-white hover:opacity-95 transition-opacity rounded-md focus-visible:ring-white focus-visible:ring-offset-brand-primary"
          >
            Logo
          </Link>
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5">
            <Link
              href="/"
              className="group relative py-1 text-sm font-medium text-white/90 hover:text-white transition-colors rounded focus-visible:ring-white focus-visible:ring-offset-brand-primary"
            >
              Products
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-white transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          </nav>
        </div>

        <Suspense
          fallback={
            <div className="flex-1 max-w-md mx-2 sm:mx-6 h-9 rounded-lg border border-white/30 bg-white/10" />
          }
        >
          <HeaderSearchBar />
        </Suspense>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <Magnetic strength={0.25} radius={65}>
            <Link href="/cart" aria-label={`Shopping cart with ${totalItems} items`}>
              <motion.span
                whileTap={{ scale: 0.96 }}
                className="relative inline-flex items-center gap-2 rounded-lg bg-brand-dark px-3.5 sm:px-4 py-2 text-sm font-semibold text-white shadow-soft hover:bg-[#093266] transition-colors"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Cart</span>
                <AnimatePresence mode="popLayout">
                  {totalItems > 0 && (
                    <motion.span
                      key={totalItems}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 520, damping: 22 }}
                      className="inline-flex min-w-[20px] h-5 items-center justify-center rounded-full bg-brand-cta px-1.5 text-[11px] font-bold text-white ring-2 ring-brand-dark"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.span>
            </Link>
          </Magnetic>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            aria-label="Account profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white hover:bg-white/25 transition-colors focus-visible:ring-white focus-visible:ring-offset-brand-primary"
          >
            <User className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </header>
  );
}
