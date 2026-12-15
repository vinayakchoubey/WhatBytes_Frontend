'use client';

import { useEffect, useState } from 'react';

/**
 * Returns true only after client hydration completes so persisted client state
 * (e.g. localStorage cart) never causes an SSR hydration mismatch.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}
