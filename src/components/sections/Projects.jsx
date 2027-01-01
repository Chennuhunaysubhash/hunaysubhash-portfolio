import { useState, useEffect, useRef } from 'react';
import { ScrollReveal } from '../ui';
import { Button, Card, Badge, Icon } from '../ui';
import { projects, projectCategories } from '../../data/projects';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const orderedProjects = filteredProjects;
  const visibleProjects = Array.from(
    { length: Math.min(3, orderedProjects.length) },
    (_, offset) => orderedProjects[(carouselIndex + offset) % orderedProjects.length]
  ).filter(Boolean);

  useEffect(() => {
    setCarouselIndex(0);
  }, [activeCategory]);

  const moveCarousel = (direction) => {
    if (orderedProjects.length <= 1) return;
    setCarouselIndex((current) => (
      (current + direction + orderedProjects.length) % orderedProjects.length
    ));
  };

  const modalRef = useRef(null);
  const previousActiveElement = useRef(null);

  // Focus management for modal accessibility
  useEffect(() => {
    if (selectedProject) {
      previousActiveElement.current = document.activeElement;
      modalRef.current?.focus();
    } else {
      previousActiveElement.current?.focus?.();
    }
  }, [selectedProject]);

  const handleClose = () => setSelectedProject(null);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') handleClose();
  };

  const navigateProject = (direction) => {
    if (!selectedProject) return;
    const idx = orderedProjects.findIndex(p => p.id === selectedProject.id);
    const nextIdx = (idx + direction + orderedProjects.length) % orderedProjects.length;
    setSelectedProject(orderedProjects[nextIdx]);
  };

  if (selectedProject) {
    return (
      <div
        className="project-modal-overlay"
        onClick={handleClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        ref={modalRef}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
      >
        <div className="project-modal-content" onClick={e => e.stopPropagation()}>
          <button className="project-modal-close" onClick={handleClose} aria-label="Close project details">
            <Icon aria-label="close">✕</Icon>
          </button>

          {orderedProjects.length > 1 && (
            <div className="project-modal-nav">
              <button
                className="project-modal-nav-btn project-modal-nav-prev"
                onClick={(e) => { e.stopPropagation(); navigateProject(-1); }}
                aria-label="Previous project"
              >
                { '<' }
              </button>
              <button
                className="project-modal-nav-btn project-modal-nav-next"
                onClick={(e) => { e.stopPropagation(); navigateProject(1); }}
                aria-label="Next project"
              >
                { '>' }
              </button>
            </div>
          )}

          <div className="project-modal-body">
            <div className="project-modal-info-col">
              {/* Header */}
              <div className="project-modal-head">
                <div className="project-modal-meta">
                  <span className="project-modal-category">{selectedProject.category}</span>
                  {selectedProject.year && (
                    <>
                      <span className="project-modal-divider">•</span>
                      <span className="project-modal-year">{selectedProject.year}</span>
                    </>
                  )}
                </div>
                <div className="project-modal-tags">
                  {selectedProject.tags.map(tag => (
                    <Badge key={tag} variant="primary" className="project-tag">{tag}</Badge>
                  ))}
                </div>
                <h1 id="project-modal-title" className="project-modal-title">{selectedProject.title}</h1>
                <p className="project-modal-description">{selectedProject.fullDescription || selectedProject.description}</p>
              </div>

              {/* Challenge */}
              {selectedProject.challenge && (
                <div className="project-modal-section">
                  <h3 className="project-modal-section-title">Challenge</h3>
                  <p className="project-modal-section-text">{selectedProject.challenge}</p>
                </div>
              )}

              {/* Solution */}
              {selectedProject.solution && (
                <div className="project-modal-section">
                  <h3 className="project-modal-section-title">Solution</h3>
                  <p className="project-modal-section-text">{selectedProject.solution}</p>
                </div>
              )}

              {/* Impact Stats */}
              {selectedProject.impact && selectedProject.impact.length > 0 && (
                <div className="project-modal-section">
                  <h3 className="project-modal-section-title">Impact</h3>
                  <div className="project-modal-impact-grid">
                    {selectedProject.impact.map((metric, i) => (
                      <div key={i} className="project-modal-impact-card">
                        <span className="project-modal-impact-text">{metric}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights */}
              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="project-modal-section">
                  <h3 className="project-modal-section-title">Highlights</h3>
                  <ul className="project-modal-list">
                    {selectedProject.highlights.map((h, i) => (
                      <li key={i} className="project-modal-list-item">{h}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Challenges Faced */}
              {selectedProject.challenges && selectedProject.challenges.length > 0 && (
                <div className="project-modal-section">
                  <h3 className="project-modal-section-title">Challenges Faced</h3>
                  <ul className="project-modal-list">
                    {selectedProject.challenges.map((c, i) => (
                      <li key={i} className="project-modal-list-item">{c}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Learnings */}
              {selectedProject.learnings && selectedProject.learnings.length > 0 && (
                <div className="project-modal-section">
                  <h3 className="project-modal-section-title">Learnings</h3>
                  <ul className="project-modal-list">
                    {selectedProject.learnings.map((l, i) => (
                      <li key={i} className="project-modal-list-item">{l}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Links */}
              <div className="project-modal-links">
                {selectedProject.links.github && (
                  <Button variant="outline" className="project-link-btn" onClick={() => window.open(selectedProject.links.github, '_blank')}>
                    <Icon aria-label="github">🐙</Icon> GitHub
                  </Button>
                )}
                {selectedProject.links.liveDemo && (
                  <Button variant="primary" className="project-link-btn" onClick={() => window.open(selectedProject.links.liveDemo, '_blank')}>
                    <Icon aria-label="external link">🔗</Icon> Live Demo
                  </Button>
                )}
                {selectedProject.links.pdf && (
                  <Button variant="ghost" className="project-link-btn" onClick={() => window.open(selectedProject.links.pdf, '_blank')}>
                    <Icon aria-label="pdf">📄</Icon> Design Doc
                  </Button>
                )}
                {selectedProject.links.readme && (
                  <Button variant="outline" className="project-link-btn" onClick={() => window.open(selectedProject.links.readme, '_blank')}>
                    <Icon aria-label="readme">📖</Icon> README
                  </Button>
                )}
                {selectedProject.links.dockerHub && (
                  <Button variant="outline" className="project-link-btn" onClick={() => window.open(selectedProject.links.dockerHub, '_blank')}>
                    <Icon aria-label="docker">🐳</Icon> Docker Hub
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="projects" className="section section--lg" aria-labelledby="projects-title">
      <div className="container">
        <ScrollReveal variant="up">
          <header className="section-header">
            <h2 id="projects-title" className="section-title">Featured Projects</h2>
            <p className="section-subtitle">Selected work showcasing full-stack, backend, and system design expertise</p>
          </header>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={100}>
          <div className="category-filter" role="tablist" aria-label="Project categories">
            {projectCategories.map(cat => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {orderedProjects.length === 0 && (
          <div className="empty-state">
            <p>No projects found in this category.</p>
          </div>
        )}

        {visibleProjects.length > 0 && (
          <ScrollReveal variant="up" delay={200}>
            <div className="projects-carousel">
              <div className="projects-grid featured" aria-live="polite">
                {visibleProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
                ))}
              </div>
              <div className="projects-carousel-controls" aria-label="Project carousel controls">
                <button
                  type="button"
                  className="projects-carousel-btn"
                  onClick={() => moveCarousel(-1)}
                  disabled={orderedProjects.length <= 1}
                  aria-label="Previous project"
                >
                  {'<'}
                </button>
                <span className="projects-carousel-status">
                  {orderedProjects.length > 0 ? `${carouselIndex + 1} / ${orderedProjects.length}` : '0 / 0'}
                </span>
                <button
                  type="button"
                  className="projects-carousel-btn"
                  onClick={() => moveCarousel(1)}
                  disabled={orderedProjects.length <= 1}
                  aria-label="Next project"
                >
                  {'>'}
                </button>
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, onClick }) {
  return (
    <Card
      variant="glass"
      hover
      onClick={onClick}
      className="project-card"
      tabIndex={0}
      role="button"
      aria-label={`View details for ${project.title}`}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="project-image">
        {project.image ? (
          <img 
            src={project.image} 
            alt={project.title} 
            className="project-img"
            loading="lazy"
          />
        ) : (
          <div className="image-placeholder">
            <Icon aria-label="project">🖥️</Icon>
          </div>
        )}
        {project.featured && <span className="featured-badge">Featured</span>}
      </div>
      <div className="project-content">
        <div className="project-tags">
          {project.tags.slice(0, 4).map(tag => (
            <Badge key={tag} variant="primary" className="tech-tag">{tag}</Badge>
          ))}
          {project.tags.length > 4 && (
            <Badge variant="ghost" className="tech-tag">+{project.tags.length - 4}</Badge>
          )}
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.shortDescription}</p>
        <div className="project-links">
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="project-link" onClick={e => e.stopPropagation()}>
              <Icon aria-label="github" size="sm">🐙</Icon> Code
            </a>
          )}
          {project.links.dockerHub && (
            <a href={project.links.dockerHub} target="_blank" rel="noopener noreferrer" className="project-link" onClick={e => e.stopPropagation()}>
              <Icon aria-label="docker" size="sm">🐳</Icon> Docker Hub
            </a>
          )}
          {project.links.liveDemo && (
            <a href={project.links.liveDemo} target="_blank" rel="noopener noreferrer" className="project-link" onClick={e => e.stopPropagation()}>
              <Icon aria-label="external link" size="sm">🔗</Icon> Demo
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
