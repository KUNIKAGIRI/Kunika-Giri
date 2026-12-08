import { useState } from 'react';
import { Award, Plus, ExternalLink, Pencil, Trash2, Calendar, X, ArrowRight } from 'lucide-react';
import CertificationFormModal from './CertificationFormModal';

export default function Certifications({
  certifications,
  isOwner,
  isDetailView = false,
  onChangeCertifications,
  onSeeMore,
  showToast,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  const handleSave = (certData) => {
    if (editingCert) {
      onChangeCertifications((prev) =>
        prev.map((c) => (c.id === editingCert.id ? { ...c, ...certData } : c))
      );
      showToast('Certification updated.');
    } else {
      onChangeCertifications((prev) => [certData, ...prev]);
      showToast('New certification added.');
    }
    setEditingCert(null);
  };

  const handleDelete = (cert) => {
    onChangeCertifications((prev) => prev.filter((c) => c.id !== cert.id));
    showToast(`Removed "${cert.title}".`);
  };

  return (
    <section id="certifications" className="section section--alt">
      <div className="container">
        <div className="section-header section-header--split reveal">
          <div>
            <span className="section-kicker">Certifications &amp; Courses</span>
            <h2 className="section-title">Continuous Learning &amp; Credentials</h2>
            <p className="section-subtitle">
              Verified technical certifications, courses, and internship credentials.
            </p>
          </div>

          {isOwner && (
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => {
                setEditingCert(null);
                setModalOpen(true);
              }}
            >
              <Plus size={16} />
              <span>Add Certificate</span>
            </button>
          )}
        </div>

        <div className="certs-grid">
          {(isDetailView ? certifications : certifications.slice(0, 2)).map((cert) => (
            <article key={cert.id} className="cert-card reveal is-visible">
              {cert.image && (
                <button
                  type="button"
                  className="cert-card__image-btn"
                  onClick={() => setLightboxImage({ src: cert.image, title: cert.title })}
                  aria-label={`View ${cert.title} certificate image`}
                >
                  <img src={cert.image} alt={`${cert.title} certificate`} loading="lazy" />
                </button>
              )}

              <div className="cert-card__header">
                <div className="cert-card__icon">
                  <Award size={20} />
                </div>
                {isOwner && (
                  <div className="card-crud-actions">
                    <button
                      type="button"
                      className="icon-btn icon-btn--xs"
                      onClick={() => {
                        setEditingCert(cert);
                        setModalOpen(true);
                      }}
                      title="Edit certificate"
                      aria-label={`Edit ${cert.title}`}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn--xs icon-btn--danger"
                      onClick={() => handleDelete(cert)}
                      title="Delete certificate"
                      aria-label={`Delete ${cert.title}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </div>

              <h3 className="cert-card__title">{cert.title}</h3>
              <p className="cert-card__issuer">{cert.issuer}</p>

              {cert.summary && <p className="cert-card__summary">{cert.summary}</p>}

              {cert.skills && cert.skills.length > 0 && (
                <div className="tech-pills">
                  {cert.skills.map((skill) => (
                    <span key={skill} className="tech-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="cert-card__footer">
                <span className="timeline-meta">
                  <Calendar size={13} />
                  {cert.date}
                  {cert.credentialId ? ` · ${cert.credentialId}` : ''}
                </span>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-inline"
                  >
                    <span>Verify</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </article>
          ))}

          {isOwner && (
            <button
              type="button"
              className="add-placeholder-card reveal is-visible"
              onClick={() => {
                setEditingCert(null);
                setModalOpen(true);
              }}
            >
              <span className="add-placeholder-card__icon">
                <Plus size={24} />
              </span>
              <strong>Add Certification or Course</strong>
              <span>Upload certificate images, issuer name, skills, and verification URLs.</span>
            </button>
          )}
        </div>

        {!isDetailView && onSeeMore && (
          <div className="section-more-row">
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => onSeeMore('certifications')}
            >
              <span>See All Certifications</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {isOwner && (
        <CertificationFormModal
          isOpen={modalOpen}
          initialCert={editingCert}
          onClose={() => {
            setModalOpen(false);
            setEditingCert(null);
          }}
          onSave={handleSave}
        />
      )}

      {lightboxImage && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
        >
          <div className="modal-card modal-card--lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-card__header">
              <h3 className="modal-card__title">{lightboxImage.title}</h3>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setLightboxImage(null)}
                aria-label="Close certificate preview"
              >
                <X size={18} />
              </button>
            </div>
            <div className="detail-modal__media">
              <img src={lightboxImage.src} alt={lightboxImage.title} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
