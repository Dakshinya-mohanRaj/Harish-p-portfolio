import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import './App.css';
import heroImg from './assets/hero.jpeg';
import RevealDiv from './components/Reveal';
import Magnetic from './components/Magnetic';
import Experience from './components/Experience';
import Education from './components/Education';
import Tools from './components/Tools';
import AutomationProjects from './components/AutomationProjects';
import useScrollSpy from './hooks/useScrollSpy';
import {
  about,
  automationProjects,
  contact,
  education,
  experience,
  footer,
  getExperienceDuration,
  getReport,
  hero,
  navLinks,
  profile,
  projects,
  quote,
  resume,
  skills,
  tools,
} from './data';

const NAV_OFFSET = 72;

/* Module-level so the identity is stable across renders; the scroll-spy
   effect keys off it and would otherwise re-subscribe on every render. */
const SPY_IDS = navLinks.map((item) => item.href.replace('#', ''));

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
  );
  window.scrollTo({
    top,
    behavior: reduce ? 'auto' : 'smooth',
  });
}

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
};

function useModalHistory(modalKey, onDismiss) {
  useEffect(() => {
    if (!modalKey) return undefined;

    if (window.history.state?.modal !== modalKey) {
      window.history.pushState(
        { ...(window.history.state || {}), modal: modalKey },
        ''
      );
    }

    const onPopState = () => {
      if (window.history.state?.modal !== modalKey) {
        onDismiss();
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [modalKey, onDismiss]);

  return useCallback(() => {
    if (modalKey && window.history.state?.modal === modalKey) {
      window.history.back();
    } else {
      onDismiss();
    }
  }, [modalKey, onDismiss]);
}

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const clearProject = useCallback(() => setActiveProject(null), []);
  const clearResume = useCallback(() => setResumeOpen(false), []);
  const closeProject = useModalHistory(
    activeProject ? `project:${activeProject.slug}` : null,
    clearProject
  );
  const closeResume = useModalHistory(
    resumeOpen ? 'resume' : null,
    clearResume
  );

  const activeSection = useScrollSpy(SPY_IDS, NAV_OFFSET);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className={`app ${menuOpen ? 'menu-open' : ''}`}>
        <ScrollProgressBar />
        <Navbar
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          scrolled={scrolled}
          active={activeSection}
        />
        <SocialLinks />
        <main className="container">
          <div className="home-screen">
            <Hero onOpenResume={() => setResumeOpen(true)} />
            <Quote />
          </div>
          <About />
          <Experience />
          <Skills />
          <Tools />
          <Projects onSelect={setActiveProject} />
          <AutomationProjects />
          <Education />
          <Contact />
        </main>
        <Footer />
        <AnimatePresence>
          {activeProject && (
            <ProjectModal
              key={activeProject.slug}
              project={activeProject}
              onClose={closeProject}
            />
          )}
          {resumeOpen && (
            <ResumeModal key="resume-modal" onClose={closeResume} />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

const Navbar = ({ menuOpen, setMenuOpen, scrolled, active }) => {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen, setMenuOpen]);

  const handleNavClick = useCallback(
    (e, href) => {
      e.preventDefault();
      const id = href.replace('#', '');
      setMenuOpen(false);
      scrollToSection(id);
    },
    [setMenuOpen]
  );

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Magnetic strength={0.22} maxOffset={6}>
          <a
            href="#home"
            className="logo mono"
            onClick={(e) => handleNavClick(e, '#home')}
          >
            <span className="purple">{'</>'}</span> {profile.firstName}
          </a>
        </Magnetic>

        {/* Desktop navigation with fluid gliding active pill */}
        <nav className="nav-desktop" aria-label="Primary navigation">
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
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-active-pill"
                        transition={
                          reduce
                            ? { duration: 0.1 }
                            : { type: 'spring', stiffness: 380, damping: 30 }
                        }
                        aria-hidden="true"
                      />
                    )}
                    <span className="nav-link-inner">
                      <span className="purple">#</span>
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          className="hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
        >
          <span className={`bar ${menuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${menuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${menuOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.1 : 0.25 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              id="mobile-nav-drawer"
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={reduce ? { opacity: 0 } : { x: '100%' }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: '100%' }}
              transition={
                reduce
                  ? { duration: 0.12 }
                  : { type: 'spring', stiffness: 320, damping: 32 }
              }
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-drawer-head">
                <span className="mono gray mobile-drawer-label">
                  <span className="purple">$</span> navigate
                </span>
              </div>

              <ul className="mobile-nav-links mono">
                {navLinks.map((item, idx) => {
                  const id = item.href.replace('#', '');
                  const isActive = active === id;
                  return (
                    <motion.li
                      key={item.href}
                      initial={reduce ? false : { opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: reduce ? 0 : 0.06 + idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <a
                        href={item.href}
                        className={isActive ? 'active' : ''}
                        aria-current={isActive ? 'true' : undefined}
                        onClick={(e) => handleNavClick(e, item.href)}
                      >
                        <span className="mobile-nav-index">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>
                          <span className="purple">#</span>
                          {item.label}
                        </span>
                        {isActive && (
                          <span className="mobile-nav-badge">active</span>
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mobile-drawer-foot">
                <span className="mono gray mobile-drawer-socials-label">
                  connect
                </span>
                <div className="mobile-drawer-socials">
                  {contact.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noreferrer' : undefined}
                      aria-label={social.label}
                      onClick={() => setMenuOpen(false)}
                    >
                      <i
                        className={`${social.external ? 'fab' : 'fas'} fa-${social.icon}`}
                        aria-hidden="true"
                      ></i>
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const SocialLinks = () => (
  <div className="social-links-fixed">
    <div className="line"></div>
    {contact.socials.map((social) => (
      <Magnetic key={social.label} strength={0.35} maxOffset={8}>
        <a
          href={social.href}
          target={social.external ? '_blank' : undefined}
          rel={social.external ? 'noreferrer' : undefined}
          aria-label={social.label}
          className="social-fixed-link"
        >
          <i
            className={`${social.external ? 'fab' : 'fas'} fa-${social.icon}`}
            aria-hidden="true"
          ></i>
        </a>
      </Magnetic>
    ))}
    <div className="line"></div>
  </div>
);

/* Types the hero name out character by character, left to right.
   The finished string also lives in a visually hidden span, so the h1 is
   never empty for screen readers or for anything that reads the DOM before
   the animation finishes. Honours prefers-reduced-motion by showing the
   name immediately. Runs once on mount. */
function TypeName({ first, last, delay = 650, speed = 90 }) {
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

const Hero = ({ onOpenResume }) => {
  const reduce = useReducedMotion();

  return (
    <section id="home" className="hero">
      <div className="hero-glow" aria-hidden="true"></div>

      <motion.div
        className="hero-content"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="hero-greeting mono purple">{hero.greeting}</p>
        <h1 className="hero-title">
          <TypeName first={profile.firstName} last={profile.lastName} />
          <br />
          {hero.subheading}
        </h1>
        <p className="hero-desc gray">{hero.description}</p>

        <div className="hero-actions">
          <Magnetic strength={0.32} maxOffset={10}>
            <a
              href="#projects"
              className="btn-primary mono"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
            >
              <span>View Projects</span>
              <i className="fas fa-arrow-right btn-icon-shift" aria-hidden="true"></i>
            </a>
          </Magnetic>

          <Magnetic strength={0.28} maxOffset={8}>
            <button
              type="button"
              className="btn-ghost resume-trigger mono"
              onClick={onOpenResume}
            >
              <i className="fas fa-download" aria-hidden="true"></i>
              <span>Resume</span>
            </button>
          </Magnetic>
        </div>

        {hero.stat && (
          <div className="hero-stat-bar">
            <span className="hero-stat-pill mono">
              <span className="hero-stat-dot" aria-hidden="true"></span>
              <strong className="purple-bright">{hero.stat.value}</strong>
              <span className="gray">{hero.stat.label}</span>
            </span>
          </div>
        )}
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={reduce ? false : { opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-image-ring">
          <div className="ring r1"></div>
          <div className="ring r2"></div>
          <div className="image-wrapper-hero">
            <img
              src={heroImg}
              alt={profile.fullName}
              draggable="false"
              onError={(e) => {
                e.target.src = '/hero.jpeg';
              }}
            />
          </div>
        </div>
        {profile.available && (
          <div className="hero-badge mono">
            <span className="hero-badge-pulse" aria-hidden="true"></span>
            <span className="purple">{'<'}</span>open to work
            <span className="purple">{'/>'}</span>
          </div>
        )}
      </motion.div>
    </section>
  );
};

const Quote = () => (
  <RevealDiv className="quote-section" delay={120}>
    <div className="quote-accent"></div>
    <blockquote className="quote-text">{quote.text}</blockquote>
    <cite className="quote-author mono">— {quote.author}</cite>
  </RevealDiv>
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
  if (m.includes('automation')) return 'robot';
  if (m.includes('hospital') || m.includes('health')) return 'hospital';
  if (m.includes('solar') || m.includes('renew')) return 'solar-panel';
  if (m.includes('instrument') || m.includes('calibration')) return 'gauge-high';
  if (m.includes('construction') || m.includes('residential')) return 'building';
  if (m.includes('catering') || m.includes('wedding') || m.includes('marriage')) return 'utensils';
  return 'chart-line';
};

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= breakpoint : false
  );

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, [breakpoint]);

  return isMobile;
}

const Projects = ({ onSelect }) => {
  const reduce = useReducedMotion();
  const isMobile = useIsMobile(768);
  const ordered = PROJECT_ORDER.map((slug) =>
    projects.find((p) => p.slug === slug)
  ).filter(Boolean);
  const total = ordered.length;
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [swipedOnce, setSwipedOnce] = useState(false);
  const drag = useRef({ down: false, x: 0, y: 0, moved: false, pid: null });
  const suppressClick = useRef(false);
  const [dragX, setDragX] = useState(0);

  const go = (nextDir) => {
    setSwipedOnce(true);
    setDir(nextDir);
    setActive((i) => (i + nextDir + total) % total);
  };
  const goTo = (i) => {
    if (i === active) return;
    setSwipedOnce(true);
    const forward = (i - active + total) % total;
    const backward = (active - i + total) % total;
    setDir(forward <= backward ? 1 : -1);
    setActive(i);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    }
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
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (moved && Math.abs(dx) > 45) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
      go(dx < 0 ? 1 : -1);
    } else if (moved) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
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
    const dragShift =
      slot === 'center'
        ? dragX * 0.18
        : slot === 'left' || slot === 'right'
        ? dragX * 0.06
        : 0;
    if (slot === 'center') {
      return { x: dragShift, scale: 1, opacity: 1, zIndex: 5, rotateY: dragX * -0.012, z: 60 };
    }
    if (slot === 'left') {
      return { x: `calc(-56% + ${dragShift}px)`, scale: 0.84, opacity: 0.58, zIndex: 3, rotateY: 28, z: -120 };
    }
    if (slot === 'right') {
      return { x: `calc(56% + ${dragShift}px)`, scale: 0.84, opacity: 0.58, zIndex: 3, rotateY: -28, z: -120 };
    }
    return {
      x: dir >= 0 ? '95%' : '-95%',
      scale: 0.7,
      opacity: 0,
      zIndex: 0,
      rotateY: dir >= 0 ? -35 : 35,
      z: -220,
    };
  };

  const spring = reduce
    ? { duration: 0.2 }
    : { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 };

  return (
    <section id="projects" className="projects">
      <RevealDiv>
        <div className="section-header">
          <h2 className="mono"><span className="purple">#</span>Projects</h2>
          <div className="line"></div>
        </div>
      </RevealDiv>

      <div className="deck" onKeyDown={onKeyDown}>
        {isMobile ? (
          <div
            className="mobile-deck-viewport"
            role="region"
            aria-roledescription="carousel"
            aria-label="Project showcase"
          >
            <div
              className="mobile-deck-stack"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
            >
              {ordered.map((p, i) => {
                const depth = (i - active + total) % total;
                const isFront = depth === 0;
                const isBack1 = depth === 1;
                const isBack2 = depth === 2;
                const isVisible = depth <= 2;

                const report = getReport(p);
                const shots = report ? report.reduce((a, s) => a + s.images.length, 0) : 0;
                const sections = report ? report.length : 0;
                const hasLive = Boolean(p.liveUrl);

                const anim = reduce
                  ? {
                      y: isFront ? 0 : isBack1 ? 12 : 22,
                      scale: isFront ? 1 : isBack1 ? 0.94 : 0.88,
                      opacity: isVisible ? (isFront ? 1 : isBack1 ? 0.85 : 0.6) : 0,
                      x: 0,
                      rotate: 0,
                    }
                  : isFront
                  ? {
                      x: dragX * 0.45,
                      y: 0,
                      scale: 1,
                      rotate: dragX * 0.03,
                      opacity: 1,
                    }
                  : isBack1
                  ? {
                      x: 0,
                      y: 14,
                      scale: 0.94,
                      rotate: 0,
                      opacity: 0.88,
                    }
                  : isBack2
                  ? {
                      x: 0,
                      y: 27,
                      scale: 0.88,
                      rotate: 0,
                      opacity: 0.62,
                    }
                  : {
                      x: 0,
                      y: 32,
                      scale: 0.84,
                      rotate: 0,
                      opacity: 0,
                    };

                const zIndex = total - depth;

                return (
                  <motion.article
                    key={p.slug}
                    className={`mobile-project-card ${isFront ? 'is-front' : 'is-behind'}`}
                    animate={anim}
                    transition={
                      reduce
                        ? { duration: 0.16 }
                        : { type: 'spring', stiffness: 290, damping: 26, mass: 0.85 }
                    }
                    style={{
                      zIndex,
                      transformOrigin: 'bottom center',
                      pointerEvents: isVisible ? 'auto' : 'none',
                    }}
                    aria-hidden={!isFront}
                    onClick={() => {
                      if (suppressClick.current) return;
                      if (isFront) {
                        if (hasLive) window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
                        else onSelect(p);
                      } else if (isVisible) {
                        go(depth);
                      }
                    }}
                  >
                    <div className="mobile-project-media">
                      <img
                        src={p.cardImage}
                        alt={`${p.title} preview`}
                        loading="lazy"
                        draggable="false"
                      />
                      <div className="deck-card-media-scrim" aria-hidden="true"></div>
                      <div className="deck-card-badge mono">
                        <i className={`fas fa-${projectIcon(p)}`} aria-hidden="true"></i>
                        <span>
                          {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    <div className="mobile-project-body">
                      <p className="deck-card-category mono">
                        <span className="purple" aria-hidden="true">//</span> {p.meta}
                      </p>
                      <h3 className="mobile-project-title">{p.title}</h3>
                      <p className="mobile-project-desc gray">{p.desc}</p>

                      <div className="mobile-project-metrics">
                        {p.metrics.map((m) => (
                          <div key={m.label} className="deck-metric">
                            <span className="deck-metric-value mono">{m.value}</span>
                            <span className="deck-metric-label">{m.label}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mobile-project-foot">
                        {report ? (
                          <span className="deck-report-meta mono gray">
                            <i className="fas fa-file-lines" aria-hidden="true"></i>
                            {`${sections} sections · ${shots} shots`}
                          </span>
                        ) : hasLive ? (
                          <span className="deck-report-meta mono gray">
                            <i className="fas fa-globe" aria-hidden="true"></i>
                            Live project
                          </span>
                        ) : (
                          <span className="deck-report-meta mono gray">
                            <i className="fas fa-file-lines" aria-hidden="true"></i>
                            Report coming soon
                          </span>
                        )}
                        {hasLive ? (
                          <a
                            className="deck-view-btn mobile-view-btn mono"
                            href={p.liveUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            onClick={(e) => e.stopPropagation()}
                            tabIndex={isFront ? 0 : -1}
                            aria-label={`Open live site for ${p.title}`}
                          >
                            Live Site <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                          </a>
                        ) : (
                          <button
                            type="button"
                            className="deck-view-btn mobile-view-btn mono"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelect(p);
                            }}
                            tabIndex={isFront ? 0 : -1}
                            aria-label={`View SEO report for ${p.title}`}
                          >
                            View Report <i className="fas fa-arrow-right" aria-hidden="true"></i>
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="deck-stage-wrap">
            <Magnetic strength={0.35} maxOffset={8} className="deck-nav-magnet deck-nav-prev-wrap">
              <button
                type="button"
                className="deck-nav deck-nav-prev"
                onClick={() => go(-1)}
                aria-label="Previous project"
              >
                <i className="fas fa-arrow-left" aria-hidden="true"></i>
              </button>
            </Magnetic>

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
                  const hasLive = Boolean(p.liveUrl);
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
                        if (hasLive && isActive) window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
                        else if (isActive) onSelect(p);
                        else goTo(i);
                      }}
                    >
                      <div className="deck-card-glow" aria-hidden="true"></div>
                      <div className="deck-card-media">
                        <img src={p.cardImage} alt={`${p.title} preview`} loading="lazy" draggable="false" />
                        <div className="deck-card-media-scrim" aria-hidden="true"></div>
                        <div className="deck-card-badge mono">
                          <i className={`fas fa-${projectIcon(p)}`} aria-hidden="true"></i>
                          <span>
                            {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                          </span>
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
                          {report ? (
                            <span className="deck-report-meta mono gray">
                              <i className="fas fa-file-lines" aria-hidden="true"></i>
                              {`${sections} sections · ${shots} shots`}
                            </span>
                          ) : hasLive ? (
                            <span className="deck-report-meta mono gray">
                              <i className="fas fa-globe" aria-hidden="true"></i>
                              Live project
                            </span>
                          ) : (
                            <span className="deck-report-meta mono gray">
                              <i className="fas fa-file-lines" aria-hidden="true"></i>
                              Report coming soon
                            </span>
                          )}
                          {hasLive ? (
                            <Magnetic strength={0.25} maxOffset={6}>
                              <a
                                className="deck-view-btn mono"
                                href={p.liveUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                onClick={(e) => e.stopPropagation()}
                                aria-label={`Open live site for ${p.title}`}
                                tabIndex={isActive ? 0 : -1}
                              >
                                Live Site <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                              </a>
                            </Magnetic>
                          ) : (
                            <Magnetic strength={0.25} maxOffset={6}>
                              <button
                                type="button"
                                className="deck-view-btn mono"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onSelect(p);
                                }}
                                aria-label={`View SEO report for ${p.title}`}
                                tabIndex={isActive ? 0 : -1}
                              >
                                View Report <i className="fas fa-arrow-right" aria-hidden="true"></i>
                              </button>
                            </Magnetic>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>

            <Magnetic strength={0.35} maxOffset={8} className="deck-nav-magnet deck-nav-next-wrap">
              <button
                type="button"
                className="deck-nav deck-nav-next"
                onClick={() => go(1)}
                aria-label="Next project"
              >
                <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </button>
            </Magnetic>
          </div>
        )}

        {/* Controls row: on mobile, prev/next buttons pair cleanly around the dots */}
        <div className="deck-controls-bar">
          <button
            type="button"
            className="deck-nav-mobile"
            onClick={() => go(-1)}
            aria-label="Previous project"
          >
            <i className="fas fa-arrow-left" aria-hidden="true"></i>
          </button>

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

          <button
            type="button"
            className="deck-nav-mobile"
            onClick={() => go(1)}
            aria-label="Next project"
          >
            <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>

        {isMobile ? (
          <AnimatePresence mode="wait">
            {!swipedOnce && (
              <motion.div
                key="swipe-demo"
                className="mobile-swipe-demo mono"
                aria-hidden="true"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="mobile-swipe-track">
                  <i className="fas fa-chevron-left mobile-swipe-chevron" aria-hidden="true"></i>
                  <motion.span
                    className="mobile-swipe-hand"
                    animate={
                      reduce
                        ? undefined
                        : {
                            x: [-14, 14, -14],
                            rotate: [-10, 10, -10],
                          }
                    }
                    transition={
                      reduce
                        ? undefined
                        : {
                            duration: 1.9,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                  >
                    <i className="fas fa-hand-pointer" aria-hidden="true"></i>
                  </motion.span>
                  <i className="fas fa-chevron-right mobile-swipe-chevron" aria-hidden="true"></i>
                </span>
                <span className="mobile-swipe-label">Swipe cards to explore</span>
              </motion.div>
            )}
          </AnimatePresence>
        ) : (
          <p className="deck-hint mono gray" aria-hidden="true">
            <i className="fas fa-arrows-left-right"></i> drag or use arrows
          </p>
        )}
      </div>
    </section>
  );
};

const ProjectModal = ({ project, onClose }) => {
  const reduce = useReducedMotion();
  const report = getReport(project);
  const shots = report ? report.reduce((a, s) => a + s.images.length, 0) : 0;
  const bodyRef = useRef(null);
  const closeRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  const jumpTo = (i) => {
    const body = bodyRef.current;
    if (!body) return;
    const target = body.querySelector(`[data-section="${i}"]`);
    if (target) body.scrollTo({ top: target.offsetTop - 8, behavior: reduce ? 'auto' : 'smooth' });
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
    <motion.div
      className="project-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.1 : 0.22 }}
      onClick={onClose}
    >
      <motion.div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
        transition={
          reduce
            ? { duration: 0.12 }
            : { type: 'spring', stiffness: 320, damping: 30 }
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className="project-modal-head">
          <div className="project-modal-headtext">
            <h3 className="project-modal-title">{project.title}</h3>
            <p className="project-modal-meta mono gray">{project.meta}</p>
          </div>
          <div className="project-modal-head-actions">
            {project.liveUrl && (
              <Magnetic strength={0.25} maxOffset={5}>
                <a
                  className="project-modal-close mono"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open live site for ${project.title}`}
                >
                  <span>live site</span>
                  <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                </a>
              </Magnetic>
            )}
            <Magnetic strength={0.25} maxOffset={5}>
              <button
                ref={closeRef}
                type="button"
                className="project-modal-close mono"
                onClick={onClose}
                aria-label="Close"
              >
                <span>close</span>
                <i className="fas fa-xmark" aria-hidden="true"></i>
              </button>
            </Magnetic>
          </div>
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
                    <span className="project-metric-value mono purple-bright">{m.value}</span>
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
      </motion.div>
    </motion.div>
  );
};

