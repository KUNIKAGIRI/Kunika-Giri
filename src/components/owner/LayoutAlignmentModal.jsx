import { useState, useEffect } from 'react';
import {
  X,
  AlignLeft,
  AlignCenter,
  ArrowLeftRight,
  PanelLeft,
  PanelRight,
  LayoutGrid,
} from 'lucide-react';

export default function LayoutAlignmentModal({ isOpen, layout, onClose, onSave }) {
  const [form, setForm] = useState(layout);

  useEffect(() => {
    if (isOpen) {
      setForm({ ...layout });
    }
  }, [isOpen, layout]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="align-modal-title">
      <div className="modal-card modal-card--lg">
        <div className="modal-card__header">
          <div>
            <h3 id="align-modal-title" className="modal-card__title">
              Layout &amp; Alignment Options
            </h3>
            <p className="modal-card__subtitle">
              Customize how your Home hero, section headings, experience cards, and project cards
              align.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="editor-subblock">
            <div className="editor-subblock__head">
              <span>Home Hero Alignment</span>
            </div>
            <div className="align-option-grid">
              {[
                { id: 'split', label: 'Data Left · Image Right', icon: PanelRight },
                { id: 'flipped', label: 'Image Left · Data Right', icon: PanelLeft },
                { id: 'centered', label: 'Centered Stacked', icon: AlignCenter },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`align-choice-btn ${form.heroAlign === opt.id ? 'is-selected' : ''}`}
                    onClick={() => setForm({ ...form, heroAlign: opt.id })}
                  >
                    <Icon size={18} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="editor-subblock">
            <div className="editor-subblock__head">
              <span>Section Headings Alignment</span>
            </div>
            <div className="align-option-grid align-option-grid--2">
              {[
                { id: 'left', label: 'Left Aligned', icon: AlignLeft },
                { id: 'center', label: 'Centered Headings', icon: AlignCenter },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`align-choice-btn ${
                      form.sectionHeaderAlign === opt.id ? 'is-selected' : ''
                    }`}
                    onClick={() => setForm({ ...form, sectionHeaderAlign: opt.id })}
                  >
                    <Icon size={18} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="editor-subblock">
            <div className="editor-subblock__head">
              <span>Work Experience Card Alignment</span>
            </div>
            <div className="align-option-grid">
              {[
                { id: 'alternating', label: 'Zig-Zag (Left / Right)', icon: ArrowLeftRight },
                { id: 'image-left', label: 'All Images Left', icon: PanelLeft },
                { id: 'image-right', label: 'All Images Right', icon: PanelRight },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`align-choice-btn ${
                      form.experienceAlign === opt.id ? 'is-selected' : ''
                    }`}
                    onClick={() => setForm({ ...form, experienceAlign: opt.id })}
                  >
                    <Icon size={18} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="editor-subblock">
            <div className="editor-subblock__head">
              <span>Cards Content Alignment (Skills, Projects, Education)</span>
            </div>
            <div className="align-option-grid align-option-grid--2">
              {[
                { id: 'left', label: 'Left Aligned Cards', icon: LayoutGrid },
                { id: 'center', label: 'Centered Cards', icon: AlignCenter },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`align-choice-btn ${
                      form.projectsAlign === opt.id ? 'is-selected' : ''
                    }`}
                    onClick={() => setForm({ ...form, projectsAlign: opt.id })}
                  >
                    <Icon size={18} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="modal-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Apply Alignment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
