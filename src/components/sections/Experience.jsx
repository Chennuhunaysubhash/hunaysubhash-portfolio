import { ScrollReveal } from '../ui';
import { Card, Badge, Icon } from '../ui';
import { experience, experienceSummary } from '../../data/experience';

export function Experience() {
  const summaryItems = [
    { value: experienceSummary.totalYears, label: 'Years Experience' },
    { value: experienceSummary.companies, label: 'Companies' },
    { value: experienceSummary.employmentProjects, label: 'Employment Projects' },
  ];

  return (
    <section id="experience" className="section section--lg" aria-labelledby="experience-title">
      <div className="container">
        <ScrollReveal variant="up">
          <header className="section-header">
            <h2 id="experience-title" className="section-title">Experience</h2>
            <p className="section-subtitle">Professional journey building scalable systems</p>
          </header>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={100}>
          <div className="experience-timeline">
            {experience.map((job, i) => (
              <ExperienceCard key={job.id} job={job} index={i} />
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={200}>
          <div className="experience-summary">
            <h3 className="subsection-title">Summary</h3>
            <div className="summary-grid">
              {summaryItems.map(({ value, label }) => (
                <div key={label} className="summary-card">
                  <span className="summary-value">{value}</span>
                  <span className="summary-label">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ExperienceCard({ job, index }) {
  const formatDate = (dateStr) => {
    const [year, month] = dateStr.split('-');
    return `${month}/${year}`;
  };

  const endDate = job.current ? 'Present' : formatDate(job.endDate);

  return (
    <div className="experience-card-wrapper">
      <Card variant="glass" className="experience-card">
        <div className="experience-header">
          <div className="company-info">
            <div className="company-logo">
              {job.logo ? (
                <img src={job.logo} alt="" className="company-logo-image" />
              ) : (
                <Icon aria-label="company">🏢</Icon>
              )}
            </div>
            <div>
              <h3 className="company-name">{job.company}</h3>
              <p className="job-role">{job.role}</p>
              {(job.client || job.project) && (
                <p className="job-client">
                  {job.client && `Client: ${job.client}`}
                  {job.client && job.project && ' · '}
                  {job.project && `Project: ${job.project}`}
                </p>
              )}
            </div>
          </div>
          <div className="job-meta">
            <span className="job-duration">
              <Icon aria-label="calendar" size="sm">📅</Icon>
              {formatDate(job.startDate)} – {endDate}
            </span>
            <span className="job-location">
              <Icon aria-label="location" size="sm">📍</Icon>
              {job.location}
            </span>
            <span className="job-type">{job.type}</span>
          </div>
        </div>

        <p className="job-description">{job.description}</p>

        <div className="job-achievements">
          <h4>Key Achievements</h4>
          <ul>
            {job.achievements.map((achievement, i) => (
              <li key={i}>
                {achievement}
              </li>
            ))}
          </ul>
        </div>

        {job.metrics && Object.keys(job.metrics).length > 0 && (
          <div className="job-metrics">
            {Object.entries(job.metrics).map(([key, value]) => (
              <div key={key} className="metric">
                <span className="metric-value">{value}</span>
                <span className="metric-label">{key}</span>
              </div>
            ))}
          </div>
        )}

        <div className="job-technologies">
          <h4>Technologies</h4>
          <div className="tech-tags">
            {job.technologies.map(tech => (
              <Badge key={tech} variant="primary">{tech}</Badge>
            ))}
          </div>
        </div>
      </Card>
      
      {index < experience.length - 1 && <div className="timeline-connector" />}
    </div>
  );
}