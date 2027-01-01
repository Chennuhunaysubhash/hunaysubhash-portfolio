import { useEffect, useRef, useState } from 'react';
import { ScrollReveal } from '../ui';
import { Button, Card, Badge } from '../ui';
import { certifications } from '../../data/certifications';
import { FiCalendar, FiCloud, FiDatabase, FiEye, FiLayers, FiX } from 'react-icons/fi';
import { SiAnthropic, SiHackerrank, SiOpenjdk, SiReact } from 'react-icons/si';

export function Certifications() {
  const [selectedCertification, setSelectedCertification] = useState(null);
  const dialogRef = useRef(null);
  const orderedCertifications = [
    ...certifications.filter(cert => cert.priority),
    ...certifications
      .filter(cert => !cert.priority)
      .sort((a, b) => (b.issueDate || '').localeCompare(a.issueDate || '')),
  ];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCertification && !dialog.open) dialog.showModal();
    if (!selectedCertification && dialog.open) dialog.close();
  }, [selectedCertification]);

  return (
    <section id="certifications" className="section section--lg" aria-labelledby="certifications-title">
      <div className="container">
        <ScrollReveal variant="up">
          <header className="section-header">
            <h2 id="certifications-title" className="section-title">Certifications</h2>
            <p className="section-subtitle">Professional credentials validating expertise</p>
          </header>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={100}>
          <div className="cert-grid">
            {orderedCertifications.map((cert, i) => (
              <CertCard
                key={cert.id}
                cert={cert}
                index={i}
                onShowCertificate={setSelectedCertification}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
      <dialog
        ref={dialogRef}
        className="cert-image-dialog"
        aria-labelledby="cert-image-dialog-title"
        onClose={() => setSelectedCertification(null)}
        onKeyDown={event => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.currentTarget.close();
          }
        }}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {selectedCertification && (
          <div className="cert-image-dialog__content">
            <header className="cert-image-dialog__header">
              <div>
                <p className="cert-image-dialog__issuer">{selectedCertification.issuer}</p>
                <h2 id="cert-image-dialog-title">{selectedCertification.name}</h2>
              </div>
              <button
                type="button"
                className="cert-image-dialog__close"
                aria-label="Close certificate"
                onClick={() => dialogRef.current?.close()}
              >
                <FiX aria-hidden="true" />
              </button>
            </header>
            <div className="cert-image-dialog__stage">
              <img src={selectedCertification.image} alt={`${selectedCertification.name} certificate`} />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function CertCard({ cert, index, onShowCertificate }) {
  const { Icon: CertificationIcon, color } = getCertIcon(cert.id);
  const formatDate = (dateStr) => {
    if (!dateStr) return 'Not listed';
    const [year, month] = dateStr.split('-');
    const date = new Date(year, month - 1);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <Card variant="default" hover className="cert-card" style={{ animationDelay: `${index * 50}ms` }}>
      <div className="cert-header">
        <div className="cert-logo" style={{ color }} aria-hidden="true">
          <CertificationIcon />
        </div>
        <div className="cert-meta">
          <span className="cert-issuer">{cert.issuer}</span>
          <span className="cert-date">
            <FiCalendar aria-hidden="true" />
            Issued: {formatDate(cert.issueDate)}
          </span>
          {cert.credentialId && <span className="cert-date">Credential ID: {cert.credentialId}</span>}
        </div>
      </div>

      <h3 className="cert-name">{cert.name}</h3>

      <div className="cert-skills">
        {cert.skills.slice(0, 4).map(skill => (
          <Badge key={skill} variant="primary">{skill}</Badge>
        ))}
        {cert.skills.length > 4 && (
          <Badge variant="ghost">+{cert.skills.length - 4}</Badge>
        )}
      </div>

      <div className="cert-footer">
        {cert.image ? (
          <Button
            variant="outline"
            size="sm"
            className="cert-show-button"
            aria-label={`Show certificate: ${cert.name}`}
            onClick={() => onShowCertificate(cert)}
          >
            <FiEye aria-hidden="true" />
            Show me
          </Button>
        ) : (
          <span className="cert-image-unavailable">Image unavailable</span>
        )}
      </div>
      {cert.priority && <span className="cert-priority-star" role="img" aria-label="Priority certification">⭐</span>}
    </Card>
  );
}

function getCertIcon(certificationId) {
  const icons = {
    'oracle-oca-java-se-8': { Icon: SiOpenjdk, color: '#F89820' },
    'claude-101': { Icon: SiAnthropic, color: '#D97757' },
    'claude-cowork': { Icon: SiAnthropic, color: '#D97757' },
    'hackerrank-java': { Icon: SiHackerrank, color: '#2EC866' },
    'hackerrank-sql': { Icon: SiHackerrank, color: '#2EC866' },
    'scaler-low-level-design': { Icon: FiLayers, color: 'currentColor' },
    'scaler-cloud-computing': { Icon: FiCloud, color: 'currentColor' },
    'scaler-react-ecommerce': { Icon: SiReact, color: '#61DAFB' },
    'nareshit-oracle-sql-plsql': { Icon: FiDatabase, color: 'currentColor' },
    'nareshit-core-java': { Icon: SiOpenjdk, color: '#F89820' },
  };
  return icons[certificationId];
}