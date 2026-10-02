import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import heroImg from './assets/hero.jpeg';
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

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return ref;
}

function RevealDiv({ className = '', children, delay = 0, ...props }) {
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

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`app ${menuOpen ? 'menu-open' : ''}`}>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrolled={scrolled} />
      <SocialLinks />
      <main className="container">
        <div className="home-screen">
          <Hero />
          <Quote />
        </div>
        <About />
        <Skills />
        <Projects onSelect={setActiveProject} />
        <Contact />
      </main>
      <Footer />
      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </div>
  );
};

const Navbar = ({ menuOpen, setMenuOpen, scrolled }) => (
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
          {navLinks.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMenuOpen(false)}>
                <span className="purple">#</span>{item.label}
              </a>
            </li>
          ))}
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
          <button
            type="button"
            className="view-all mono"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            aria-controls="projects-list"
          >
            {showAll ? 'Show less' : `View all ${projects.length}`}{' '}
            <span className="purple">{showAll ? '~>^' : '~>'}</span>
          </button>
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
      {!showAll && hidden > 0 && (
        <div className="projects-more">
          <button
            type="button"
            className="projects-more-btn mono"
            onClick={() => setShowAll(true)}
          >
            <i className="fas fa-plus"></i> {hidden} more {hidden === 1 ? 'project' : 'projects'}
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
  const { row1, row2 } = skills;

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

const AboutPanel = () => {
  const [active, setActive] = useState(0);
  const stepsRef = useRef(null);
  const total = about.process.length;

  useEffect(() => {
    const wrap = stepsRef.current;
    if (!wrap) return;
    const steps = Array.from(wrap.querySelectorAll('.seo-step'));
    let raf = 0;

    const update = () => {
      raf = 0;
      const band = window.innerHeight / 2;
      let best = 0;
      let bestDist = Infinity;
      let onScreen = false;
      steps.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) onScreen = true;
        const dist = Math.abs(rect.top + rect.height / 2 - band);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      if (onScreen) setActive(best);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const fill = total ? ((active + 1) / total) * 100 : 0;

  return (
    <div className="seo-panel">
      <div className="seo-panel-head mono">
        <span className="purple">$</span> {about.processTitle}
        <span className="seo-caret" aria-hidden="true"></span>
      </div>

      <div className="seo-steps-wrap">
        <span className="seo-rail" aria-hidden="true">
          <span className="seo-rail-fill" style={{ height: `${fill}%` }}></span>
        </span>

        <ol className="seo-steps" ref={stepsRef}>
          {about.process.map((s, i) => (
            <li
              key={s.step}
              data-index={i}
              style={{ '--i': i }}
              className={`seo-step${i <= active ? ' is-done' : ''}${i === active ? ' is-active' : ''}`}
            >
              <span className="seo-step-num mono">{s.step}</span>
              <span className="seo-step-body">
                <span className="seo-step-title">{s.title}</span>
                <span className="seo-step-detail gray">{s.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="seo-panel-head mono">
        <span className="purple">$</span> {about.toolsTitle}
        <span className="seo-caret" aria-hidden="true"></span>
      </div>
      <div className="seo-tools">
        {about.tools.map((t, i) => (
          <span key={t} className="seo-tool mono" style={{ '--i': i }}>{t}</span>
        ))}
      </div>

      <div className="seo-panel-head mono">
        <span className="purple">$</span> {about.focusTitle}
        <span className="seo-caret" aria-hidden="true"></span>
      </div>
      <div className="seo-focus">
        {about.focus.map((f, i) => (
          <span key={f} className="seo-focus-tag mono" style={{ '--i': i }}>{f}</span>
        ))}
      </div>
    </div>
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
