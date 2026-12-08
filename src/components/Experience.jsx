import { useState } from 'react';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Plus,
  Pencil,
  Trash2,
  ArrowRight,
  Maximize2,
  X,
} from 'lucide-react';
import ExperienceFormModal from './owner/ExperienceFormModal';

export default function Experience({
  experience,
  experienceAlign = 'alternating',
  isOwner,
  isDetailView = false,
  onChangeExperience,
  onSeeMore,
  showToast,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState(null);
  const [lightboxExp, setLightboxExp] = useState(null);

  const handleSave = (expData) => {
    if (editingExp) {
      onChangeExperience((prev) => prev.map((e) => (e.id === editingExp.id ? expData : e)));
      showToast('Work experience updated.');
    } else {
      onChangeExperience((prev) => [expData, ...prev]);
      showToast('Added new work experience.');
    }
    setEditingExp(null);
  };

  const handleDelete = (exp) => {
    onChangeExperience((prev) => prev.filter((e) => e.id !== exp.id));
    showToast(`Removed "${exp.company}".`);
  };

  const displayedExperience = isDetailView ? experience : experience.slice(0, 2);

  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <div className="section-header section-header--split reveal is-visible">
          <div>
            <span className="section-kicker">Work Experience</span>
            <h2 className="section-title">Engineering Real-World ERP &amp; Web Systems</h2>
            <p className="section-subtitle">
              From responsive front-end interfaces to production Odoo ERP customization, PostgreSQL
              schema design, and Docker containerization.
            </p>
          </div>

          {isOwner && (
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => {
                setEditingExp(null);
                setModalOpen(true);
              }}
            >
              <Plus size={16} />
              <span>Add Experience</span>
            </button>
          )}
        </div>

        <div className="exp-alternating-list">
          {displayedExperience.map((exp, idx) => {
            const items = isDetailView
              ? exp.responsibilities || []
              : (exp.responsibilities || []).slice(0, 3);
            const hiddenCount = (exp.responsibilities || []).length - items.length;
            const effectiveAlign =
              exp.alignment && exp.alignment !== 'auto'
                ? exp.alignment
                : experienceAlign === 'alternating'
                ? idx % 2 === 1
                  ? 'image-right'
                  : 'image-left'
                : experienceAlign;
            const isReversed = effectiveAlign === 'image-right';

            return (
              <article
                key={exp.id}
                className={`exp-showcase-card reveal is-visible ${
                  isReversed ? 'exp-showcase-card--reversed' : ''
                }`}
              >
                <div className="exp-showcase-card__media">
                  {exp.image ? (
                    <button
                      type="button"
                      className="exp-image-btn"
                      onClick={() => setLightboxExp(exp)}
                      aria-label={`View ${exp.company} image`}
                    >
                      <img src={exp.image} alt={`${exp.company} — ${exp.role}`} loading="lazy" />
                      <span className="project-card__zoom">
                        <Maximize2 size={14} />
                        <span>View</span>
                      </span>
                    </button>
                  ) : (
                    <div className="exp-media-fallback">
                      <Briefcase size={34} />
                      <strong>{exp.company}</strong>
                      <span>{exp.period}</span>
                    </div>
                  )}
                </div>

                <div className="exp-showcase-card__content">
                  <div className="timeline-card__top">
                    <div>
                      <div className="timeline-card__badges">
                        <span className="badge badge--accent">{exp.type}</span>
                        <span className="timeline-meta">
                          <MapPin size={13} />
                          {exp.location}
                        </span>
                      </div>
                      <h3 className="timeline-card__role">{exp.role}</h3>
                      <p className="timeline-card__company">{exp.company}</p>
                    </div>

                    <div className="timeline-card__right">
                      <div className="timeline-card__period">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                      {isOwner && (
                        <div className="card-crud-actions">
                          <button
                            type="button"
                            className="icon-btn icon-btn--xs"
                            onClick={() => {
                              setEditingExp(exp);
                              setModalOpen(true);
                            }}
                            title="Edit experience"
                            aria-label={`Edit ${exp.company}`}
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            className="icon-btn icon-btn--xs icon-btn--danger"
                            onClick={() => handleDelete(exp)}
                            title="Delete experience"
                            aria-label={`Delete ${exp.company}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <ul className="timeline-list">
                    {items.map((item, rIdx) => (
                      <li key={rIdx}>
                        <CheckCircle2 size={16} className="timeline-list__icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {!isDetailView && hiddenCount > 0 && (
                    <p className="more-hint">+{hiddenCount} more key responsibilities</p>
                  )}

                  <div className="tech-pills">
                    {(exp.technologies || []).map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {!isDetailView && onSeeMore && (
          <div className="section-more-row">
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => onSeeMore('experience')}
            >
              <span>See Full Work Experience</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {isOwner && (
        <ExperienceFormModal
          isOpen={modalOpen}
          initialExp={editingExp}
          onClose={() => {
            setModalOpen(false);
            setEditingExp(null);
          }}
          onSave={handleSave}
        />
      )}

      {lightboxExp && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxExp(null)}
        >
          <div className="modal-card modal-card--lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-card__header">
              <div>
                <h3 className="modal-card__title">{lightboxExp.company}</h3>
                <p className="modal-card__subtitle">
                  {lightboxExp.role} &middot; {lightboxExp.period}
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setLightboxExp(null)}
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
            </div>
            <div className="detail-modal__media">
              <img src={lightboxExp.image} alt={lightboxExp.company} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
