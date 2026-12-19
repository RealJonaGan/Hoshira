/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useEffect, useState } from 'react';

const readHash = () => window.location.hash.replace('#', '');

/** Returns the current URL hash (without "#") and updates when it changes. */
export function useHashRoute() {
  const [hash, setHash] = useState(readHash);

  useEffect(() => {
    const onChange = () => setHash(readHash());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return hash;
}
