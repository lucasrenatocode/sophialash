import { useSyncExternalStore } from 'react';

/** Reage a uma media query sem estado local (seguro para SSR: começa em `false`). */
export const useMediaQuery = (query: string): boolean => {
  const subscribe = (notify: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener('change', notify);
    return () => mql.removeEventListener('change', notify);
  };
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
};
