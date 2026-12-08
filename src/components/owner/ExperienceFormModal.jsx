import { useState, useEffect } from 'react';
import { X, Upload, Image as ImageIcon } from 'lucide-react';
import { readImageAsDataUrl } from '../../utils/fileHelpers';

const EMPTY_EXP = {
  company: '',
  role: '',
  period: '',
  type: 'Full-Time',
  location: 'On-site / Hybrid',
  image: '',
  alignment: 'auto',
  responsibilities: '',
  technologies: '',
};

export default function ExperienceFormModal({ isOpen, initialExp, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_EXP);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (initialExp) {
      setForm({
        company: initialExp.company || '',
        role: initialExp.role || '',
        period: initialExp.period || '',
        type: initialExp.type || 'Full-Time',
        location: initialExp.location || '',
        image: initialExp.image || '',
        alignment: initialExp.alignment || 'auto',
        responsibilities: (initialExp.responsibilities || []).join('\n'),
        technologies: (initialExp.technologies || []).join(', '),
      });
    } else {
      setForm(EMPTY_EXP);
    }
  }, [isOpen, initialExp]);

  if (!isOpen) return null;

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const dataUrl = await readImageAsDataUrl(file);
      setForm((prev) => ({ ...prev, image: dataUrl }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) {
      setError('Company and role are required.');
      return;
    }

    onSave({
      id: initialExp?.id || `exp-${Date.now()}`,
      company: form.company.trim(),
      role: form.role.trim(),
      period: form.period.trim() || 'Present',
      type: form.type.trim() || 'Full-Time',
      location: form.location.trim() || 'India',
      image: form.image.trim(),
      alignment: form.alignment || 'auto',
      responsibilities: form.responsibilities
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      technologies: form.technologies
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="exp-modal-title">
      <div className="modal-card modal-card--lg">
        <div className="modal-card__header">
          <h3 id="exp-modal-title" className="modal-card__title">
            {initialExp ? 'Edit Work Experience' : 'Add Work Experience'}
          </h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {error && <div className="form-alert form-alert--error">{error}</div>}

          <div className="form-grid-2">
            <label className="form-field">
              <span>Company *</span>
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                required
              />
            </label>
            <label className="form-field">
              <span>Role / Title *</span>
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                required
              />
            </label>
          </div>

          <div className="form-grid-2">
            <label className="form-field">
              <span>Period *</span>
              <input
                type="text"
                value={form.period}
                onChange={(e) => setForm({ ...form, period: e.target.value })}
                placeholder="e.g., Dec 2025 – Present"
                required
              />
            </label>
            <label className="form-field">
              <span>Employment Type</span>
              <input
                type="text"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                placeholder="Full-Time / Internship"
              />
            </label>
          </div>

          <div className="form-grid-2">
            <label className="form-field">
              <span>Location</span>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </label>

            <label className="form-field">
              <span>Card Image Alignment</span>
              <select
                value={form.alignment}
                onChange={(e) => setForm({ ...form, alignment: e.target.value })}
              >
                <option value="auto">Auto (Follow Global Layout)</option>
                <option value="image-left">Image Left · Details Right</option>
                <option value="image-right">Details Left · Image Right</option>
              </select>
            </label>
          </div>

          <div className="form-field">
            <span>Experience Image (Workplace, Team, Project Preview, or Certificate)</span>
            <div className="upload-row">
              <label className="btn btn--outline btn--sm upload-btn">
                <Upload size={15} />
                <span>{uploading ? 'Processing...' : 'Upload Image'}</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
              </label>
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="/experience/weblytic-erp.svg or https://..."
              />
            </div>

            {form.image ? (
              <div className="upload-preview">
                <img src={form.image} alt="Experience preview" />
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => setForm({ ...form, image: '' })}
                >
                  Remove Image
                </button>
              </div>
            ) : (
              <div className="upload-placeholder">
                <ImageIcon size={16} />
                <span>Optional — upload a photo or graphic for this experience card.</span>
              </div>
            )}
          </div>

          <label className="form-field">
            <span>Responsibilities &amp; Achievements (one per line)</span>
            <textarea
              rows={4}
              value={form.responsibilities}
              onChange={(e) => setForm({ ...form, responsibilities: e.target.value })}
              placeholder="Developed custom Odoo ERP modules..."
            />
          </label>

          <label className="form-field">
            <span>Technologies (comma separated)</span>
            <input
              type="text"
              value={form.technologies}
              onChange={(e) => setForm({ ...form, technologies: e.target.value })}
              placeholder="Python, Odoo ORM, React.js, PostgreSQL"
            />
          </label>

          <div className="modal-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              {initialExp ? 'Save Experience' : 'Add Experience'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
