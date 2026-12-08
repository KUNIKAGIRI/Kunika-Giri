import { useState } from 'react';
import { FileText, Download, Eye, X, CheckCircle2, Pencil } from 'lucide-react';

export default function ResumeSection({ profile, isOwner, onEditResume }) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="resume-banner reveal">
          <div className="resume-banner__info">
            <span className="section-kicker">Resume</span>
            <h2 className="resume-banner__title">Ready to Review My Full Background?</h2>
            <p className="resume-banner__desc">
              Download my latest one-page PDF resume covering my Python Full Stack development,
              custom Odoo ERP modules, PostgreSQL optimizations, React.js interfaces, and B.Tech
              CSE credentials.
            </p>
            <div className="resume-banner__highlights">
              <span>
                <CheckCircle2 size={15} /> ATS-Friendly Single-Page PDF
              </span>
              <span>
                <CheckCircle2 size={15} /> Weblytic Labs &amp; CodSoft Experience
              </span>
              <span>
                <CheckCircle2 size={15} /> Core ERP &amp; Full-Stack Projects
              </span>
            </div>
          </div>

          <div className="resume-banner__actions">
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="btn btn--primary btn--lg"
            >
              <Download size={18} />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              className="btn btn--outline btn--lg"
              onClick={() => setPreviewOpen(true)}
            >
              <Eye size={18} />
              <span>Preview Resume</span>
            </button>
            {isOwner && (
              <button
                type="button"
                className="btn btn--outline btn--lg"
                onClick={onEditResume}
              >
                <Pencil size={17} />
                <span>Update PDF</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {previewOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewOpen(false);
          }}
        >
          <div className="modal-card modal-card--xl">
            <div className="modal-card__header">
              <div className="resume-modal__title-wrap">
                <FileText size={20} />
                <h3 id="resume-preview-title" className="modal-card__title">
                  {profile.resumeFileName}
                </h3>
              </div>
              <div className="resume-modal__btns">
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName}
                  className="btn btn--primary btn--sm"
                >
                  <Download size={15} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="resume-iframe-wrap">
              <iframe
                src={profile.resumeUrl}
                title={`${profile.name} Resume PDF Preview`}
                className="resume-iframe"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
