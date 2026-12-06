import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';
let media: MediaQueryList | undefined;
const getMedia = () => (media ??= window.matchMedia(query));
const getSnapshot = () => getMedia().matches;
const getServerSnapshot = () => false;

function subscribe(onChange: () => void) {
  const list = getMedia();
  list.addEventListener('change', onChange);
  return () => list.removeEventListener('change', onChange);
}

// Use a live subscription so a preference change also stops active SVG loops.
export function usePortfolioReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
