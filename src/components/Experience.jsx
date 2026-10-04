import RevealDiv from './Reveal';
import { experience } from '../data';
import './ExperienceEducation.css';

const Experience = () => (
  <section id="experience" className="experience">
    <RevealDiv>
      <div className="section-header">
        <h2 className="mono"><span className="purple">#</span>experience</h2>
        <div className="line"></div>
      </div>
    </RevealDiv>

    <div className="exp-list">
      {experience.map((job, i) => (
        <RevealDiv key={job.org} delay={i * 120}>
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
                <h3 className="exp-role">{job.role}</h3>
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

              <p className="exp-detail gray">{job.detail}</p>

              {job.tags && job.tags.length > 0 && (
                <div className="exp-tags">
                  {job.tags.map((t, j) => (
                    <span key={j} className="tech-tag mono">{t}</span>
                  ))}
                </div>
              )}
            </div>
          </article>
        </RevealDiv>
      ))}
    </div>
  </section>
);

export default Experience;