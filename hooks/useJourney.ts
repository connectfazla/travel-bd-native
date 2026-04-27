import { useState, useCallback } from 'react';
import type { District } from '../data/districts';

export function useJourney() {
  const [visited, setVisited] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const markVisited = useCallback((d: District) => {
    setVisited((prev) =>
      prev.includes(d.id) ? prev.filter((id) => id !== d.id) : [...prev, d.id]
    );
    setWishlist((prev) => prev.filter((id) => id !== d.id));
  }, []);

  const markWishlist = useCallback((d: District) => {
    setWishlist((prev) =>
      prev.includes(d.id) ? prev.filter((id) => id !== d.id) : [...prev, d.id]
    );
    setVisited((prev) => prev.filter((id) => id !== d.id));
  }, []);

  const reset = useCallback(() => {
    setVisited([]);
    setWishlist([]);
  }, []);

  return { visited, wishlist, markVisited, markWishlist, reset };
}

export function rankLabel(count: number) {
  if (count === 0) return 'Just starting';
  if (count < 10) return 'Curious traveller';
  if (count < 25) return 'Roaming local';
  if (count < 45) return 'Pathfinder';
  return 'Bhromon Guru ✦';
}
