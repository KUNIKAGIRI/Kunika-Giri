import { useState } from 'react';
import { GraduationCap, Calendar, Award, Plus, Pencil, Trash2, ArrowRight } from 'lucide-react';
import EducationFormModal from './owner/EducationFormModal';

export default function Education({
  education,
  isOwner,
  isDetailView = false,
  onChangeEducation,
  onSeeMore,
  showToast,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEdu, setEditingEdu] = useState(null);

  const handleSave = (eduData) => {
    if (editingEdu) {
      onChangeEducation((prev) => prev.map((e) => (e.id === editingEdu.id ? eduData : e)));
      showToast('Education record updated.');
    } else {
      onChangeEducation((prev) => [eduData, ...prev]);
      showToast('Added new education record.');
    }
    setEditingEdu(null);
  };

  const handleDelete = (edu) => {
    onChangeEducation((prev) => prev.filter((e) => e.id !== edu.id));
    showToast(`Removed "${edu.degree}".`);
  };

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header section-header--split reveal">
          <div>
            <span className="section-kicker">Education</span>
            <h2 className="section-title">Academic Background</h2>
            <p className="section-subtitle">
              Computer Science Engineering foundation supporting strong algorithmic thinking,
              database design, and full-stack software engineering.
            </p>
          </div>

          {isOwner && (
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => {
                setEditingEdu(null);
                setModalOpen(true);
              }}
            >
              <Plus size={16} />
              <span>Add Education</span>
            </button>
          )}
        </div>

        <div className={`education-grid ${!isDetailView ? 'education-grid--compact' : ''}`}>
          {(isDetailView ? education : education.slice(0, 2)).map((edu) => (
            <article key={edu.id} className="education-card reveal is-visible">
              <div className="education-card__top">
                <div className="education-card__icon">
                  <GraduationCap size={22} />
                </div>
                <div className="education-card__top-right">
                  <span
                    className={`badge ${
                      edu.status === 'Pursuing' ? 'badge--success' : 'badge--neutral'
                    }`}
                  >
                    {edu.status}
                  </span>
                  {isOwner && (
                    <div className="card-crud-actions">
                      <button
                        type="button"
                        className="icon-btn icon-btn--xs"
                        onClick={() => {
                          setEditingEdu(edu);
                          setModalOpen(true);
                        }}
                        title="Edit education"
                        aria-label={`Edit ${edu.degree}`}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn icon-btn--xs icon-btn--danger"
                        onClick={() => handleDelete(edu)}
                        title="Delete education"
                        aria-label={`Delete ${edu.degree}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <h3 className="education-card__degree">{edu.degree}</h3>
              <p className="education-card__school">{edu.institution}</p>
              <p className="education-card__focus">{edu.focus}</p>

              <div className="education-card__footer">
                <span className="timeline-meta">
                  <Calendar size={14} />
                  {edu.period}
                </span>
                <span className="timeline-meta">
                  <Award size={14} />
                  Verified Record
                </span>
              </div>
            </article>
          ))}
        </div>

        {!isDetailView && onSeeMore && (
          <div className="section-more-row">
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => onSeeMore('education')}
            >
              <span>See All {education.length} Education Records</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {isOwner && (
        <EducationFormModal
          isOpen={modalOpen}
          initialEdu={editingEdu}
          onClose={() => {
            setModalOpen(false);
            setEditingEdu(null);
          }}
          onSave={handleSave}
        />
      )}
    </section>
  );
}
