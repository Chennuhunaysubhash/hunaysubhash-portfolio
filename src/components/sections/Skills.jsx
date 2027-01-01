import { useMemo } from 'react';
import { ScrollReveal } from '../ui';
import { Card } from '../ui';
import { skills } from '../../data/skills';
import {
  FiCloud,
  FiCode,
  FiCpu,
  FiDatabase,
  FiEdit3,
  FiGitBranch,
  FiLayers,
  FiLink,
  FiMessageSquare,
  FiServer,
  FiSettings,
  FiShield,
  FiTrendingUp,
} from 'react-icons/fi';
import {
  SiAngular,
  SiApachekafka,
  SiApachemaven,
  SiBootstrap,
  SiClaudecode,
  SiDocker,
  SiDjango,
  SiGithubcopilot,
  SiGit,
  SiGradle,
  SiHibernate,
  SiHtml5,
  SiJunit5,
  SiKubernetes,
  SiMongodb,
  SiMysql,
  SiNvidia,
  SiOllama,
  SiOpencode,
  SiOpenjdk,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiSwagger,
  SiTeamcity,
  SiTypescript,
  SiVite,
  SiJavascript,
} from 'react-icons/si';

export function Skills() {
  const allSkills = useMemo(() => skills.flatMap(category => category.items), []);

  return (
    <section id="skills" className="section section--lg" aria-labelledby="skills-title">
      <div className="container">
        <ScrollReveal variant="up">
          <header className="section-header">
            <h2 id="skills-title" className="section-title">Skills & Expertise</h2>
          </header>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={100}>
          <div className="skill-grid">
            {allSkills.map((skill, index) => (
              <SkillCard key={skill} skill={skill} index={index} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function SkillCard({ skill, index }) {
  const { Icon, color } = getSkillIcon(skill);

  return (
    <Card variant="glass" hover className="skill-card" style={{ animationDelay: `${index * 50}ms` }}>
      <div className="skill-header">
        <span className="skill-icon" aria-hidden="true" style={{ color }}>
          <Icon />
        </span>
        <div className="skill-info">
          <h4 className="skill-name">{skill}</h4>
        </div>
      </div>
    </Card>
  );
}

function getSkillIcon(name) {
  const icons = {
    'Java (8, 11, 17, 21)': [SiOpenjdk, '#F89820'],
    JavaScript: [SiJavascript, '#F7DF1E'],
    TypeScript: [SiTypescript, '#3178C6'],
    Python: [SiPython, '#3776AB'],
    SQL: [FiDatabase, 'currentColor'],
    'Spring Boot': [SiSpringboot, '#6DB33F'],
    'Spring MVC': [SiSpring, '#6DB33F'],
    'Spring Security': [SiSpringsecurity, '#6DB33F'],
    'Hibernate / JPA': [SiHibernate, '#59666C'],
    JDBC: [FiDatabase, 'currentColor'],
    'RESTful APIs': [FiLink, 'currentColor'],
    JWT: [FiShield, 'currentColor'],
    'Role-Based Access Control': [FiShield, 'currentColor'],
    'React.js': [SiReact, '#61DAFB'],
    Angular: [SiAngular, '#DD0031'],
    'HTML5 / CSS3': [SiHtml5, '#E34F26'],
    Bootstrap: [SiBootstrap, '#7952B3'],
    Vite: [SiVite, '#646CFF'],
    Microservices: [FiLayers, 'currentColor'],
    'Spring Cloud': [SiSpring, '#6DB33F'],
    'Netflix Eureka': [FiServer, 'currentColor'],
    'Spring Cloud Gateway / Config': [FiServer, 'currentColor'],
    OpenFeign: [FiLink, 'currentColor'],
    'Apache Kafka': [SiApachekafka, '#231F20'],
    RabbitMQ: [SiRabbitmq, '#FF6600'],
    Resilience4j: [FiShield, 'currentColor'],
    'Design Patterns': [FiSettings, 'currentColor'],
    'SOLID Principles': [FiSettings, 'currentColor'],
    PostgreSQL: [SiPostgresql, '#4169E1'],
    MySQL: [SiMysql, '#4479A1'],
    MongoDB: [SiMongodb, '#47A248'],
    Sybase: [FiDatabase, 'currentColor'],
    AWS: [FiCloud, 'currentColor'],
    Docker: [SiDocker, '#2496ED'],
    Kubernetes: [SiKubernetes, '#326CE5'],
    Git: [SiGit, '#F05032'],
    'CI/CD': [FiGitBranch, 'currentColor'],
    Maven: [SiApachemaven, '#C71A36'],
    Gradle: [SiGradle, '#02303A'],
    TeamCity: [SiTeamcity, '#000000'],
    'JUnit 5': [SiJunit5, '#25A162'],
    Mockito: [FiCode, 'currentColor'],
    Postman: [SiPostman, '#FF6C37'],
    'Swagger / OpenAPI': [SiSwagger, '#85EA2D'],
    'Spring AI': [SiSpring, '#6DB33F'],
    'Generative AI & LLM Integration': [FiCpu, 'currentColor'],
    'Prompt Engineering': [FiEdit3, 'currentColor'],
    'Context Engineering': [FiLayers, 'currentColor'],
    'AI Agents & Tool Calling': [FiCpu, 'currentColor'],
    'NVIDIA NIM': [SiNvidia, '#76B900'],
    Ollama: [SiOllama, '#000000'],
    'GitHub Copilot': [SiGithubcopilot, '#000000'],
    'Claude Code': [SiClaudecode, '#D97757'],
    'Devin AI': [FiCpu, 'currentColor'],
    'Open Code': [SiOpencode, '#000000'],
    ChatGPT: [FiMessageSquare, 'currentColor'],
    'Machine Learning & Anomaly Detection': [FiTrendingUp, 'currentColor'],
    Django: [SiDjango, '#092E20'],
  };
  const [Icon, color] = icons[name] || [FiCode, 'currentColor'];
  return { Icon, color };
}