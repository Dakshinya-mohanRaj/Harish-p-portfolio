import { useEffect, useRef } from 'react';

function useReveal(threshold = 0.15) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* Safety net. The observer is the fast path, but a missed callback used to
       leave content stuck at opacity:0 forever, which is far worse than an
       animation that simply never plays. Two ways that can happen:
         - IntersectionObserver is missing entirely (old browser, some
           embedded webviews)
         - the observer is constructed but callbacks never get delivered
       So: reveal immediately if the API is absent, and independently re-check
       after a grace period in case callbacks never arrive. */
    const show = () => el.classList.add('visible');

    if (typeof IntersectionObserver === 'undefined') {
      show();
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);

    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;

    let grace = 0;
    if (inView) {
      /* Above the fold on load, so it should already be animating in. Don't
         wait on the observer for it. */
      show();
      observer.unobserve(el);
    } else {
      grace = window.setTimeout(() => {
        const now = el.getBoundingClientRect();
        if (now.top < window.innerHeight && now.bottom > 0) show();
      }, 1200);
    }

    return () => {
      observer.disconnect();
      if (grace) window.clearTimeout(grace);
    };
  }, [threshold]);

  return ref;
}

export default function RevealDiv({ className = '', children, delay = 0, ...props }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </div>
  );
}