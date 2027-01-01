import { FiMail } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

const footerLinks = {
  navigate: [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#certifications', label: 'Certifications' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' },
  ],
  connect: [
    { href: 'https://www.linkedin.com/in/hunaysubhash-chennu', label: 'LinkedIn', external: true },
    { href: 'https://github.com/Chennuhunaysubhash', label: 'GitHub', external: true },
    { href: 'mailto:hunaysubhashchennu@gmail.com', label: 'Email', external: false },
  ],
  resources: [
    { href: 'https://github.com/Chennuhunaysubhash/hunaysubhash-portfolio/blob/main/public/Hunay_Subhash_Chennu_Java_Full_Stack_Developer_4%2B_Resume.pdf', label: 'Download Resume', external: true },
    { href: 'https://github.com/Chennuhunaysubhash', label: 'Open Source', external: true },
    { href: '#', label: 'Blog (Coming Soon)', external: false },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-text">Hunay Subhash Chennu</span>
            </div>
            <p className="footer-tagline">
              Based in Hyderabad, India. Senior Software Engineer building scalable systems, 
              microservices, and cloud-native applications.
            </p>
            <div className="footer-social">
              <a className="social-link" href="https://www.linkedin.com/in/hunaysubhash-chennu" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn aria-hidden="true" />
              </a>
              <a className="social-link" href="https://github.com/Chennuhunaysubhash" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub aria-hidden="true" />
              </a>
              <a className="social-link" href="mailto:hunaysubhashchennu@gmail.com" aria-label="Email">
                <FiMail aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <div className="footer-section">
              <h4>Navigate</h4>
              <ul>
                {footerLinks.navigate.map(link => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-section">
              <h4>Connect</h4>
              <ul>
                {footerLinks.connect.map(link => (
                  <li key={link.label}>
                    <a href={link.href} target={link.external ? '_blank' : '_self'} rel={link.external ? 'noopener noreferrer' : ''}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-section">
              <h4>Resources</h4>
              <ul>
                {footerLinks.resources.map(link => (
                  <li key={link.label}>
                    <a href={link.href} target={link.external ? '_blank' : '_self'} rel={link.external ? 'noopener noreferrer' : ''}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>&copy; {currentYear} Hunay Subhash Chennu. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}