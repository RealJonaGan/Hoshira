/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useEffect, useRef } from 'react';

/**
 * Adds the class "is-visible" to an element once it scrolls into view.
 * The fade-in itself lives in global.css (.reveal).
 */
export function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}
