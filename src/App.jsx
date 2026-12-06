import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import heroImg from './assets/hero.jpeg';
import RevealDiv from './components/Reveal';
import Experience from './components/Experience';
import Education from './components/Education';
import Tools from './components/Tools';
import useScrollSpy from './hooks/useScrollSpy';
import useScrollProgress from './hooks/useScrollProgress';

/* Module-level so the identity is stable across renders; the scroll-spy
   effect keys off it and would otherwise re-subscribe on every render. */
const SPY_IDS = navLinks.map((item) => item.href.replace('#', ''));
import { motion, useReducedMotion } from 'framer-motion';
import {
  about,
  contact,
  footer,
  getReport,
  hero,
  navLinks,
  profile,
  projects,
  quote,
  skills,
} from './data';

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const activeSection = useScrollSpy(SPY_IDS);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`app ${menuOpen ? 'menu-open' : ''}`}>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        role="presentation"
      />
      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        scrolled={scrolled}
        active={activeSection}
      />
      <SocialLinks />
      <main className="container">
        <div className="home-screen">
          <Hero />
          <Quote />
        </div>
        <About />
        <Experience />
        <Skills />
        <Tools />
        <Projects onSelect={setActiveProject} />
        <Education />
        <Contact />
      </main>
      <Footer />
      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </div>
  );
};

const Navbar = ({ menuOpen, setMenuOpen, scrolled, active }) => (
  <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
    <div className="container nav-container">
      <a href="#home" className="logo mono">
        <span className="purple">{"</>"}</span> {profile.firstName}
      </a>
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span className={`bar ${menuOpen ? 'open' : ''}`}></span>
        <span className={`bar ${menuOpen ? 'open' : ''}`}></span>
        <span className={`bar ${menuOpen ? 'open' : ''}`}></span>
      </div>
      <nav className={`nav-menu ${menuOpen ? 'active' : ''}`}>
        <ul className="nav-links mono">
          {navLinks.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = active === id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={isActive ? 'active' : ''}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="purple">#</span>{item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  </header>
);

const SocialLinks = () => (
  <div className="social-links-fixed">
    <div className="line"></div>
    {contact.socials.map((social) => (
      <a
        key={social.label}
        href={social.href}
        target={social.external ? "_blank" : undefined}
        rel={social.external ? "noreferrer" : undefined}
        aria-label={social.label}
      >
        <i className={`${social.external ? "fab" : "fas"} fa-${social.icon}`}></i>
      </a>
    ))}
    <div className="line"></div>
  </div>
);

/* Types the hero name out character by character, left to right.
   The finished string also lives in a visually hidden span, so the h1 is
   never empty for screen readers or for anything that reads the DOM before
   the animation finishes. Honours prefers-reduced-motion by showing the
   name immediately. Runs once on mount. */
function TypeName({ first, last, delay = 900, speed = 95 }) {
  const full = `${first} ${last}`;
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(full);
      setDone(true);
      return;
    }

    let i = 0;
    let interval = null;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setTyped(full.slice(0, i));
        if (i >= full.length) {
          setDone(true);
          clearInterval(interval);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
    };
  }, [full, delay, speed]);

  const n = typed.length;
  return (
    <span className="hero-name">
      <span className="hero-name-full">{full}</span>
      <span className="hero-name-typed" aria-hidden="true">
        <span className="purple">{typed.slice(0, Math.min(n, first.length))}</span>
        <span className="hero-name-rest">{typed.slice(first.length)}</span>
        {!done && <span className="hero-type-caret" />}
      </span>
    </span>
  );
}

