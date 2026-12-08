import { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';
import { readImageAsDataUrl } from '../../utils/fileHelpers';

export default function ProfileAboutModal({ isOpen, profile, about, onClose, onSave }) {
  const [form, setForm] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setForm({
      name: profile.name || '',
      avatar: profile.avatar || '',
      title: profile.title || '',
      subtitle: profile.subtitle || '',
      availability: profile.availability || '',
      coreStatement: profile.coreStatement || '',
      heroIntro: profile.heroIntro || '',
      email: profile.email || '',
      web3formsKey: profile.web3formsKey || '',
      contactEndpoint: profile.contactEndpoint || '',
      phone: profile.phone || '',
      location: profile.location || '',
      linkedin: profile.linkedin || '',
      github: profile.github || '',
      resumeUrl: profile.resumeUrl || '',
      aboutSummary: about.summary || '',
    });
  }, [isOpen, profile, about]);

  if (!isOpen || !form) return null;

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await readImageAsDataUrl(file, 600);
      setForm((prev) => ({ ...prev, avatar: dataUrl }));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(
      {
        ...profile,
        name: form.name.trim(),
        avatar: form.avatar.trim(),
        title: form.title.trim(),
        subtitle: form.subtitle.trim(),
        availability: form.availability.trim(),
        coreStatement: form.coreStatement.trim(),
        heroIntro: form.heroIntro.trim(),
        email: form.email.trim(),
        web3formsKey: form.web3formsKey.trim(),
        contactEndpoint: form.contactEndpoint.trim(),
        phone: form.phone.trim(),
        location: form.location.trim(),
        linkedin: form.linkedin.trim(),
        github: form.github.trim(),
        resumeUrl: form.resumeUrl.trim(),
      },
      {
        ...about,
        summary: form.aboutSummary.trim(),
      }
    );
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="profile-modal-title">
      <div className="modal-card modal-card--lg">
        <div className="modal-card__header">
          <div>
            <h3 id="profile-modal-title" className="modal-card__title">
              Edit Home, About &amp; Contact Info
            </h3>
            <p className="modal-card__subtitle">
              Updates take effect immediately; export portfolioData.js when ready to publish.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-grid-2">
            <label className="form-field">
              <span>Full Name *</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </label>
            <label className="form-field">
              <span>Professional Title *</span>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </label>
          </div>

          <div className="form-grid-2">
            <label className="form-field">
              <span>Subtitle</span>
              <input
                type="text"
                value={form.subtitle}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              />
            </label>
            <label className="form-field">
              <span>Status Pill Text</span>
              <input
                type="text"
                value={form.availability}
                onChange={(e) => setForm({ ...form, availability: e.target.value })}
              />
            </label>
          </div>

          <label className="form-field">
            <span>Profile Photo (Optional — shown in Hero Spotlight)</span>
            <div className="upload-row">
              <label className="btn btn--outline btn--sm upload-btn">
                <Upload size={15} />
                <span>{uploading ? 'Processing...' : 'Upload Photo'}</span>
                <input type="file" accept="image/*" onChange={handleAvatarUpload} hidden />
              </label>
              <input
                type="text"
                value={form.avatar}
                onChange={(e) => setForm({ ...form, avatar: e.target.value })}
                placeholder="Or paste photo URL"
              />
              {form.avatar && (
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => setForm({ ...form, avatar: '' })}
                >
                  Clear
                </button>
              )}
            </div>
          </label>

          <label className="form-field">
            <span>Core Positioning Quote</span>
            <input
              type="text"
              value={form.coreStatement}
              onChange={(e) => setForm({ ...form, coreStatement: e.target.value })}
            />
          </label>

          <label className="form-field">
            <span>Hero Introduction</span>
            <textarea
              rows={2}
              value={form.heroIntro}
              onChange={(e) => setForm({ ...form, heroIntro: e.target.value })}
            />
          </label>

          <label className="form-field">
            <span>About Me Summary</span>
            <textarea
              rows={3}
              value={form.aboutSummary}
              onChange={(e) => setForm({ ...form, aboutSummary: e.target.value })}
            />
          </label>

          <div className="form-grid-2">
            <label className="form-field">
              <span>Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
            <label className="form-field">
              <span>Phone</span>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </label>
          </div>

          <label className="form-field">
            <span>Web3Forms Access Key (Free direct email to Gmail — web3forms.com)</span>
            <input
              type="text"
              value={form.web3formsKey}
              onChange={(e) => setForm({ ...form, web3formsKey: e.target.value })}
              placeholder="Paste your Web3Forms access_key (or set VITE_WEB3FORMS_KEY in .env)"
            />
          </label>

          <label className="form-field">
            <span>Custom Form Endpoint (Optional — Formspree / Django API URL)</span>
            <input
              type="url"
              value={form.contactEndpoint}
              onChange={(e) => setForm({ ...form, contactEndpoint: e.target.value })}
              placeholder="Leave blank to use Gmail SMTP / Web3Forms"
            />
          </label>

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
              <span>Resume PDF Path / URL</span>
              <input
                type="text"
                value={form.resumeUrl}
                onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
              />
            </label>
          </div>

          <div className="form-grid-2">
            <label className="form-field">
              <span>LinkedIn URL</span>
              <input
                type="url"
                value={form.linkedin}
                onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
              />
            </label>
            <label className="form-field">
              <span>GitHub URL</span>
              <input
                type="url"
                value={form.github}
                onChange={(e) => setForm({ ...form, github: e.target.value })}
              />
            </label>
          </div>

          <div className="modal-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
