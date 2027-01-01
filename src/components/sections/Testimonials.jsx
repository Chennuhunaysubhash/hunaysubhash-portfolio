import { useState, useEffect, useCallback } from 'react';
import { ScrollReveal } from '../ui';
import { Card, Icon, Button } from '../ui';
import { testimonials } from '../../data/testimonials';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying] = useState(true);
  const allTestimonials = testimonials;

  const goToSlide = useCallback((index) => {
    setCurrentIndex(() => (index + allTestimonials.length) % allTestimonials.length);
  }, [allTestimonials.length]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((current) => (current + 1) % allTestimonials.length);
  }, [allTestimonials.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((current) => (current - 1 + allTestimonials.length) % allTestimonials.length);
  }, [allTestimonials.length]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <section id="testimonials" className="section section--lg" aria-labelledby="testimonials-title">
      <div className="container">
        <ScrollReveal variant="up">
          <header className="section-header">
            <h2 id="testimonials-title" className="section-title">Testimonials</h2>
            <p className="section-subtitle">What colleagues and managers say about working with me</p>
          </header>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={100}>
          <div className="testimonials-carousel">
            <div className="carousel-track">
              {allTestimonials.map((testimonial) => (
                <div key={testimonial.id} className={`carousel-slide ${allTestimonials.indexOf(testimonial) === currentIndex ? 'active' : ''}`}>
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>

            <div className="carousel-controls">
              <Button
                variant="ghost"
                size="sm"
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="carousel-btn"
              >
                <Icon aria-label="previous" size="sm">‹</Icon>
              </Button>

              <div className="carousel-indicators" role="tablist" aria-label="Testimonial navigation">
                {allTestimonials.map((_, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={i === currentIndex}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`indicator ${i === currentIndex ? 'active' : ''}`}
                    onClick={() => goToSlide(i)}
                  />
                ))}
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="carousel-btn"
              >
                <Icon aria-label="next" size="sm">›</Icon>
              </Button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={200}>
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} compact />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, compact }) {
  const formatDate = (dateStr) => {
    const [year, month] = dateStr.split('-');
    return new Date(year, month - 1).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
  };

  return (
    <Card variant="glass" hover className={`testimonial-card ${compact ? 'compact' : ''}`}>
      <div className="testimonial-content">
        <div className="quote-icon">
          <Icon aria-label="quote">"</Icon>
        </div>
        <blockquote className="testimonial-quote">
          {testimonial.quote}
        </blockquote>
      </div>

      <div className="testimonial-author">
        <div className="author-avatar">
          <Icon aria-label="avatar">👤</Icon>
        </div>
        <div className="author-info">
          <div className="author-name">{testimonial.name}</div>
          <div className="author-role">{testimonial.role} at {testimonial.company}</div>
        </div>
      </div>

      <div className="testimonial-meta">
        <span className="testimonial-date">
          <Icon aria-label="calendar" size="xs">📅</Icon>
          {formatDate(testimonial.date)}
        </span>
        {testimonial.linkedin && (
          <a href={testimonial.linkedin} target="_blank" rel="noopener noreferrer" className="linkedin-link">
            <Icon aria-label="linkedin" size="xs">💼</Icon>
            LinkedIn
          </a>
        )}
      </div>

      {testimonial.featured && !compact && (
        <span className="featured-badge">Featured</span>
      )}
    </Card>
  );
}