const ResumeModal = ({ onClose }) => {
  const reduce = useReducedMotion();
  const closeRef = useRef(null);
  const clientProjects = projects.filter((p) => p.slug !== 'seo-automation');

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  return (
    <motion.div
      className="project-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.1 : 0.22 }}
      onClick={onClose}
    >
      <motion.div
        className="project-modal resume-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${profile.fullName} resume`}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
        transition={
          reduce
            ? { duration: 0.12 }
            : { type: 'spring', stiffness: 320, damping: 30 }
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className="project-modal-head">
          <div className="project-modal-headtext">
            <h3 className="project-modal-title">{profile.fullName} — Resume</h3>
            <p className="project-modal-meta mono gray">
              {profile.role} · {profile.company} · {profile.city}, India
            </p>
          </div>
          <div className="project-modal-head-actions">
            <Magnetic strength={0.22} maxOffset={5}>
              <a
                className="project-modal-close resume-action-view mono"
                href={resume.url}
                target="_blank"
                rel="noreferrer noopener"
              >
                <i className="fas fa-eye" aria-hidden="true"></i>
                <span>View PDF</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.22} maxOffset={5}>
              <a
                className="resume-action-download mono"
                href={resume.url}
                download={resume.fileName}
              >
                <i className="fas fa-download" aria-hidden="true"></i>
                <span>Download</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.25} maxOffset={5}>
              <button
                ref={closeRef}
                type="button"
                className="project-modal-close mono"
                onClick={onClose}
                aria-label="Close resume"
              >
                esc <i className="fas fa-xmark" aria-hidden="true"></i>
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="project-modal-body resume-body">
          <div className="resume-sheet">
            <div className="resume-contact-strip mono gray">
              <span><i className="fas fa-location-dot purple" aria-hidden="true"></i> {profile.city}, India</span>
              <span><i className="fas fa-envelope purple" aria-hidden="true"></i> {contact.email}</span>
              <a href={contact.socials[1].href} target="_blank" rel="noreferrer">
                <i className="fab fa-linkedin-in purple" aria-hidden="true"></i> LinkedIn
              </a>
            </div>

            <section className="resume-section">
              <h4 className="resume-section-title mono"><span className="purple">#</span>Profile</h4>
              <p className="resume-text gray">{about.paragraphs.slice(0, 3).join(' ')}</p>
            </section>

            <section className="resume-section">
              <h4 className="resume-section-title mono"><span className="purple">#</span>Experience</h4>
              <div className="resume-list">
                {experience.map((job) => {
                  const duration = job.startDate
                    ? getExperienceDuration(job.startDate)
                    : job.duration;
                  return (
                  <div key={job.org} className="resume-item">
                    <div className="resume-item-head">
                      <strong>{job.role} — {job.org}</strong>
                      <span className="mono gray">{job.period}{duration ? ` · ${duration}` : ''}</span>
                    </div>
                    <p className="resume-item-sub gray">{job.type} · {job.workMode} · {job.location}</p>
                    {job.tags.length > 0 && (
                      <p className="resume-item-tags gray">{job.tags.join(' · ')}</p>
                    )}
                  </div>
                  );
                })}
              </div>
            </section>

            <section className="resume-section">
              <h4 className="resume-section-title mono"><span className="purple">#</span>Skills &amp; Tools</h4>
              <div className="resume-skills-grid">
                {skills.groups.map((g) => (
                  <div key={g.title} className="resume-skill-block">
                    <strong className="mono">{g.title}</strong>
                    <p className="gray">{g.items.join(', ')}</p>
                  </div>
                ))}
              </div>
              <p className="resume-tools-line gray">
                <strong className="mono">Tools:</strong>{' '}
                {[...tools.google, ...tools.seo].map((t) => t.name).join(' · ')} · Looker Studio
              </p>
            </section>

            <section className="resume-section">
              <h4 className="resume-section-title mono"><span className="purple">#</span>Key Projects</h4>
              <div className="resume-list">
                {automationProjects.map((a) => (
                  <div key={a.slug} className="resume-item">
                    <div className="resume-item-head">
                      <strong>{a.title}</strong>
                      <span className="mono purple-bright">{a.domain}</span>
                    </div>
                    <p className="resume-text gray">{a.desc}</p>
                  </div>
                ))}
                {clientProjects.map((p) => (
                  <div key={p.slug} className="resume-item">
                    <div className="resume-item-head">
                      <strong>{p.title}</strong>
                      <span className="mono gray">{p.meta}</span>
                    </div>
                    <p className="resume-text gray">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="resume-section">
              <h4 className="resume-section-title mono"><span className="purple">#</span>Education</h4>
              {education.map((e) => (
                <div key={e.org} className="resume-item">
                  <div className="resume-item-head">
                    <strong>{e.degree}, {e.field}</strong>
                    <span className="mono purple-bright">{e.score}</span>
                  </div>
                  <p className="resume-item-sub gray">{e.org} · {e.period}</p>
                </div>
              ))}
            </section>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Skills = () => {
  const isMobile = useIsMobile(768);
  const reduce = useReducedMotion();
  const [activeTab, setActiveTab] = useState(0);
  const activeGroup = skills.groups[activeTab] || skills.groups[0];

  return (
    <section id="skills" className="skills">
      <RevealDiv>
        <div className="section-header">
          <h2 className="mono"><span className="purple">#</span>Skills</h2>
          <div className="line"></div>
        </div>
      </RevealDiv>

      {isMobile ? (
        <div className="skills-mobile">
          <div className="skills-tabs" role="tablist" aria-label="Skill categories">
            {skills.groups.map((group, i) => {
              const isSelected = i === activeTab;
              return (
                <button
                  key={group.title}
                  type="button"
                  role="tab"
                  id={`skill-tab-${i}`}
                  aria-selected={isSelected}
                  aria-controls="skill-tabpanel"
                  className={`skill-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(i)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skill-tab-active"
                      className="skill-tab-bg"
                      transition={
                        reduce
                          ? { duration: 0.1 }
                          : { type: 'spring', stiffness: 360, damping: 30 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  <span className="skill-tab-inner">
                    <span className="skill-tab-top">
                      <span className="skill-tab-icon" aria-hidden="true">
                        <i className={`fas fa-${group.icon}`}></i>
                      </span>
                      <span className="skill-tab-count mono">{group.items.length}</span>
                    </span>
                    <span className="skill-tab-title">{group.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeGroup.title}
              id="skill-tabpanel"
              role="tabpanel"
              aria-labelledby={`skill-tab-${activeTab}`}
              className="skill-card skill-card-mobile"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="skill-card-head">
                <span className="skill-card-icon" aria-hidden="true">
                  <i className={`fas fa-${activeGroup.icon}`}></i>
                </span>
                <div>
                  <h3 className="mono">{activeGroup.title}</h3>
                  <p className="gray">{activeGroup.blurb}</p>
                </div>
              </div>
              <ul className="skill-list">
                {activeGroup.items.map((item) => (
                  <li key={item} className="skill-pill">{item}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <div className="skill-cards">
          {skills.groups.map((group, i) => (
            <RevealDiv key={group.title} className="skill-card" delay={i * 80}>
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
      )}
    </section>
  );
};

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
  'Automation',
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
            {introLead}{' '}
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
              delay={90 + i * 70}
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
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', message: '' });
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-bg-orb" aria-hidden="true" />
      <div className="contact-inner">
        <RevealDiv>
          <div className="section-header section-header-centered">
            <h2 className="mono"><span className="purple">#</span>Contacts</h2>
          </div>
        </RevealDiv>
        <div className="contact-card">
          <RevealDiv className="contact-form-side" delay={70}>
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
              <Magnetic strength={0.26} maxOffset={8} className="send-btn-magnet">
                <button type="submit" className={`btn-primary mono send-btn ${sent ? 'sent' : ''}`}>
                  {sent ? (
                    <>
                      <i className="fas fa-check" aria-hidden="true"></i> Sent!
                    </>
                  ) : (
                    <>
                      Send <i className="fas fa-arrow-right btn-icon-shift" aria-hidden="true"></i>
                    </>
                  )}
                </button>
              </Magnetic>
            </form>
          </RevealDiv>
          <div className="contact-divider" aria-hidden="true" />
          <RevealDiv className="contact-info-side" delay={140}>
            <h3 className="mono form-heading">
              <span className="purple">$</span> contact_info
            </h3>
            <div className="contact-cards">
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className={`c-card ${social.copyable && copied ? 'is-copied' : ''}`}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noreferrer' : undefined}
                  aria-label={
                    social.copyable
                      ? copied
                        ? 'Email copied to clipboard'
                        : `Copy ${social.label}: ${social.value}`
                      : `${social.label}: ${social.value}`
                  }
                  title={social.copyable ? (copied ? 'Copied!' : `Copy ${social.value}`) : social.label}
                  onClick={
                    social.copyable
                      ? (e) => {
                          e.preventDefault();
                          copyEmail();
                        }
                      : undefined
                  }
                >
                  <div className="c-card-icon">
                    <i
                      className={
                        social.copyable && copied
                          ? 'fas fa-check'
                          : `${social.external ? 'fab' : 'fas'} fa-${social.icon}`
                      }
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div className="c-card-text">
                    <span className="c-card-label mono">{social.label}</span>
                    <span className="c-card-value">{social.value}</span>
                  </div>
                  <span className="c-card-action mono">
                    {social.copyable ? (
                      copied ? 'copied!' : 'copy'
                    ) : (
                      <i className="fas fa-external-link-alt" aria-hidden="true"></i>
                    )}
                  </span>
                </a>
              ))}
            </div>
            {copied && (
              <p className="contact-copied-note mono" role="status">
                <i className="fas fa-check" aria-hidden="true"></i> Email copied
              </p>
            )}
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
        <span className="purple">{'</>'}</span> {profile.firstName}
      </div>
      <p className="footer-copy gray">
        {footer.credit} &copy; {footer.year}
      </p>
    </div>
  </footer>
);

export default App;
