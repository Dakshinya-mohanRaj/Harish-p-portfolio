import RevealDiv from './Reveal';
import { education } from '../data';
import './ExperienceEducation.css';

const Education = () => (
  <section id="education" className="education">
    <RevealDiv>
      <div className="section-header">
        <h2 className="mono"><span className="purple">#</span>Education</h2>
        <div className="line"></div>
      </div>
    </RevealDiv>

    <div className="edu-list">
      {education.map((entry, i) => (
        <RevealDiv key={entry.org} delay={i * 120}>
          <article className="edu-card">
            {/* Same square slot as the experience cards, so the two sections
                read as one system. `.edu-logo` only exists to hook the mobile
                sizing override; the look comes from `.exp-logo`. */}
            {entry.logo && (
              <span className="exp-logo edu-logo" aria-hidden="true">
                <img src={entry.logo} alt="" loading="lazy" />
              </span>
            )}
            <div className="edu-body">
              <div className="exp-top">
                <h3 className="edu-degree">{entry.degree}</h3>
                <span className="exp-period mono">
                  {entry.period}
                  {entry.duration ? <span className="gray"> &middot; {entry.duration}</span> : null}
                </span>
              </div>
              <p className="exp-org mono">
                <span className="purple">@</span> {entry.org}
                {entry.location ? <span className="gray"> &middot; {entry.location}</span> : null}
              </p>
              <p className="exp-detail gray">{entry.field}</p>
            </div>
            {entry.score && (
              <span className="edu-score mono">{entry.score}</span>
            )}
          </article>
        </RevealDiv>
      ))}
    </div>
  </section>
);

export default Education;