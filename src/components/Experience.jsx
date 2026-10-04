import { useEffect, useRef, useState } from 'react';
import { experience } from '../data';
import './ExperienceEducation.css';

/* Types a role title out character by character once its card has come in.
   The finished string also sits in a visually hidden span, so the title is
   never missing for screen readers or for anything that reads the DOM before
   the animation finishes. Honours prefers-reduced-motion by rendering the
   title immediately. */
function TypeRole({ text, start = false, delay = 0, speed = 45 }) {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    /* Checked before the `start` gate on purpose: someone who has asked for
       reduced motion should get the finished title straight away, without
       waiting on a scroll trigger. */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(text);
      setDone(true);
      return;
    }

    if (!start) return;

    let i = 0;
    let interval = null;
    const begin = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setTyped(text.slice(0, i));
        if (i >= text.length) {
          setDone(true);
          clearInterval(interval);
          interval = null;
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(begin);
      if (interval) clearInterval(interval);
    };
  }, [start, text, delay, speed]);

  return (
    <h3 className="exp-role">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {typed}
        {!done && <span className="exp-caret" />}
      </span>
    </h3>
  );
}

const Experience = () => {
  /* The rail draw, the card stagger and the typewriter all need to know the
     moment the list scrolls in. RevealDiv adds a `visible` class but keeps no
     React state, so the observer is tracked here instead — one flag drives
     all three animations. */
  const [listIn, setListIn] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setListIn(true);
      return;
    }

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setListIn(true);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    /* Safety net. The cards start at opacity 0, so if the observer never
       reports they would stay invisible permanently. Some environments
       (embedded webviews, headless) do not deliver these callbacks at all.
       After a grace period, reveal anything already at or above the fold;
       anything further down is still left to the observer. */
    const bail = setTimeout(() => {
      if (el.getBoundingClientRect().top < window.innerHeight) reveal();
    }, 1200);

    return () => {
      clearTimeout(bail);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="experience" className="experience">
      <div className="section-header">
        <h2 className="mono"><span className="purple">#</span>experience</h2>
        <div className="line"></div>
      </div>

      <div ref={listRef} className={`exp-list ${listIn ? 'visible' : ''}`}>
        <span className="exp-rail" aria-hidden="true"></span>
        {experience.map((job, i) => (
          /* --dir alternates so entry 1 slides in from the right and entry 2
             from the left; --i drives the stagger delay in the CSS. */
          <div
            key={job.org}
            className="exp-item"
            style={{ '--i': i, '--dir': i % 2 === 0 ? 1 : -1 }}
          >
            <article className="exp-card">
              {job.logo ? (
                <span className="exp-logo" aria-hidden="true">
                  <img src={job.logo} alt="" loading="lazy" />
                </span>
              ) : (
                <span className="exp-marker mono" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              )}

              <div className="exp-body">
                <div className="exp-top">
                  <TypeRole text={job.role} start={listIn} delay={520 + i * 1500} />
                  <span className="exp-period mono">
                    {job.period}
                    {job.duration ? <span className="gray"> &middot; {job.duration}</span> : null}
                  </span>
                </div>

                <p className="exp-org mono">
                  <span className="purple">@</span> {job.org}
                  {job.location ? <span className="gray"> &middot; {job.location}</span> : null}
                </p>

                {(job.type || job.workMode) && (
                  <div className="exp-badges">
                    {job.type && <span className="exp-badge mono">{job.type}</span>}
                    {job.workMode && <span className="exp-badge mono">{job.workMode}</span>}
                  </div>
                )}

                {job.detail && <p className="exp-detail gray">{job.detail}</p>}

                {job.tags && job.tags.length > 0 && (
                  <div className="exp-tags">
                    {job.tags.map((t, j) => (
                      <span key={j} className="tech-tag mono">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;