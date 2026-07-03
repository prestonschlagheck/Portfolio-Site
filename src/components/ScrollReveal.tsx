'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Reveals [data-reveal] elements (drives the CSS fade-up):
 *  - anything already in / near the viewport is shown immediately (no dependency
 *    on the observer's first callback), so content never gets stuck hidden;
 *  - off-screen elements reveal as they scroll into view;
 *  - elements added later (filtered lists) reveal immediately.
 * Respects reduced motion.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reveal = (el: Element) => el.classList.add('in');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      const showAll = () => document.querySelectorAll('[data-reveal]').forEach(reveal);
      showAll();
      const mo = new MutationObserver(showAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const setup = (el: Element) => {
      if (el.classList.contains('in')) return;
      const r = el.getBoundingClientRect();
      // in or just below the fold → show now; otherwise observe for scroll-in
      if (r.top < window.innerHeight * 1.05 && r.bottom > 0) reveal(el);
      else io.observe(el);
    };

    document.querySelectorAll('[data-reveal]').forEach(setup);

    // Elements inserted after mount (filter changes, etc.) reveal immediately.
    const mo = new MutationObserver((muts) => {
      muts.forEach((m) =>
        m.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches('[data-reveal]')) reveal(n);
          n.querySelectorAll?.('[data-reveal]').forEach(reveal);
        })
      );
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
