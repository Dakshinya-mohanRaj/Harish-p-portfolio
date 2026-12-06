import { useCallback, useEffect, useRef, useState } from 'react';
import { tools } from '../data';
import RevealDiv from './Reveal';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ToolCard = ({ name, logo }) => (
  <div className="tool-card">
    <span className="tool-logo">
      <img src={logo} alt="" loading="lazy" draggable="false" />
    </span>
    <span className="tool-name mono">{name}</span>
  </div>
);

const ROWS = [
  {
    key: 'google',
    title: 'Google Tools',
    caption: 'Search, analytics and local visibility',
    items: tools.google,
    reverse: false,
  },
  {
    key: 'seo',
    title: 'SEO Tools & Platforms',
    caption: 'Research, auditing and content platforms',
    items: tools.seo,
    reverse: true,
  },
];

const ToolRail = ({ title, caption, items, reverse }) => {
  const railRef = useRef(null);
  const pausedRef = useRef(false);
  const userPausedRef = useRef(false);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const dragRef = useRef(false);
  const inViewRef = useRef(false);
  const reducedRef = useRef(prefersReducedMotion());
  const edgesRef = useRef({ start: true, end: false });
  const resumeTimer = useRef(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const pause = useCallback((ms = 0) => {
    pausedRef.current = true;
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    if (ms > 0) {
      resumeTimer.current = window.setTimeout(() => {
        resumeTimer.current = 0;
        pausedRef.current =
          userPausedRef.current ||
          hoverRef.current ||
          focusRef.current ||
          dragRef.current;
      }, ms);
    }
  }, []);

  const resume = useCallback(() => {
    if (
      userPausedRef.current ||
      hoverRef.current ||
      focusRef.current ||
      dragRef.current
    ) {
      return;
    }
    if (resumeTimer.current) {
      window.clearTimeout(resumeTimer.current);
      resumeTimer.current = 0;
    }
    pausedRef.current = false;
  }, []);

  const toggleUserPause = () => {
    const next = !userPaused;
    userPausedRef.current = next;
    setUserPaused(next);
    if (next) {
      pause();
    } else {
      if (resumeTimer.current) {
        window.clearTimeout(resumeTimer.current);
        resumeTimer.current = 0;
      }
      pausedRef.current = hoverRef.current || focusRef.current || dragRef.current;
    }
  };

  const updateEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const start = rail.scrollLeft <= 2;
    const end = max <= 2 || rail.scrollLeft >= max - 2;
    if (edgesRef.current.start !== start) {
      edgesRef.current.start = start;
      setAtStart(start);
    }
    if (edgesRef.current.end !== end) {
      edgesRef.current.end = end;
      setAtEnd(end);
    }
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;
    rail.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    updateEdges();
    return () => {
      rail.removeEventListener('scroll', updateEdges);
      window.removeEventListener('resize', updateEdges);
    };
  }, [updateEdges]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      inViewRef.current = true;
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.15 }
    );
    observer.observe(rail);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      reducedRef.current = mq.matches;
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;

    let frame = 0;
    let dir = reverse ? -1 : 1;
    let pos = rail.scrollLeft;
    let last = performance.now();

    if (reverse) {
      requestAnimationFrame(() => {
        rail.scrollLeft = rail.scrollWidth - rail.clientWidth;
        pos = rail.scrollLeft;
        updateEdges();
      });
    }

    const step = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;

      const active =
        !pausedRef.current &&
        !userPausedRef.current &&
        !reducedRef.current &&
        inViewRef.current;

      if (active) {
        const max = rail.scrollWidth - rail.clientWidth;
        if (max > 2) {
          pos += dir * dt * 0.048;
          if (pos <= 0) {
            pos = 0;
            dir = 1;
          } else if (pos >= max) {
            pos = max;
            dir = -1;
          }
          rail.scrollLeft = pos;
        }
      } else {
        pos = rail.scrollLeft;
      }

      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [reverse, updateEdges]);

  const scrollByCards = (direction) => {
    const rail = railRef.current;
    if (!rail) return;
    pause(1600);
    rail.scrollBy({ left: direction * rail.clientWidth * 0.7, behavior: 'smooth' });
  };

  const handleMouseDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const rail = railRef.current;
    if (!rail) return;

    dragRef.current = true;
    pause();
    rail.dataset.dragging = 'true';
    const startX = event.clientX;
    const startLeft = rail.scrollLeft;

    const onMove = (moveEvent) => {
      rail.scrollLeft = startLeft - (moveEvent.clientX - startX);
      moveEvent.preventDefault();
    };
    const onUp = () => {
      dragRef.current = false;
      delete rail.dataset.dragging;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      resume();
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  return (
    <div className="tool-group">
      <div className="tool-group-head">
        <div>
          <h3 className="mono">{title}</h3>
          <p className="gray">{caption}</p>
        </div>
        <div className="tool-controls">
          <button
            type="button"
            className="tool-pause-btn"
            onClick={toggleUserPause}
            aria-label={userPaused ? `Play ${title} auto-scroll` : `Pause ${title} auto-scroll`}
          >
            <i className={`fas fa-${userPaused ? 'play' : 'pause'}`} aria-hidden="true"></i>
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            disabled={atStart}
            aria-label={`Scroll ${title} left`}
          >
            <i className="fas fa-arrow-left" aria-hidden="true"></i>
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            disabled={atEnd}
            aria-label={`Scroll ${title} right`}
          >
            <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <div className="tool-rail-focus-ring">
        <div
          className="tool-rail"
          ref={railRef}
          tabIndex={0}
          role="group"
          aria-label={`${title} logos`}
          onMouseEnter={() => {
            hoverRef.current = true;
            pause();
          }}
          onMouseLeave={() => {
            hoverRef.current = false;
            resume();
          }}
          onFocus={() => {
            focusRef.current = true;
            pause();
          }}
          onBlur={() => {
            focusRef.current = false;
            resume();
          }}
          onPointerDown={handleMouseDown}
          onWheel={() => pause(900)}
          onTouchStart={() => pause()}
          onTouchEnd={() => pause(1400)}
        >
          {items.map((tool) => (
            <ToolCard key={tool.name} {...tool} />
          ))}
        </div>
      </div>
    </div>
  );
};

const Tools = () => (
  <section id="tools" className="tools">
    <RevealDiv>
      <div className="section-header">
        <h2 className="mono"><span className="purple">#</span>Tools &amp; Platforms</h2>
        <div className="line"></div>
      </div>
    </RevealDiv>

    <div className="tools-grid">
      {ROWS.map((row, i) => (
        <RevealDiv key={row.key} delay={i * 110}>
          <ToolRail {...row} />
        </RevealDiv>
      ))}
    </div>
  </section>
);

export default Tools;
