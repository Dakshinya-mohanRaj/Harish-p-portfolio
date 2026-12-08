import RevealDiv from './Reveal';
import Magnetic from './Magnetic';
import { automationProjects } from '../data';

const AutomationProjects = () => {
  const isSingle = automationProjects.length === 1;

  return (
    <section id="seo-automation" className="seo-automation">
      <RevealDiv>
        <div className="section-header">
          <h2 className="mono">
            <span className="purple">#</span>SEO Automation Project
          </h2>
          <div className="line"></div>
        </div>
      </RevealDiv>

      <div className={`auto-grid ${isSingle ? 'is-single' : ''}`}>
        {automationProjects.map((item, i) => (
          <RevealDiv key={item.slug} delay={i * 90}>
            <article className={`auto-card ${item.image ? 'has-media' : ''} ${isSingle ? 'is-featured' : ''}`}>
              {item.image && (
                <div className="auto-media-col">
                  <a
                    href={item.link || undefined}
                    target={item.link ? '_blank' : undefined}
                    rel={item.link ? 'noreferrer' : undefined}
                    className="auto-media-frame"
                    aria-label={item.link ? `Open ${item.title} live website` : item.title}
                  >
                    <div className="auto-browser-bar" aria-hidden="true">
                      <span className="auto-browser-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                      </span>
                      <span className="auto-browser-url mono">
                        <i className="fas fa-lock" aria-hidden="true"></i>
                        {item.domain || item.slug}
                      </span>
                    </div>
                    <div className="auto-media-img-wrap">
                      <img
                        src={item.image}
                        alt={`${item.title} homepage preview`}
                        loading="lazy"
                        draggable="false"
                      />
                      <div className="auto-media-scrim" aria-hidden="true"></div>
                    </div>
                  </a>

                  {item.apis && item.apis.length > 0 && (
                    <div className="auto-apis-box">
                      <span className="auto-apis-label mono">
                        <span className="purple" aria-hidden="true">$</span> API Endpoints
                      </span>
                      <div className="auto-apis-list">
                        {item.apis.map((endpoint) => (
                          <code key={endpoint} className="auto-api-chip mono">
                            {endpoint}
                          </code>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="auto-content-col">
                <div className="auto-card-top">
                  <div className="auto-card-id">
                    <span className="auto-card-icon" aria-hidden="true">
                      <i className={`fas fa-${item.icon || 'bolt'}`}></i>
                    </span>
                    <div className="auto-card-meta-wrap">
                      <span className="auto-card-cat mono">
                        <span className="purple" aria-hidden="true">//</span> {item.category}
                      </span>
                      <span className="auto-card-index mono gray">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                  {item.status && (
                    <span className="auto-status mono">
                      <span className="auto-status-dot" aria-hidden="true"></span>
                      {item.status}
                    </span>
                  )}
                </div>

                <div className="auto-card-main">
                  <h3 className="auto-card-title">{item.title}</h3>
                  <p className="auto-card-desc gray">{item.desc}</p>
                </div>

                {item.steps && item.steps.length > 0 && (
                  <div className="auto-flow" aria-label="Automation workflow steps">
                    {item.steps.map((step, si) => (
                      <div key={step} className="auto-flow-item">
                        <span className="auto-flow-node mono">
                          <span className="auto-flow-step">{si + 1}</span>
                          {step}
                        </span>
                        {si < item.steps.length - 1 && (
                          <i className="fas fa-arrow-right auto-flow-arrow" aria-hidden="true"></i>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {item.metrics && item.metrics.length > 0 && (
                  <div className="auto-metrics">
                    {item.metrics.map((m) => (
                      <div key={m.label} className="auto-metric">
                        <span className="auto-metric-value mono">{m.value}</span>
                        <span className="auto-metric-label">{m.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="auto-card-foot">
                  {item.tags && item.tags.length > 0 && (
                    <div className="auto-tags">
                      {item.tags.map((tag) => (
                        <span key={tag} className="tech-tag mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.link && (
                    <Magnetic strength={0.25} maxOffset={6}>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="deck-view-btn auto-link-btn mono"
                      >
                        {item.linkLabel || 'Visit Live Site'}{' '}
                        <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                      </a>
                    </Magnetic>
                  )}
                </div>
              </div>
            </article>
          </RevealDiv>
        ))}
      </div>
    </section>
  );
};

export default AutomationProjects;