const Hero = () => (
  <section id="home" className="hero">
    <div className="hero-glow"></div>
    <div className="hero-content">
      <p className="hero-greeting mono purple">{hero.greeting}</p>
      <h1 className="hero-title">
        <TypeName first={profile.firstName} last={profile.lastName} /><br />
        {hero.subheading}
      </h1>
      <p className="hero-desc gray">
        {hero.description}
      </p>
      <div className="hero-actions">
        <a href="#projects" className="btn-primary mono">View Projects</a>
        <button className="btn-ghost mono" onClick={() => {
          const el = document.getElementById('about');
          if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - 100;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }}>About Me</button>
      </div>
    </div>
    <div className="hero-visual">
      <div className="hero-image-ring">
        <div className="ring r1"></div>
        <div className="ring r2"></div>
        <div className="image-wrapper-hero">
          <img
            src={heroImg}
            alt={profile.fullName}
            draggable="false"
            onError={(e) => {
              e.target.src = "/hero.jpeg";
            }}
          />
        </div>
      </div>
      <div className="hero-badge mono">
        <span className="purple">{'<'}</span>open to work<span className="purple">{'/>'}</span>
      </div>
    </div>
  </section>
);

const Quote = () => (
  <div className="quote-section">
    <div className="quote-accent"></div>
    <blockquote className="quote-text">
      {quote.text}
    </blockquote>
    <cite className="quote-author mono">— {quote.author}</cite>
  </div>
);

const PROJECT_ORDER = [
  'ponjesly-hospitals',
  'ace-renewtech',
  'nagman-instruments',
  'gandhimathi-constructions',
  'sai-marriage-catering',
];

const projectIcon = (p) => {
  const m = `${p.meta} ${p.title}`.toLowerCase();
  if (m.includes('hospital') || m.includes('health')) return 'hospital';
  if (m.includes('solar') || m.includes('renew')) return 'solar-panel';
  if (m.includes('instrument') || m.includes('calibration')) return 'gauge-high';
  if (m.includes('construction') || m.includes('residential')) return 'building';
  if (m.includes('catering') || m.includes('wedding') || m.includes('marriage')) return 'utensils';
  return 'chart-line';
};

