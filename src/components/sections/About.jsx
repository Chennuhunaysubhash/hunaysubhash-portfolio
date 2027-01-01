import { ScrollReveal } from '../ui';
import { Badge, Tooltip, StatCard } from '../ui';
import { skills } from '../../data/skills';
import profileImage from '../../assets/images/myself.jpg';

export function About() {
  const allSkills = skills.flatMap(c => c.items);
  const topSkills = allSkills
    .sort((a, b) => b.proficiency - a.proficiency)
    .slice(0, 12);

  const stats = [
    { value: '4+', label: 'Years Experience' },
    { value: '3+', label: 'Employment Projects' },
    { value: '9+', label: 'Personal Projects' },
    { value: '7+', label: 'Certifications' },
  ];

  const journey = [
    { year: '2016–2020', title: 'B.Tech – Computer Science and Engineering', company: 'DNR College of Engineering and Technology', desc: 'CGPA 8.13. Built a strong foundation in programming, databases, and computer science. Explored Java, Python, SQL, and web development.' },
    { year: 'Dec 2021 – Aug 2024', title: 'Associate Engineer', company: 'Virtusa', desc: 'Citi banking applications · Java 8 · Spring Boot · Microservices. Contributed to enterprise banking application development and modernization.' },
    { year: 'Jun 2025 – Dec 2026', title: 'Developer', company: 'Genpact', desc: 'Goldman Sachs project · Java 11/17/21 · Spring Boot · Enterprise application development. Working on digital banking and securities-backed lending platform.' },
    { year: 'Jan 2027 – Present', title: 'Senior Engineer, Application Development', company: 'Genpact', desc: 'Promotion. Continuing enterprise application development, modernization, and backend engineering.' },
  ];

  return (
    <section id="about" className="section section--lg" aria-labelledby="about-title">
      <div className="container">
        <ScrollReveal variant="up">
          <header className="section-header">
            <h2 id="about-title" className="section-title">About Me</h2>
            <p className="section-subtitle">Java Full Stack Developer | Banking & Financial Services</p>
          </header>
        </ScrollReveal>

        <ScrollReveal variant="right" delay={100}>
          <div className="about-grid">
            <div className="about-image">
              <img 
                src={profileImage} 
                alt="Hunay Subhash Chennu" 
                className="profile-image"
                loading="eager"
              />
              <div className="experience-badge">
                <span className="badge badge--primary">4+ Years</span>
                <span className="badge badge--accent">Full Stack</span>
              </div>
            </div>

            <div className="about-content">
              <p className="about-bio">
                I'm a Java Full Stack Developer with 4+ years of experience building and maintaining 
                scalable enterprise applications, primarily in the Banking and Financial Services domain.
              </p>
              
              <p className="about-bio">
                My core expertise includes Java, Spring Boot, Microservices, REST API development, Spring 
                Security, Hibernate and database technologies. I have worked on enterprise banking platforms, 
                contributing to backend development, application modernization, API integration and production support.
              </p>
              
              <p className="about-bio">
                Throughout my professional journey at <strong>Genpact</strong> and <strong>Virtusa</strong>, I've gained 
                experience working with enterprise applications and collaborating across development teams to 
                deliver reliable software solutions.
              </p>

              <div className="about-stats">
                {stats.map((stat, i) => (
                  <StatCard 
                    key={stat.label} 
                    value={stat.value}
                    label={stat.label}
                    delay={i * 200}
                  />
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={200}>
          <div className="tech-stack">
            <h3 className="subsection-title">Tech Stack</h3>
            <div className="tech-cloud">
              {topSkills.map((skill) => (
                <Tooltip key={skill.name} content={`${skill.name} • ${skill.proficiency}% proficiency • ${skill.years} years`} position="top">
                  <Badge variant="primary" className="tech-badge">
                    {skill.name}
                  </Badge>
                </Tooltip>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="left" delay={300}>
          <div className="journey">
            <h3 className="subsection-title">Journey</h3>
            <div className="timeline">
              {journey.map((item) => (
                <div key={item.year} className="timeline-item">
                  <div className="timeline-marker" />
                  <div className="timeline-content">
                    <div className="timeline-date">{item.year}</div>
                    <h4 className="timeline-title">{item.title}</h4>
                    <p className="timeline-company">{item.company}</p>
                    <p className="timeline-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}