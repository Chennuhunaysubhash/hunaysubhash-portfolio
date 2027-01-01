import { useState, useEffect } from 'react';
import { Button, Icon } from '../ui';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ children }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`} role="banner">
      <div className="container header-content">
        <a href="#" className="logo" aria-label="Hunay Subhash Chennu - Home">
          <span className="logo-text">Hunay Subhash Chennu</span>
        </a>

        <nav className="main-nav" role="navigation" aria-label="Main navigation">
          <ul className="nav-list">
            {navLinks.map(link => (
              <li key={link.href}>
                <a href={link.href} onClick={e => { e.preventDefault(); scrollToSection(link.href); }} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          {children}
          <Button variant="primary" size="sm" onClick={() => scrollToSection('#contact')}>
            Contact
          </Button>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          <Icon aria-hidden="true">{mobileMenuOpen ? '✕' : '☰'}</Icon>
        </button>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-menu" className="mobile-menu" role="navigation" aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            {navLinks.map(link => (
              <li key={link.href}>
                <a href={link.href} onClick={e => { e.preventDefault(); scrollToSection(link.href); }} className="mobile-nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}