const Projects = ({ onSelect }) => {
  const reduce = useReducedMotion();
  const ordered = PROJECT_ORDER.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);
  const total = ordered.length;
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(0);
  const drag = useRef({ down: false, x: 0, y: 0, moved: false, pid: null });
  const suppressClick = useRef(false);
  const [dragX, setDragX] = useState(0);

  const go = (nextDir) => {
    setDir(nextDir);
    setActive((i) => (i + nextDir + total) % total);
  };
  const goTo = (i) => {
    if (i === active) return;
    const forward = (i - active + total) % total;
    const backward = (active - i + total) % total;
    setDir(forward <= backward ? 1 : -1);
    setActive(i);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  };

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return;
    drag.current = { down: true, x: e.clientX, y: e.clientY, moved: false, pid: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current.down) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
      drag.current.moved = true;
      setDragX(dx);
    }
  };
  const onPointerUp = (e) => {
    if (!drag.current.down) return;
    const dx = e.clientX - drag.current.x;
    const moved = drag.current.moved;
    drag.current.down = false;
    drag.current.moved = false;
    setDragX(0);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    if (moved && Math.abs(dx) > 45) {
      suppressClick.current = true;
      window.setTimeout(() => { suppressClick.current = false; }, 0);
      go(dx < 0 ? 1 : -1);
    } else if (moved) {
      suppressClick.current = true;
      window.setTimeout(() => { suppressClick.current = false; }, 0);
    }
  };

  const slotOf = (i) => {
    if (i === active) return 'center';
    if (i === (active - 1 + total) % total) return 'left';
    if (i === (active + 1) % total) return 'right';
    return 'hidden';
  };

  const cardStyle = (slot) => {
    if (reduce) {
      if (slot === 'center') return { x: 0, scale: 1, opacity: 1, zIndex: 5, rotateY: 0, z: 0 };
      if (slot === 'left') return { x: '-62%', scale: 0.9, opacity: 0, zIndex: 1, rotateY: 0, z: 0 };
      if (slot === 'right') return { x: '62%', scale: 0.9, opacity: 0, zIndex: 1, rotateY: 0, z: 0 };
      return { x: 0, scale: 0.9, opacity: 0, zIndex: 0, rotateY: 0, z: 0 };
    }
    const dragShift = slot === 'center' ? dragX * 0.18 : slot === 'left' ? dragX * 0.06 : slot === 'right' ? dragX * 0.06 : 0;
    if (slot === 'center') return { x: dragShift, scale: 1, opacity: 1, zIndex: 5, rotateY: dragX * -0.012, z: 60 };
    if (slot === 'left') return { x: `calc(-56% + ${dragShift}px)`, scale: 0.84, opacity: 0.58, zIndex: 3, rotateY: 28, z: -120 };
    if (slot === 'right') return { x: `calc(56% + ${dragShift}px)`, scale: 0.84, opacity: 0.58, zIndex: 3, rotateY: -28, z: -120 };
    return { x: dir >= 0 ? '95%' : '-95%', scale: 0.7, opacity: 0, zIndex: 0, rotateY: dir >= 0 ? -35 : 35, z: -220 };
  };

  const spring = reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 };

  return (
    <section id="projects" className="projects">
      <RevealDiv>
        <div className="section-header">
          <h2 className="mono"><span className="purple">#</span>Projects</h2>
          <div className="line"></div>
        </div>
      </RevealDiv>

      <div className="deck" onKeyDown={onKeyDown}>
        <div className="deck-stage-wrap">
          <button type="button" className="deck-nav deck-nav-prev" onClick={() => go(-1)} aria-label="Previous project">
            <i className="fas fa-arrow-left" aria-hidden="true"></i>
          </button>

          <div
            className="deck-stage"
            role="region"
            aria-roledescription="carousel"
            aria-label="Project showcase"
            tabIndex={0}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <div className="deck-perspective">
              {ordered.map((p, i) => {
                const slot = slotOf(i);
                const isActive = slot === 'center';
                const report = getReport(p);
                const shots = report ? report.reduce((a, s) => a + s.images.length, 0) : 0;
                const sections = report ? report.length : 0;
                const anim = cardStyle(slot);
                return (
                  <motion.article
                    key={p.slug}
                    className={`deck-card ${isActive ? 'is-active' : ''} slot-${slot}`}
                    animate={{
                      x: anim.x,
                      scale: anim.scale,
                      opacity: anim.opacity,
                      rotateY: anim.rotateY,
                      z: anim.z,
                    }}
                    transition={spring}
                    style={{ zIndex: anim.zIndex }}
                    aria-hidden={!isActive}
                    onClick={() => {
                      if (suppressClick.current) return;
                      if (isActive) onSelect(p);
                      else goTo(i);
                    }}
                  >
                    <div className="deck-card-glow" aria-hidden="true"></div>
                    <div className="deck-card-media">
                      <img src={p.cardImage} alt={`${p.title} preview`} loading="lazy" draggable="false" />
                      <div className="deck-card-media-scrim" aria-hidden="true"></div>
                      <div className="deck-card-badge mono">
                        <i className={`fas fa-${projectIcon(p)}`} aria-hidden="true"></i>
                        <span>{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
                      </div>
                    </div>
                    <div className="deck-card-body">
                      <p className="deck-card-category mono">
                        <span className="purple" aria-hidden="true">//</span> {p.meta}
                      </p>
                      <h3 className="deck-card-title">{p.title}</h3>
                      <div className="deck-card-metrics">
                        {p.metrics.map((m) => (
                          <div key={m.label} className="deck-metric">
                            <span className="deck-metric-value mono">{m.value}</span>
                            <span className="deck-metric-label">{m.label}</span>
                          </div>
                        ))}
                      </div>
                      <div className="deck-card-foot">
                        <span className="deck-report-meta mono gray">
                          <i className="fas fa-file-lines" aria-hidden="true"></i>
                          {report ? `${sections} sections · ${shots} shots` : 'Report coming soon'}
                        </span>
                        <button
                          type="button"
                          className="deck-view-btn mono"
                          onClick={(e) => { e.stopPropagation(); onSelect(p); }}
                          aria-label={`View SEO report for ${p.title}`}
                          tabIndex={isActive ? 0 : -1}
                        >
                          View Report <i className="fas fa-arrow-right" aria-hidden="true"></i>
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          <button type="button" className="deck-nav deck-nav-next" onClick={() => go(1)} aria-label="Next project">
            <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>

        <div className="deck-dots" role="tablist" aria-label="Project navigation">
          {ordered.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              className={`deck-dot ${i === active ? 'is-active' : ''}`}
              aria-label={`Go to ${p.title}`}
              aria-selected={i === active}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => goTo(i)}
            >
              <span className="deck-dot-bar"></span>
            </button>
          ))}
        </div>
        <p className="deck-hint mono gray" aria-hidden="true">
          <i className="fas fa-arrows-left-right"></i> drag or use arrows
        </p>
      </div>
    </section>
  );
};

const ProjectModal = ({ project, onClose }) => {
  const report = getReport(project);
  const shots = report ? report.reduce((a, s) => a + s.images.length, 0) : 0;
  const bodyRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const jumpTo = (i) => {
    const body = bodyRef.current;
    if (!body) return;
    const target = body.querySelector(`[data-section="${i}"]`);
    if (target) body.scrollTo({ top: target.offsetTop - 8, behavior: 'smooth' });
    setActive(i);
  };

  const onBodyScroll = () => {
    const body = bodyRef.current;
    if (!body || !report) return;
    let current = 0;
    report.forEach((_, i) => {
      const el = body.querySelector(`[data-section="${i}"]`);
      if (el && el.offsetTop - body.scrollTop <= 40) current = i;
    });
    setActive(current);
  };

  return (
    <div className="project-modal-backdrop" onClick={onClose}>
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="project-modal-head">
          <div className="project-modal-headtext">
            <h3 className="project-modal-title">{project.title}</h3>
            <p className="project-modal-meta mono gray">{project.meta}</p>
          </div>
          <button
            type="button"
            className="project-modal-close mono"
            onClick={onClose}
            aria-label="Close details"
          >
            esc <i className="fas fa-xmark"></i>
          </button>
        </div>

        <div className="project-modal-body" ref={bodyRef} onScroll={onBodyScroll}>
          {report ? (
            <>
              {report.length > 1 && (
                <nav className="project-modal-nav" aria-label="Report sections">
                  {report.map((s, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`project-modal-nav-item mono${i === active ? ' is-active' : ''}`}
                      onClick={() => jumpTo(i)}
                      aria-current={i === active ? 'true' : undefined}
                    >
                      {s.heading}
                    </button>
                  ))}
                </nav>
              )}

              <p className="project-modal-desc gray">{project.desc}</p>

              <div className="project-metrics">
                {project.metrics.map((m, i) => (
                  <div key={i} className="project-metric">
                    <span className="project-metric-value mono purple">{m.value}</span>
                    <span className="project-metric-label mono gray">{m.label}</span>
                  </div>
                ))}
              </div>

              {report.map((section, si) => (
                <section key={si} className="project-modal-section" data-section={si}>
                  <h4 className="project-modal-section-title mono">
                    <span className="purple">#</span>{section.heading}
                  </h4>
                  <div className="project-modal-shots">
                    {section.images.map((im) => (
                      <figure key={im.src} className="project-modal-shot">
                        <img
                          src={im.src}
                          alt={`${project.title} — ${section.heading}`}
                          width={im.w}
                          height={im.h}
                          loading="lazy"
                          decoding="async"
                        />
                      </figure>
                    ))}
                  </div>
                </section>
              ))}

              <p className="project-modal-foot mono gray">
                {shots} screenshot{shots === 1 ? '' : 's'} · {report.length} section
                {report.length === 1 ? '' : 's'} · scroll or use the section links above
              </p>
            </>
          ) : (
            <p className="project-modal-empty gray">
              Full report screenshots for this project are being compiled.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const Skills = () => (
  <section id="skills" className="skills">
    <RevealDiv>
      <div className="section-header">
        <h2 className="mono"><span className="purple">#</span>Skills</h2>
        <div className="line"></div>
      </div>
    </RevealDiv>

    <div className="skill-cards">
      {skills.groups.map((group, i) => (
        <RevealDiv key={group.title} className="skill-card" delay={i * 90}>
          <div className="skill-card-head">
            <span className="skill-card-icon" aria-hidden="true">
              <i className={`fas fa-${group.icon}`}></i>
            </span>
            <div>
              <h3 className="mono">{group.title}</h3>
              <p className="gray">{group.blurb}</p>
            </div>
          </div>
          <ul className="skill-list">
            {group.items.map((item) => (
              <li key={item} className="skill-pill">{item}</li>
            ))}
          </ul>
        </RevealDiv>
      ))}
    </div>
  </section>
);

/* Purple accent on the phrases that carry the About narrative. Longest
   phrases are tried first so overlapping phrases like "sustainable organic
   growth" win over the shorter "organic growth". */
const HIGHLIGHT_PHRASES = [
  'Answer Engine Optimization (AEO)',
  'Generative Engine Optimization (GEO)',
  'AI-powered search optimization',
  'data-driven SEO strategies',
  'technical optimization',
  'search performance analysis',
  'sustainable organic growth',
  'strategic optimization',
  '2 years of experience',
  'traditional SEO',
  'organic traffic',
  'Webdoux Pvt. Ltd.',
  'SEO Analyst',
  'organic growth',
].sort((a, b) => b.length - a.length);

const HIGHLIGHT_SET = new Set(HIGHLIGHT_PHRASES);
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const HIGHLIGHT_RE = new RegExp(
  `(${HIGHLIGHT_PHRASES.map(escapeRegExp).join('|')})`,
  'g'
);

function NeonText({ text }) {
  const parts = text.split(HIGHLIGHT_RE);
  return parts.map((part, i) =>
    HIGHLIGHT_SET.has(part) ? (
      <span key={i} className="seo-neon">
        {part}
      </span>
    ) : (
      part
    )
  );
}

const ABOUT_PARTICLES = [
  { left: '4%', top: '22%', size: 3, delay: '0s', dur: '13s' },
  { left: '11%', top: '68%', size: 2, delay: '1.6s', dur: '15s' },
  { left: '19%', top: '38%', size: 2, delay: '3.1s', dur: '17s' },
  { left: '27%', top: '82%', size: 3, delay: '0.8s', dur: '14s' },
  { left: '62%', top: '12%', size: 2, delay: '2.4s', dur: '16s' },
  { left: '71%', top: '58%', size: 3, delay: '4.2s', dur: '18s' },
  { left: '80%', top: '26%', size: 2, delay: '1.1s', dur: '15s' },
  { left: '88%', top: '74%', size: 3, delay: '3.6s', dur: '17s' },
  { left: '95%', top: '40%', size: 2, delay: '2s', dur: '14s' },
  { left: '46%', top: '90%', size: 2, delay: '5s', dur: '19s' },
];

const About = () => {
  const introWords = about.subheading.split(' ');
  const introLead = introWords.slice(0, -2).join(' ');
  const introTail = introWords.slice(-2).join(' ');

  return (
    <section id="about" className="about about-id">
      {/* Atmosphere: grid, two soft blobs, drifting motes. Decorative only and
          non-interactive, so it can never sit between the pointer and content. */}
      <div className="about-atmos" aria-hidden="true">
        <span className="about-blob about-blob-1"></span>
        <span className="about-blob about-blob-2"></span>
        <span className="about-grid"></span>
        {ABOUT_PARTICLES.map((p, i) => (
          <span
            key={i}
            className="about-particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.dur,
            }}
          ></span>
        ))}
      </div>

      <RevealDiv>
        <div className="section-header">
          <h2 className="mono"><span className="purple">#</span>{about.heading}</h2>
          <div className="line"></div>
        </div>
      </RevealDiv>

      <div className="about-editorial">
        <RevealDiv className="about-aside">
          <p className="about-kicker mono">{about.kicker}</p>
          <h3 className="about-intro">
            {introLead}
            <span className="about-intro-tail">{introTail}</span>
          </h3>
          <span className="about-rule" aria-hidden="true"></span>
          <div className="about-meta mono">
            <span>{profile.role}</span>
            <span>{profile.company}</span>
            <span>{profile.city}, India</span>
          </div>
        </RevealDiv>

        <div className="about-body">
          {about.paragraphs.map((text, i) => (
            <RevealDiv
              key={i}
              className={`about-para${i === 0 ? ' is-lead' : ''}`}
              delay={120 + i * 80}
            >
              <p className={i === 0 ? undefined : 'gray'}>
                <NeonText text={text} />
              </p>
            </RevealDiv>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', message: '' });
    window.open(`mailto:${contact.email}?subject=Hello from ${form.name}&body=${form.message}`, '_blank');
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-bg-orb" />
      <div className="contact-inner">
        <RevealDiv>
          <div className="section-header" style={{ justifyContent: 'center' }}>
            <h2 className="mono"><span className="purple">#</span>Contacts</h2>
          </div>
        </RevealDiv>
        <div className="contact-card">
          <RevealDiv className="contact-form-side" delay={80}>
            <h3 className="mono form-heading">
              <span className="purple">$</span> send_message
            </h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <input id="cf-name" name="name" value={form.name} onChange={handleChange} placeholder=" " required />
                <label htmlFor="cf-name">Name</label>
              </div>
              <div className="form-field">
                <input id="cf-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder=" " required />
                <label htmlFor="cf-email">Email</label>
              </div>
              <div className="form-field">
                <textarea id="cf-msg" name="message" value={form.message} onChange={handleChange} placeholder=" " rows="4" required />
                <label htmlFor="cf-msg">Message</label>
              </div>
              <button type="submit" className={`btn-primary mono send-btn ${sent ? 'sent' : ''}`}>
                {sent ? <><i className="fas fa-check"></i> Sent!</> : <>Send <i className="fas fa-arrow-right"></i></>}
              </button>
            </form>
          </RevealDiv>
          <div className="contact-divider" />
          <RevealDiv className="contact-info-side" delay={180}>
            <h3 className="mono form-heading">
              <span className="purple">$</span> contact_info
            </h3>
            <div className="contact-cards">
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="c-card"
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noreferrer" : undefined}
                  onClick={social.copyable ? (e) => { e.preventDefault(); copyEmail(); } : undefined}
                >
                  <div className="c-card-icon"><i className={`${social.external ? "fab" : "fas"} fa-${social.icon}`}></i></div>
                  <div className="c-card-text">
                    <span className="c-card-label mono">{social.label}</span>
                    <span className="c-card-value">{social.value}</span>
                  </div>
                  <span className="c-card-action mono">
                    {social.copyable ? (copied ? 'copied!' : 'copy') : <i className="fas fa-external-link-alt"></i>}
                  </span>
                </a>
              ))}
            </div>
          </RevealDiv>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div className="footer-brand mono">
        <span className="purple">{"</>"}</span> {profile.firstName}
      </div>
      <p className="footer-copy gray">{footer.credit} &copy; {footer.year}</p>
    </div>
  </footer>
);

export default App;
