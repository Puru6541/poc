import { useState, useEffect } from 'react';

function getHashPath(): string {
  const hash = window.location.hash;
  if (!hash || hash === '#' || hash === '#/') return '/';
  // strip leading '#', ensure it starts with '/'
  const path = hash.slice(1);
  return path.startsWith('/') ? path : '/' + path;
}

/**
 * Returns the current hash-based route path (e.g. "/" or "/chat").
 * Listens for hashchange events so the component re-renders on navigation.
 *
 * Links should use `href={"#" + path}` — the hook strips the "#" for matching.
 */
export function useHashRoute(): string {
  const [path, setPath] = useState(getHashPath);

  useEffect(() => {
    const handler = () => setPath(getHashPath());
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  return path;
}
