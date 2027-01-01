import { ScrollReveal } from '../ui';
import { Card } from '../ui';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

export function Contact() {
  const contactInfo = [
    { label: 'Email', value: 'hunaysubhashchennu@gmail.com', href: 'mailto:hunaysubhashchennu@gmail.com', Icon: FiMail, color: '#EA4335' },
    { label: 'Phone', value: '+91 9573453733', href: 'tel:+919573453733', Icon: FiPhone, color: '#16A34A' },
    { label: 'Location', value: 'Hyderabad, India', Icon: FiMapPin, color: '#EF4444' },
    { label: 'LinkedIn', value: 'LinkedIn', href: 'https://www.linkedin.com/in/hunaysubhash-chennu', external: true, compact: true, Icon: FaLinkedinIn, color: '#0A66C2' },
    { label: 'GitHub', value: 'GitHub', href: 'https://github.com/Chennuhunaysubhash', external: true, compact: true, Icon: FaGithub, color: 'currentColor' },
  ];

  return (
    <section id="contact" className="section section--lg" aria-labelledby="contact-title">
      <div className="container">
        <ScrollReveal variant="up">
          <header className="section-header">
            <h2 id="contact-title" className="section-title">Get In Touch</h2>
            <p className="section-subtitle">Have a project in mind or just want to say hi? I'd love to hear from you.</p>
          </header>
        </ScrollReveal>

        <ScrollReveal variant="right" delay={100}>
          <div className="contact-grid">
            <div className="contact-info">
              <h3 className="subsection-title">Let's Connect</h3>
              <p className="contact-intro">
                I'm always open to discussing new opportunities, interesting projects, 
                or just chatting about technology. Feel free to reach out through any 
                of the channels below.
              </p>

              <div className="contact-methods">
                {contactInfo.map((item, i) => (
                  <ScrollReveal key={item.label} variant="left" delay={i * 50}>
                    <ContactMethod item={item} />
                  </ScrollReveal>
                ))}
              </div>

              <div className="social-links">
                <a href="https://www.linkedin.com/in/hunaysubhash-chennu" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                  <FaLinkedinIn aria-hidden="true" />
                </a>
                <a href="https://github.com/Chennuhunaysubhash" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                  <FaGithub aria-hidden="true" />
                </a>
                <a href="mailto:hunaysubhashchennu@gmail.com" className="social-link" aria-label="Email">
                  <FiMail aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={200}>
          <div className="map-placeholder">
            <Card variant="glass" className="map-card">
              <div className="map-content">
                <FiMapPin className="map-icon" aria-hidden="true" />
                <div>
                  <h4>Hyderabad, India</h4>
                  <p>Available for remote work worldwide</p>
                </div>
              </div>
            </Card>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ContactMethod({ item }) {
  const ContactIcon = item.Icon;
  const content = (
    <>
      <span className="method-icon" style={{ color: item.color }}>
        <ContactIcon aria-hidden="true" />
      </span>
      <span className="method-details">
        {!item.compact && <span className="method-label">{item.label}</span>}
        <span className="method-value">{item.value}</span>
      </span>
    </>
  );

  if (!item.href) {
    return <div className="contact-method">{content}</div>;
  }

  return (
    <a
      className="contact-method"
      href={item.href}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noopener noreferrer' : undefined}
    >
      {content}
    </a>
  );
}