import { useEffect, useRef, useState } from 'react';
import { ScrollReveal } from '../ui';
import { Button, Icon } from '../ui';

const techIcons = [
  { name: 'React', icon: '⚛️' },
  { name: 'Java', icon: '☕' },
  { name: 'Spring', icon: '🌱' },
  { name: 'Kubernetes', icon: '☸️' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'Kafka', icon: '📨' },
  { name: 'AWS', icon: '☁️' },
  { name: 'TypeScript', icon: '📘' },
  { name: 'Docker', icon: '🐳' },
  { name: 'Redis', icon: '🔴' },
];

function FloatingIcons() {
  const [positions, setPositions] = useState(() =>
    techIcons.map(() => ({
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      delay: Math.random() * 5,
      duration: 15 + Math.random() * 10,
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setPositions(prev => prev.map(p => ({
        ...p,
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
        duration: 15 + Math.random() * 10,
      })));
    }, 20000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-floating-icons" aria-hidden="true">
      {techIcons.map((tech, i) => (
        <div
          key={tech.name}
          className="floating-icon"
          style={{
            left: `${positions[i].x}%`,
            top: `${positions[i].y}%`,
            animationDelay: `${positions[i].delay}s`,
            animationDuration: `${positions[i].duration}s`,
          }}
        >
          <span className="icon-badge" title={tech.name}>{tech.icon}</span>
        </div>
      ))}
    </div>
  );
}

function TypedText({ texts, speed = 80, pause = 2500 }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState(texts[0]);
  const [isTyping, setIsTyping] = useState(false);
  const [slideOffset, setSlideOffset] = useState(0);
  const [opacity, setOpacity] = useState(1);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const typeText = (text, onComplete) => {
      setIsTyping(true);
      let charIndex = 0;
      
      const typeChar = () => {
        setDisplayText(text.substring(0, charIndex + 1));
        charIndex++;
        if (charIndex < text.length) {
          timeoutRef.current = setTimeout(typeChar, speed);
        } else {
          setIsTyping(false);
          onComplete();
        }
      };
      typeChar();
    };

    const cycle = () => {
      const currentText = texts[currentIndex];
      
      typeText(currentText, () => {
        timeoutRef.current = setTimeout(() => {
          setSlideOffset(-40);
          setOpacity(0);
          
          timeoutRef.current = setTimeout(() => {
            const nextIndex = (currentIndex + 1) % texts.length;
            setCurrentIndex(nextIndex);
            setDisplayText('');
            setSlideOffset(40);
            
            timeoutRef.current = setTimeout(() => {
              setOpacity(1);
              typeText(texts[nextIndex], () => {
                timeoutRef.current = setTimeout(cycle, pause);
              });
            }, 50);
          }, 300);
        }, pause);
      });
    };

    timeoutRef.current = setTimeout(cycle, 1000);
    return () => clearTimeout(timeoutRef.current);
  }, [texts, speed, pause]);

  return (
    <span className="typed-text-wrapper" style={{ 
      display: 'inline-block', 
      verticalAlign: 'bottom',
      minHeight: '2.5em',
      lineHeight: '1.5',
      overflow: 'visible',
      position: 'relative',
    }}>
      <span 
        className="typed-text" 
        style={{ 
          display: 'block',
          transform: `translateY(${slideOffset}px)`,
          transition: 'transform 300ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms ease',
          opacity,
        }}
      >
        {displayText}
      </span>
    </span>
  );
}

export function Hero() {
  const scrollRef = useRef(null);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section section--xl" aria-labelledby="hero-title">
      <FloatingIcons />
      
      <div className="container hero-content">
        <ScrollReveal variant="up" delay={100}>
          <h1 id="hero-title" className="hero-title">
            Hi, I'm <span className="text-primary">Hunay Subhash Chennu</span>
            <br />
            <TypedText
              texts={[
                'Full Stack Developer',
                'Backend Engineer',
                'System Designer',
                'Cloud Enthusiast'
              ]}
              speed={80}
              pause={1500}
            />
          </h1>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={300}>
          <p className="hero-subtitle">
            Building scalable, resilient systems with clean architecture.
            4+ years crafting backend solutions, microservices, and cloud-native applications.
          </p>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={400}>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-value">4+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-value">3+</span>
              <span className="stat-label">Employment Projects</span>
            </div>
            <div className="stat">
              <span className="stat-value">9+</span>
              <span className="stat-label">Personal Projects</span>
            </div>
            <div className="stat">
              <span className="stat-value">25+</span>
              <span className="stat-label">Technologies</span>
            </div>
            <div className="stat">
              <span className="stat-value">7+</span>
              <span className="stat-label">Certifications</span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={500}>
          <div className="hero-cta">
            <Button variant="primary" size="lg" onClick={() => scrollToSection('projects')}>
              View Projects
              <Icon aria-label="arrow right">→</Icon>
            </Button>
            <Button variant="outline" size="lg" onClick={() => scrollToSection('contact')}>
              Get In Touch
            </Button>
            <Button variant="ghost" size="lg" onClick={() => window.open('https://github.com/Chennuhunaysubhash/hunaysubhash-portfolio/blob/main/public/Hunay_Subhash_Chennu_Java_Full_Stack_Developer_4%2B_Resume.pdf', '_blank')}>
              <Icon aria-label="download">⬇</Icon>
              Resume
            </Button>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal variant="up" delay={1000}>
        <button
          ref={scrollRef}
          className="scroll-indicator scroll-indicator--fixed"
          onClick={() => scrollToSection('about')}
          aria-label="Scroll to about section"
        >
          <div className="scroll-mouse">
            <div className="scroll-wheel" />
          </div>
          <span>Scroll</span>
        </button>
      </ScrollReveal>
    </section>
  );
}