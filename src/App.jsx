import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import heroImg from './assets/hero.jpeg';
import {
  about,
  contact,
  footer,
  hero,
  navLinks,
  profile,
  projects,
  quote,
  skills,
  terminalLines,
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
        } else {
          el.classList.remove('visible');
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
        <Projects />
        <Contact />
      </main>
      <Footer />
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

const Hero = () => (
  <section id="home" className="hero">
    <div className="hero-glow"></div>
    <div className="hero-content">
      <p className="hero-greeting mono purple">{hero.greeting}</p>
      <h1 className="hero-title">
        <span className="purple">{profile.firstName}</span> {profile.lastName}<br />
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

const Projects = () => {
  const placeholder = (title) =>
    `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b141f"/><stop offset="1" stop-color="#2b1a35"/></linearGradient></defs><rect width="600" height="400" fill="url(#g)"/><text x="300" y="215" font-family="Helvetica,Arial,sans-serif" font-size="150" font-weight="700" fill="#8b38a4" fill-opacity="0.55" text-anchor="middle">${title.charAt(0)}</text></svg>`,
    )}`;

  return (
    <section id="projects" className="projects">
      <RevealDiv>
        <div className="section-header">
          <h2 className="mono"><span className="purple">#</span>projects</h2>
          <div className="line"></div>
          <a href="#" className="view-all mono">View all <span className="purple">~{'>'}</span></a>
        </div>
      </RevealDiv>
      <div className="projects-list">
        {projects.map((p, i) => (
          <RevealDiv key={p.title} delay={i * 150}>
            <div className="project-row">
              <div className="project-img-wrap">
                <img src={placeholder(p.title)} alt="" />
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
                <a
                  href={p.url}
                  className="project-link mono"
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit site <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </RevealDiv>
        ))}
      </div>
    </section>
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
        <TypeTerminal />
      </RevealDiv>
    </div>
  </section>
);

const TypeTerminal = () => {
  const lines = terminalLines.map((line, i) => ({
    ...line,
    delay: line.prefix ? 400 + (i % 3) * 100 : 600,
  }));

  const [visibleLines, setVisibleLines] = useState([]);
  const [typing, setTyping] = useState({});

  useEffect(() => {
    let timeouts = [];
    let charIndex = 0;
    let lineIndex = 0;
    let currentText = '';

    const typeNext = () => {
      if (lineIndex >= lines.length) return;
      const line = lines[lineIndex];

      if (line.prefix) {
        setVisibleLines(prev => [...prev, { prefix: line.prefix, text: '', isPrompt: true }]);
        setTyping(prev => ({ ...prev, [lineIndex]: true }));
        currentText = '';
        charIndex = 0;

        const typeChars = () => {
          if (charIndex < line.text.length) {
            currentText += line.text[charIndex];
            setVisibleLines(prev => {
              const updated = [...prev];
              updated[updated.length - 1] = { prefix: line.prefix, text: currentText, isPrompt: true };
              return updated;
            });
            charIndex++;
            timeouts.push(setTimeout(typeChars, 40 + Math.random() * 60));
          } else {
            setTyping(prev => ({ ...prev, [lineIndex]: false }));
            lineIndex++;
            timeouts.push(setTimeout(typeNext, line.delay));
          }
        };
        typeChars();
      } else {
        setVisibleLines(prev => [...prev, { prefix: '', text: line.text, isPrompt: false }]);
        lineIndex++;
        timeouts.push(setTimeout(typeNext, line.delay));
      }
    };

    timeouts.push(setTimeout(typeNext, 600));

    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <div className="terminal-dots">
          <span className="term-dot red" />
          <span className="term-dot yellow" />
          <span className="term-dot green" />
        </div>
        <span className="terminal-title mono">about.sh</span>
      </div>
      <div className="terminal-body">
        {visibleLines.map((ln, i) => (
          <div key={i} className={`term-line ${ln.isPrompt ? 'prompt' : 'output'}`}>
            {ln.isPrompt ? (
              <><span className="term-prompt">┌──(</span><span className="term-user">{profile.terminalUser}</span><span className="term-prompt">㉿</span><span className="term-host">{profile.terminalHost}</span><span className="term-prompt">)-[~]</span><br /><span className="term-prompt">└─$</span> <span className="term-cmd">{ln.text}</span></>
            ) : (
              <span className="term-output">{ln.text}</span>
            )}
          </div>
        ))}
        {visibleLines.length < lines.length && (
          <div className="term-line prompt">
            <span className="term-prompt">┌──(</span><span className="term-user">{profile.terminalUser}</span><span className="term-prompt">㉿</span><span className="term-host">{profile.terminalHost}</span><span className="term-prompt">)-[~]</span><br /><span className="term-prompt">└─$</span> <span className="term-cursor">▊</span>
          </div>
        )}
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
