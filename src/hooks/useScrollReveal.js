import { useEffect } from 'react';

/**
 * Observes elements matching `.reveal` and adds `.active` when they enter the viewport.
 */
export function useScrollReveal() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && revealElements.length > 0) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          root: null,
          threshold: 0.08,
          rootMargin: '0px 0px -20px 0px',
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));

      return () => revealObserver.disconnect();
    } else {
      revealElements.forEach((el) => el.classList.add('active'));
    }
  }, []);
}
