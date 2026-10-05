import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import './App.css';
import heroImg from './assets/hero.jpeg';
import RevealDiv from './components/Reveal';
import Experience from './components/Experience';
import Education from './components/Education';
import useScrollSpy from './hooks/useScrollSpy';
import useScrollProgress from './hooks/useScrollProgress';

/* Module-level so the identity is stable across renders; the scroll-spy
   effect keys off it and would otherwise re-subscribe on every render. */
const SPY_IDS = navLinks.map((item) => item.href.replace('#', ''));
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
  serpFeatures,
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

const Projects = ({ onSelect }) => {
  const [showAll, setShowAll] = useState(false);
  const PREVIEW = 3;
  const visible = showAll ? projects : projects.slice(0, PREVIEW);
  const hidden = projects.length - PREVIEW;

  /* Collapsing removes rows that sit *above* the button, so the page gets
     shorter and everything below the button slides up under a scroll
     position that never changes. The result is that clicking "Show less"
     appears to fling the viewport down to the contact section.
     Remember where the button was on screen, then put it back in the same
     spot once the new row set has been committed. useLayoutEffect runs
     after the DOM change but before paint, so there is no visible jump. */
  const moreRef = useRef(null);
  const anchorTop = useRef(null);

  const toggleAll = () => {
    const btn = moreRef.current;
    anchorTop.current = btn ? btn.getBoundingClientRect().top : null;
    setShowAll((v) => !v);
  };

  useLayoutEffect(() => {
    const btn = moreRef.current;
    if (anchorTop.current === null || !btn) return;
    const delta = btn.getBoundingClientRect().top - anchorTop.current;
    anchorTop.current = null;
    /* behavior:'auto' overrides the page's smooth scrolling, which would
       otherwise animate the correction and look like a second jump. */
    if (delta) window.scrollBy({ top: delta, left: 0, behavior: 'auto' });
  }, [showAll]);

  const thumb = (p) => {
    if (p.cardImage) return p.cardImage;
    const report = getReport(p);
    const first = report && report.find((s) => s.images.length)?.images[0];
    return first
      ? first.src
      : `data:image/svg+xml,${encodeURIComponent(
          `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#1b141f"/><text x="300" y="215" font-family="Helvetica,Arial,sans-serif" font-size="150" font-weight="700" fill="#8b38a4" fill-opacity="0.55" text-anchor="middle">${p.title.charAt(0)}</text></svg>`,
        )}`;
  };

  return (
    <section id="projects" className="projects">
      <RevealDiv>
        <div className="section-header">
          <h2 className="mono"><span className="purple">#</span>projects</h2>
          <div className="line"></div>
        </div>
      </RevealDiv>
      <div className="projects-list" id="projects-list">
        {visible.map((p, i) => (
          <RevealDiv key={p.title} delay={i * 150}>
            <div
              className="project-row is-clickable"
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`Open details for ${p.title}`}
              onClick={() => onSelect(p)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(p);
                }
              }}
            >
              <div className="project-img-wrap">
                <img src={thumb(p)} alt="" loading="lazy" />
                <div className="project-img-overlay"></div>
              </div>
              <div className="project-info">
                <div className="project-tech-row">
                  {p.tech.map((t, j) => (
                    <span key={j} className="tech-tag mono">{t}</span>
                  ))}
                </div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc gray">{p.desc}</p>
                <span className="project-link mono">
                  View details <i className="fas fa-arrow-right"></i>
                </span>
              </div>
            </div>
          </RevealDiv>
        ))}
      </div>
      {/* Single control for both directions. It stays put after expanding so
          the list can be collapsed again — rendering it only while collapsed
          (the old behaviour) left no way back. */}
      {hidden > 0 && (
        <div className="projects-more">
          <button
            type="button"
            ref={moreRef}
            className="projects-more-btn mono"
            onClick={toggleAll}
            aria-expanded={showAll}
            aria-controls="projects-list"
          >
            <i className={`fas ${showAll ? 'fa-minus' : 'fa-plus'}`}></i>{' '}
            {showAll
              ? 'Show less'
              : `${hidden} more ${hidden === 1 ? 'project' : 'projects'}`}
          </button>
        </div>
      )}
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

const Skills = () => {
  const { row1, row2, groups } = skills;

  const SkillTile = ({ icon, name, color }) => (
    <div className="skill-tile" style={{ '--skill-color': color }}>
      <i className={`fab fa-${icon}`}></i>
      <span className="mono">{name}</span>
    </div>
  );

  return (
    <section id="skills" className="skills">
      <RevealDiv>
        <div className="section-header">
          <h2 className="mono"><span className="purple">#</span>skills</h2>
          <div className="line"></div>
        </div>
      </RevealDiv>

      {/* Grouped cards rather than the marquee alone. The marquee is only
          190px tall on its own, which is thin enough that it shared a
          viewport with the Experience section above and the two read as one
          block. Static cards give Skills real height and leave the skill
          names as scannable text instead of text scrolling past. */}
      <div className="skill-groups">
        {groups.map((group, i) => (
          <RevealDiv key={group.title} className="skill-group" delay={i * 90}>
            <div className="skill-group-head">
              <h3 className="mono">
                <i className={`fas fa-${group.icon}`}></i>
                <span className="purple">//</span> {group.title}
              </h3>
              <p className="gray">{group.blurb}</p>
            </div>
            <div className="skill-group-list">
              {group.items.map((s) => (
                <span
                  key={s.name}
                  className="skill-chip"
                  style={{ '--skill-color': s.color }}
                >
                  <i className={`fab fa-${s.icon}`}></i>
                  <span className="mono">{s.name}</span>
                </span>
              ))}
            </div>
            {/* Desktop only: a closer line that fades up at the bottom of the
                card on hover. The space is always reserved so revealing it
                changes no layout height, and display:none on small screens so
                mobile is byte-for-byte what it was before. */}
            <p className="skill-group-foot gray">{group.detail}</p>
          </RevealDiv>
        ))}
      </div>

      <div className="marquee-wrap">
        <div className="marquee-row marquee-lr">
          <div className="marquee-track">
            {[...row1, ...row1, ...row1].map((s, i) => (
              <SkillTile key={i} {...s} />
            ))}
          </div>
        </div>
        <div className="marquee-row marquee-rl">
          <div className="marquee-track">
            {[...row2, ...row2, ...row2].map((s, i) => (
              <SkillTile key={i} {...s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="about" className="about">
    <RevealDiv>
      <div className="section-header">
        <h2 className="mono"><span className="purple">#</span>{about.heading}</h2>
        <div className="line"></div>
      </div>
    </RevealDiv>
    <div className="about-layout">
      <RevealDiv className="about-text" delay={100}>
        <p className="about-intro">{about.intro}</p>
        {about.paragraphs.map((text, i) => (
          <p key={i} className="gray">
            {text}
          </p>
        ))}
      </RevealDiv>
      <RevealDiv className="about-visual" delay={300}>
        <AboutPanel />
      </RevealDiv>
    </div>
  </section>
);

const SERP_QUERY = 'seo analyst chennai';

/* Types the mock search query out character by character once the panel is
   in view. The finished string also sits in a visually hidden span, so the
   query is never missing for screen readers or for anything that reads the
   DOM before the animation finishes. Honours prefers-reduced-motion by
   rendering it immediately. Runs once on mount. */
function AboutPanel() {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(SERP_QUERY);
      setDone(true);
      return;
    }

    let i = 0;
    let interval = null;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setTyped(SERP_QUERY.slice(0, i));
        if (i >= SERP_QUERY.length) {
          setDone(true);
          clearInterval(interval);
          interval = null;
        }
      }, 70);
    }, 700);

    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
    };
  }, []);

  return (
    <div className="serp-card">
      <div className="serp-chrome">
        <span className="serp-dots" aria-hidden="true">
          <span className="serp-dot"></span>
          <span className="serp-dot"></span>
          <span className="serp-dot"></span>
        </span>
        <span className="serp-url mono">google.com/search</span>
        <span className="serp-tag mono">illustrative</span>
      </div>

      <div className="serp-query">
        <i className="fas fa-magnifying-glass serp-search" aria-hidden="true"></i>
        <span className="sr-only">{SERP_QUERY}</span>
        <span className="serp-typed" aria-hidden="true">
          {typed}
          {!done && <span className="seo-caret" />}
        </span>
      </div>

      <div className="serp-body">
        <div className="serp-result">
          <span className="serp-rank mono">1</span>
          <div className="serp-result-body">
            <p className="serp-site mono">
              {profile.terminalUser}.{profile.terminalHost}
            </p>
            <p className="serp-title">
              {profile.fullName} &mdash; {profile.role}
            </p>
            <p className="serp-snippet gray">
              <span className="purple">{about.stat.value}</span> {about.stat.label} &mdash;{' '}
              {about.process[0].title.toLowerCase()}, {about.process[2].title.toLowerCase()}{' '}
              and {about.process[4].title.toLowerCase()}.
            </p>
          </div>
        </div>

        <p className="serp-paa-head mono">
          <span className="purple">?</span> people also ask
        </p>
        <div className="serp-paa">
          {serpFeatures.map((f, i) => (
            <div key={f.q} className="serp-paa-row" style={{ '--i': i }}>
              <span className="serp-paa-q">{f.q}</span>
              <span className="serp-paa-a mono gray">{f.a}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="serp-foot mono">
        <span className="purple">$</span> serp_features
        <span className="serp-focus">
          {about.focus.map((f) => (
            <span key={f} className="serp-focus-tag">{f}</span>
          ))}
        </span>
      </div>
    </div>
  );
}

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
            <h2 className="mono"><span className="purple">#</span>contacts</h2>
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
