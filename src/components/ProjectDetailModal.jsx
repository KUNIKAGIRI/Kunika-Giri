import { useState, useEffect } from 'react';
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  Layers,
  ChevronLeft,
  ChevronRight,
  Video,
  Image as ImageIcon,
} from 'lucide-react';
import { getProjectMedia, parseVideoSource } from '../utils/fileHelpers';

export default function ProjectDetailModal({ project, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project]);

  if (!project) return null;

  const { images, videos } = getProjectMedia(project);
  const mediaItems = [
    ...images.map((src, i) => ({ type: 'image', src, label: `Image ${i + 1}` })),
    ...videos.map((src, i) => ({ type: 'video', src, label: `Video ${i + 1}` })),
  ];

  const currentMedia = mediaItems[activeIndex] || null;
  const videoEmbed = currentMedia?.type === 'video' ? parseVideoSource(currentMedia.src) : null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % mediaItems.length);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card modal-card--lg">
        <div className="modal-card__header">
          <div>
            <span className="badge badge--accent">{project.category}</span>
            <h3 id="project-detail-title" className="modal-card__title" style={{ marginTop: 8 }}>
              {project.title}
            </h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close detail view">
            <X size={18} />
          </button>
        </div>

        <div className="gallery-stage">
          <div className="detail-modal__media gallery-stage__frame">
            {currentMedia ? (
              currentMedia.type === 'image' ? (
                <img
                  src={currentMedia.src}
                  alt={`${project.title} — ${currentMedia.label}`}
                />
              ) : videoEmbed?.kind === 'iframe' ? (
                <iframe
                  src={videoEmbed.src}
                  title={`${project.title} video walkthrough`}
                  className="gallery-video-iframe"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={videoEmbed?.src}
                  controls
                  className="gallery-video-player"
                />
              )
            ) : (
              <div className="project-fallback-banner project-fallback-banner--lg">
                <Layers size={34} />
                <span>{project.title}</span>
              </div>
            )}

            {mediaItems.length > 1 && (
              <>
                <button
                  type="button"
                  className="gallery-nav gallery-nav--prev"
                  onClick={goPrev}
                  aria-label="Previous media"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="gallery-nav gallery-nav--next"
                  onClick={goNext}
                  aria-label="Next media"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {mediaItems.length > 1 && (
            <div className="gallery-thumbs" role="tablist" aria-label="Project media items">
              {mediaItems.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`gallery-thumb ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  {item.type === 'image' ? (
                    <>
                      <img src={item.src} alt={item.label} />
                      <span className="gallery-thumb__badge">
                        <ImageIcon size={11} />
                      </span>
                    </>
                  ) : (
                    <div className="gallery-thumb__video">
                      <Video size={18} />
                      <span>{item.label}</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-modal__body">
          <p className="detail-modal__desc">{project.description}</p>

          {project.highlights && project.highlights.length > 0 && (
            <div className="detail-modal__section">
              <h4>Key Engineering Highlights</h4>
              <ul className="timeline-list">
                {project.highlights.map((item, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} className="timeline-list__icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="detail-modal__section">
            <h4>Tech Stack</h4>
            <div className="tech-pills">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="detail-modal__actions">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--outline"
              >
                <Github size={16} />
                <span>View on GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary"
              >
                <ExternalLink size={16} />
                <span>Live Preview</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
