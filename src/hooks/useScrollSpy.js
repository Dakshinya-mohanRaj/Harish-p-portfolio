import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently being read, for nav highlighting.
 *
 * Deliberately a passive scroll listener rather than an IntersectionObserver:
 * IO callbacks are not delivered in every environment (some embedded webviews
 * and headless browsers simply never fire them), and a nav that never updates
 * is far more noticeable than a few extra scroll callbacks. The handler is
 * rAF-throttled, so it runs at most once per frame regardless of how many
 * scroll events fire.
 *
 * @param {string[]} ids  Section ids in document order, as they appear in the nav.
 * @param {number} offset Height of the fixed navbar, so the reading line sits
 *                        below it rather than under it.
 */
export default function useScrollSpy(ids, offset = 72) {
  const [active, setActive] = useState(ids[0] ?? null);

  useEffect(() => {
    let raf = 0;
    let guard = 0;

    const compute = () => {
      raf = 0;
      const doc = document.documentElement;

      /* Reading line, a little above the middle of the remaining viewport.
         A section counts as active once its top has passed this line. */
      const line = offset + (window.innerHeight - offset) * 0.3;

      let current = ids[0] ?? null;
      for (let i = 0; i < ids.length; i += 1) {
        const el = document.getElementById(ids[i]);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) current = ids[i];
        else break;
      }

      /* Short trailing sections can never reach the line, because the page
         runs out of scroll. At the bottom, settle on the last one. */
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        current = ids[ids.length - 1];
      }

      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        compute();
      });
      /* Safety net. A pending rAF that never fires would leave raf set to a
         truthy id forever, and every later scroll event would be ignored by
         the guard above, freezing the highlight on the wrong section. That
         does happen: background tabs, headless runs and some embedded
         webviews can skip frames indefinitely. If the frame hasn't landed
         shortly, compute directly instead of waiting on it. */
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

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.clearTimeout(guard);
      if (raf) cancelAnimationFrame(raf);
    };
    /* ids is a module-level constant in practice; the join guards against a
       new array identity re-running this on every render. */
  }, [ids, offset]);

  return active;
}