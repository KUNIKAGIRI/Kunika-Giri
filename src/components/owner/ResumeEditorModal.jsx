import { useState, useEffect } from 'react';
import { X, Upload, FileText } from 'lucide-react';

export default function ResumeEditorModal({ isOpen, profile, onClose, onSave }) {
  const [resumeUrl, setResumeUrl] = useState('');
  const [resumeFileName, setResumeFileName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setResumeUrl(profile.resumeUrl || '/Kunika_Giri_Resume.pdf');
    setResumeFileName(profile.resumeFileName || 'Kunika_Giri_Resume.pdf');
    setError('');
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const handlePdfUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Please select a PDF file (.pdf).');
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setError('For browser storage, keep uploaded PDFs under 2.5 MB (or paste a hosted PDF URL).');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      setResumeUrl(reader.result);
      setResumeFileName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...profile,
      resumeUrl: resumeUrl.trim() || '/Kunika_Giri_Resume.pdf',
      resumeFileName: resumeFileName.trim() || 'Kunika_Giri_Resume.pdf',
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="resume-edit-title">
      <div className="modal-card">
        <div className="modal-card__header">
          <div className="resume-modal__title-wrap">
            <FileText size={19} />
            <div>
              <h3 id="resume-edit-title" className="modal-card__title">
                Update Downloadable Resume
              </h3>
              <p className="modal-card__subtitle">
                Upload a newer PDF file or update the PDF path/URL.
              </p>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {error && <div className="form-alert form-alert--error">{error}</div>}

          <div className="form-field">
            <span>Upload New Resume PDF</span>
            <label className="btn btn--outline btn--sm upload-btn" style={{ alignSelf: 'flex-start' }}>
              <Upload size={15} />
              <span>Choose PDF File</span>
              <input type="file" accept="application/pdf,.pdf" onChange={handlePdfUpload} hidden />
            </label>
          </div>

          <label className="form-field">
            <span>Download File Name</span>
            <input
              type="text"
              value={resumeFileName}
              onChange={(e) => setResumeFileName(e.target.value)}
              placeholder="Kunika_Giri_Resume.pdf"
            />
          </label>

          <label className="form-field">
            <span>PDF Path / Data URL</span>
            <input
              type="text"
              value={resumeUrl.startsWith('data:') ? '[Uploaded PDF File Ready]' : resumeUrl}
              onChange={(e) => setResumeUrl(e.target.value)}
              readOnly={resumeUrl.startsWith('data:')}
            />
          </label>

          <div className="modal-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Save Resume
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
