'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Mobile only: toggles an `active` class on [data-scroll-active] elements while
 * their vertical center sits in the middle band (33%-67%) of the viewport.
 * Drives the same reveal that :hover drives on desktop, so cards react to scroll.
 */
export default function ScrollActive() {
  const pathname = usePathname();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    let els: HTMLElement[] = [];
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const lo = vh * 0.34;
      const hi = vh * 0.66;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2;
        el.classList.toggle('active', center >= lo && center <= hi);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const setup = () => {
      els.forEach((el) => el.classList.remove('active'));
      window.removeEventListener('scroll', onScroll);
      if (mq.matches) {
        els = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-active]'));
        window.addEventListener('scroll', onScroll, { passive: true });
        update();
      } else {
        els = [];
      }
    };

    setup();
    mq.addEventListener('change', setup);
    return () => {
      mq.removeEventListener('change', setup);
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
