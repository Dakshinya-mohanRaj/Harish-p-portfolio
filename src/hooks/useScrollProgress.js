import { useEffect, useState } from 'react';

/**
 * Fraction of the page scrolled, 0 at the top and 1 at the bottom.
 *
 * ResizeObserver is included because the document height changes underneath a
 * static scroll position when the projects list expands, and the bar would
 * otherwise sit at the wrong width until the next scroll event.
 */
export default function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    let guard = 0;

    const compute = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        compute();
      });
      /* If the frame never lands, raf would stay truthy and block every later
         update. See the same guard in useScrollSpy. */
      window.clearTimeout(guard);
      guard = window.setTimeout(() => {
        if (!raf) return;
        cancelAnimationFrame(raf);
        raf = 0;
        compute();
      }, 150);
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onScroll) : null;
    if (ro) ro.observe(document.body);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.clearTimeout(guard);
      if (ro) ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return progress;
}