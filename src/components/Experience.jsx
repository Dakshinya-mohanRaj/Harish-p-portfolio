import { useEffect, useRef, useState } from 'react';
import { experience, getExperienceDuration } from '../data';
import './ExperienceEducation.css';

/* Types a role title out character by character once its card has come in.
   The finished string also sits in a visually hidden span, so the title is
   never missing for screen readers or for anything that reads the DOM before
   the animation finishes. Honours prefers-reduced-motion by rendering the
   title immediately. */
function TypeRole({ text, start = false, delay = 0, speed = 42 }) {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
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
      { threshold: 0.12 }
    );
    observer.observe(el);

    const bail = setTimeout(() => {
      if (el.getBoundingClientRect().top < window.innerHeight) reveal();
    }, 900);

    return () => {
      clearTimeout(bail);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="experience" className="experience">
      <div className="section-header">
        <h2 className="mono"><span className="purple">#</span>Experience</h2>
        <div className="line"></div>
      </div>

      <div ref={listRef} className={`exp-list ${listIn ? 'visible' : ''}`}>
        <span className="exp-rail" aria-hidden="true"></span>
        {experience.map((job, i) => (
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
                  <TypeRole text={job.role} start={listIn} delay={260 + i * 320} />
                  <span className="exp-period mono">
                    {job.period}
                    {(() => {
                      const duration = job.startDate
                        ? getExperienceDuration(job.startDate)
                        : job.duration;
                      return duration ? <span className="gray"> &middot; {duration}</span> : null;
                    })()}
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
