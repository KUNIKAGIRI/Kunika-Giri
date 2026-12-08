import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const EMPTY_EDU = {
  degree: '',
  institution: '',
  period: '',
  status: 'Completed',
  focus: '',
};

export default function EducationFormModal({ isOpen, initialEdu, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_EDU);

  useEffect(() => {
    if (!isOpen) return;
    if (initialEdu) {
      setForm({
        degree: initialEdu.degree || '',
        institution: initialEdu.institution || '',
        period: initialEdu.period || '',
        status: initialEdu.status || 'Completed',
        focus: initialEdu.focus || '',
      });
    } else {
      setForm(EMPTY_EDU);
    }
  }, [isOpen, initialEdu]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.degree.trim() || !form.institution.trim()) return;

    onSave({
      id: initialEdu?.id || `edu-${Date.now()}`,
      degree: form.degree.trim(),
      institution: form.institution.trim(),
      period: form.period.trim(),
      status: form.status.trim() || 'Completed',
      focus: form.focus.trim(),
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="edu-modal-title">
      <div className="modal-card">
        <div className="modal-card__header">
          <h3 id="edu-modal-title" className="modal-card__title">
            {initialEdu ? 'Edit Education' : 'Add Education'}
          </h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Degree / Qualification *</span>
            <input
              type="text"
              value={form.degree}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
              placeholder="e.g., B.Tech, Computer Science Engineering"
              required
            />
          </label>

          <label className="form-field">
            <span>College / School *</span>
            <input
              type="text"
              value={form.institution}
              onChange={(e) => setForm({ ...form, institution: e.target.value })}
              required
            />
          </label>

          <div className="form-grid-2">
            <label className="form-field">
              <span>Duration / Year *</span>
              <input
                type="text"
                value={form.period}
                onChange={(e) => setForm({ ...form, period: e.target.value })}
                placeholder="Aug 2022 – 2026"
                required
              />
            </label>
            <label className="form-field">
              <span>Status</span>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Pursuing">Pursuing</option>
                <option value="Completed">Completed</option>
              </select>
            </label>
          </div>

          <label className="form-field">
            <span>Focus / Highlights</span>
            <textarea
              rows={3}
              value={form.focus}
              onChange={(e) => setForm({ ...form, focus: e.target.value })}
            />
          </label>

          <div className="modal-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              {initialEdu ? 'Save Education' : 'Add Education'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
