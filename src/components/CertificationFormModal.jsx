import { useState, useEffect } from 'react';
import { X, Upload, Award } from 'lucide-react';
import { readImageAsDataUrl } from '../utils/fileHelpers';

const EMPTY_CERT = {
  title: '',
  issuer: '',
  date: '',
  credentialId: '',
  credentialUrl: '',
  skills: '',
  summary: '',
  image: '',
};

export default function CertificationFormModal({ isOpen, initialCert, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_CERT);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (initialCert) {
      setForm({
        title: initialCert.title || '',
        issuer: initialCert.issuer || '',
        date: initialCert.date || '',
        credentialId: initialCert.credentialId || '',
        credentialUrl: initialCert.credentialUrl || '',
        skills: (initialCert.skills || []).join(', '),
        summary: initialCert.summary || '',
        image: initialCert.image || '',
      });
    } else {
      setForm(EMPTY_CERT);
    }
  }, [isOpen, initialCert]);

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
    const title = form.title.trim();
    const issuer = form.issuer.trim();
    if (!title || !issuer) {
      setError('Certificate title and issuing organization are required.');
      return;
    }

    const skillsList = form.skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      id: initialCert?.id || `cert-${Date.now()}`,
      title,
      issuer,
      date: form.date.trim() || '2026',
      credentialId: form.credentialId.trim(),
      credentialUrl: form.credentialUrl.trim(),
      skills: skillsList,
      summary: form.summary.trim(),
      image: form.image.trim(),
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cert-modal-title">
      <div className="modal-card">
        <div className="modal-card__header">
          <div>
            <h3 id="cert-modal-title" className="modal-card__title">
              {initialCert ? 'Edit Certification' : 'Add Course or Certificate'}
            </h3>
            <p className="modal-card__subtitle">
              Add technical certifications, courses, and certificate images anytime.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {error && <div className="form-alert form-alert--error">{error}</div>}

          <label className="form-field">
            <span>Course / Certificate Title *</span>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., Odoo 18 Functional & Technical Certification"
              required
            />
          </label>

          <div className="form-grid-2">
            <label className="form-field">
              <span>Issuing Organization *</span>
              <input
                type="text"
                value={form.issuer}
                onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                placeholder="e.g., Coursera / Udemy / Odoo"
                required
              />
            </label>

            <label className="form-field">
              <span>Issue Date</span>
              <input
                type="text"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                placeholder="e.g., Aug 2025"
              />
            </label>
          </div>

          <div className="form-grid-2">
            <label className="form-field">
              <span>Credential ID (optional)</span>
              <input
                type="text"
                value={form.credentialId}
                onChange={(e) => setForm({ ...form, credentialId: e.target.value })}
                placeholder="e.g., UC-94201-PY"
              />
            </label>

            <label className="form-field">
              <span>Verification URL (optional)</span>
              <input
                type="url"
                value={form.credentialUrl}
                onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
                placeholder="https://..."
              />
            </label>
          </div>

          <label className="form-field">
            <span>Skills Covered (comma separated)</span>
            <input
              type="text"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              placeholder="Python, Django, PostgreSQL, REST APIs"
            />
          </label>

          <label className="form-field">
            <span>Summary / Notes (optional)</span>
            <textarea
              rows={2}
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              placeholder="Key takeaways or capstone project completed..."
            />
          </label>

          <div className="form-field">
            <span>Certificate Image (Upload or URL)</span>
            <div className="upload-row">
              <label className="btn btn--outline btn--sm upload-btn">
                <Upload size={15} />
                <span>{uploading ? 'Processing...' : 'Upload Certificate'}</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
              </label>
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="Optional image URL"
              />
            </div>

            {form.image ? (
              <div className="upload-preview">
                <img src={form.image} alt="Certificate preview" />
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => setForm({ ...form, image: '' })}
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="upload-placeholder">
                <Award size={16} />
                <span>Optional — upload a PNG/JPG certificate badge or screenshot.</span>
              </div>
            )}
          </div>

          <div className="modal-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              {initialCert ? 'Save Certificate' : 'Add Certificate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
