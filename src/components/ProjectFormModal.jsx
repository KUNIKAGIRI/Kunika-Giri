import { useState, useEffect } from 'react';
import { X, Upload, Image as ImageIcon, Video, Plus, Trash2, Star } from 'lucide-react';
import {
  readImageAsDataUrl,
  readVideoAsDataUrl,
  getProjectMedia,
} from '../utils/fileHelpers';

const EMPTY_FORM = {
  title: '',
  category: 'Odoo ERP',
  tagline: '',
  description: '',
  technologies: '',
  highlights: '',
  images: [],
  videos: [],
  githubUrl: 'https://github.com/KUNIKAGIRI',
  liveUrl: '',
  featured: false,
};

export default function ProjectFormModal({ isOpen, initialProject, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setImageUrlInput('');
    setVideoUrlInput('');
    if (initialProject) {
      const { images, videos } = getProjectMedia(initialProject);
      setForm({
        title: initialProject.title || '',
        category: initialProject.category || 'Odoo ERP',
        tagline: initialProject.tagline || '',
        description: initialProject.description || '',
        technologies: (initialProject.technologies || []).join(', '),
        highlights: (initialProject.highlights || []).join('\n'),
        images,
        videos,
        githubUrl: initialProject.githubUrl || '',
        liveUrl: initialProject.liveUrl || '',
        featured: Boolean(initialProject.featured),
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [isOpen, initialProject]);

  if (!isOpen) return null;

  const handleMultiImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setError('');
    try {
      const dataUrls = await Promise.all(files.map((file) => readImageAsDataUrl(file)));
      setForm((prev) => ({ ...prev, images: [...prev.images, ...dataUrls] }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddImageUrl = () => {
    const url = imageUrlInput.trim();
    if (!url) return;
    setForm((prev) => ({
      ...prev,
      images: prev.images.includes(url) ? prev.images : [...prev.images, url],
    }));
    setImageUrlInput('');
  };

  const handleVideoUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setError('');
    try {
      const dataUrls = await Promise.all(files.map((file) => readVideoAsDataUrl(file)));
      setForm((prev) => ({ ...prev, videos: [...prev.videos, ...dataUrls] }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddVideoUrl = () => {
    const url = videoUrlInput.trim();
    if (!url) return;
    setForm((prev) => ({
      ...prev,
      videos: prev.videos.includes(url) ? prev.videos : [...prev.videos, url],
    }));
    setVideoUrlInput('');
  };

  const setAsCover = (idx) => {
    setForm((prev) => {
      const next = [...prev.images];
      const [chosen] = next.splice(idx, 1);
      return { ...prev, images: [chosen, ...next] };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    const description = form.description.trim();
    if (!title || !description) {
      setError('Project title and description are required.');
      return;
    }

    const techList = form.technologies
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const highlightList = form.highlights
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);

    onSave({
      id: initialProject?.id || `project-${Date.now()}`,
      title,
      category: form.category.trim() || 'Full Stack',
      tagline: form.tagline.trim() || description.slice(0, 95),
      description,
      technologies: techList.length ? techList : ['Python'],
      highlights: highlightList,
      screenshot: form.images[0] || '',
      images: form.images,
      videos: form.videos,
      githubUrl: form.githubUrl.trim(),
      liveUrl: form.liveUrl.trim(),
      featured: form.featured,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <div className="modal-card modal-card--lg">
        <div className="modal-card__header">
          <div>
            <h3 id="project-modal-title" className="modal-card__title">
              {initialProject ? 'Edit Project' : 'Add New Project'}
            </h3>
            <p className="modal-card__subtitle">
              Add multiple screenshots, demo videos (YouTube, Loom, Vimeo, or MP4), and full tech
              details.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {error && <div className="form-alert form-alert--error">{error}</div>}

          <div className="form-grid-2">
            <label className="form-field">
              <span>Project Title *</span>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Django Inventory Portal"
                required
              />
            </label>

            <label className="form-field">
              <span>Category</span>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="Odoo ERP">Odoo ERP</option>
                <option value="Odoo POS">Odoo POS</option>
                <option value="Full Stack">Full Stack (Python / React)</option>
                <option value="Django / Web">Django / Web</option>
                <option value="Desktop / Java">Desktop / Java</option>
              </select>
            </label>
          </div>

          <label className="form-field">
            <span>Short Tagline</span>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              placeholder="One-line summary shown on project card"
            />
          </label>

          <label className="form-field">
            <span>Full Description *</span>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the business problem, your architecture, and measurable outcome..."
              required
            />
          </label>

          <label className="form-field">
            <span>Technologies (comma separated)</span>
            <input
              type="text"
              value={form.technologies}
              onChange={(e) => setForm({ ...form, technologies: e.target.value })}
              placeholder="Python, Odoo, React.js, PostgreSQL, Docker"
            />
          </label>

          <label className="form-field">
            <span>Key Highlights (one per line)</span>
            <textarea
              rows={3}
              value={form.highlights}
              onChange={(e) => setForm({ ...form, highlights: e.target.value })}
              placeholder="Automated invoice sync via Odoo ORM&#10;Reduced checkout errors across 5 stores"
            />
          </label>

          <div className="form-grid-2">
            <label className="form-field">
              <span>GitHub URL</span>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                placeholder="https://github.com/KUNIKAGIRI/..."
              />
            </label>

            <label className="form-field">
              <span>Live Demo URL (optional)</span>
              <input
                type="url"
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                placeholder="https://..."
              />
            </label>
          </div>

          {/* Multi-Image Gallery */}
          <div className="editor-subblock">
            <div className="editor-subblock__head">
              <span>Project Screenshots ({form.images.length})</span>
              <label className="btn btn--outline btn--sm upload-btn">
                <Upload size={14} />
                <span>{uploading ? 'Processing...' : 'Upload Images'}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleMultiImageUpload}
                  hidden
                />
              </label>
            </div>

            <div className="editor-inline-row">
              <input
                type="text"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="Or paste an image URL (/projects/... or https://...)"
              />
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={handleAddImageUrl}
              >
                <Plus size={14} />
                <span>Add URL</span>
              </button>
            </div>

            {form.images.length > 0 ? (
              <div className="media-thumb-grid">
                {form.images.map((img, idx) => (
                  <div key={idx} className="media-thumb-item">
                    <img src={img} alt={`Screenshot ${idx + 1}`} />
                    <div className="media-thumb-item__actions">
                      {idx === 0 ? (
                        <span className="badge badge--accent">Cover</span>
                      ) : (
                        <button
                          type="button"
                          className="icon-btn icon-btn--xs"
                          onClick={() => setAsCover(idx)}
                          title="Make cover image"
                          aria-label="Set as cover image"
                        >
                          <Star size={12} />
                        </button>
                      )}
                      <button
                        type="button"
                        className="icon-btn icon-btn--xs icon-btn--danger"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            images: prev.images.filter((_, i) => i !== idx),
                          }))
                        }
                        title="Remove image"
                        aria-label="Remove image"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="upload-placeholder">
                <ImageIcon size={16} />
                <span>Select one or multiple screenshots at once to build a gallery.</span>
              </div>
            )}
          </div>

          {/* Demo Videos */}
          <div className="editor-subblock">
            <div className="editor-subblock__head">
              <span>Project Demo Videos ({form.videos.length})</span>
              <label className="btn btn--outline btn--sm upload-btn">
                <Upload size={14} />
                <span>Upload Video (&le;4MB)</span>
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/*"
                  onChange={handleVideoUpload}
                  hidden
                />
              </label>
            </div>

            <div className="editor-inline-row">
              <input
                type="text"
                value={videoUrlInput}
                onChange={(e) => setVideoUrlInput(e.target.value)}
                placeholder="Paste YouTube, Vimeo, Loom, or .mp4 URL"
              />
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={handleAddVideoUrl}
              >
                <Plus size={14} />
                <span>Add Video</span>
              </button>
            </div>

            {form.videos.length > 0 ? (
              <div className="video-list-editor">
                {form.videos.map((vid, idx) => (
                  <div key={idx} className="video-list-item">
                    <Video size={15} />
                    <span className="video-list-item__url">
                      {vid.startsWith('data:') ? `Uploaded Video #${idx + 1}` : vid}
                    </span>
                    <button
                      type="button"
                      className="icon-btn icon-btn--xs icon-btn--danger"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          videos: prev.videos.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label="Remove video"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="upload-placeholder">
                <Video size={16} />
                <span>Add YouTube, Loom, Vimeo links or short MP4 walkthroughs.</span>
              </div>
            )}
          </div>

          <label className="checkbox-field">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />
            <span>Mark as Featured Project</span>
          </label>

          <div className="modal-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              {initialProject ? 'Save Changes' : 'Add Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
