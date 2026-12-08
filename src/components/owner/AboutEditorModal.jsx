import { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

export default function AboutEditorModal({ isOpen, about, onClose, onSave }) {
  const [summary, setSummary] = useState('');
  const [highlights, setHighlights] = useState([]);
  const [pillars, setPillars] = useState([]);

  useEffect(() => {
    if (!isOpen) return;
    setSummary(about.summary || '');
    setHighlights((about.highlights || []).map((h) => ({ ...h })));
    setPillars((about.pillars || []).map((p) => ({ ...p })));
  }, [isOpen, about]);

  if (!isOpen) return null;

  const updateHighlight = (idx, key, val) => {
    setHighlights((prev) => prev.map((item, i) => (i === idx ? { ...item, [key]: val } : item)));
  };

  const updatePillar = (idx, key, val) => {
    setPillars((prev) => prev.map((item, i) => (i === idx ? { ...item, [key]: val } : item)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...about,
      summary: summary.trim(),
      highlights: highlights.filter((h) => h.value.trim() || h.label.trim()),
      pillars: pillars.filter((p) => p.title.trim() || p.detail.trim()),
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="about-editor-title">
      <div className="modal-card modal-card--lg">
        <div className="modal-card__header">
          <div>
            <h3 id="about-editor-title" className="modal-card__title">
              Edit About Me Section
            </h3>
            <p className="modal-card__subtitle">
              Customize your summary, highlight metrics, and career/education pillars.
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>About Summary *</span>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              required
            />
          </label>

          <div className="editor-subblock">
            <div className="editor-subblock__head">
              <span>Highlight Metrics</span>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => setHighlights((prev) => [...prev, { value: '', label: '' }])}
              >
                <Plus size={14} />
                <span>Add Metric</span>
              </button>
            </div>
            {highlights.map((item, idx) => (
              <div key={idx} className="editor-inline-row">
                <input
                  type="text"
                  value={item.value}
                  onChange={(e) => updateHighlight(idx, 'value', e.target.value)}
                  placeholder="Value (e.g. 5+)"
                />
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => updateHighlight(idx, 'label', e.target.value)}
                  placeholder="Label (e.g. ERP Modules)"
                />
                <button
                  type="button"
                  className="icon-btn icon-btn--xs icon-btn--danger"
                  onClick={() => setHighlights((prev) => prev.filter((_, i) => i !== idx))}
                  aria-label="Remove metric"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>

          <div className="editor-subblock">
            <div className="editor-subblock__head">
              <span>About Pillars (Education, Experience, Career Goals)</span>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() =>
                  setPillars((prev) => [...prev, { label: 'Focus', title: '', detail: '' }])
                }
              >
                <Plus size={14} />
                <span>Add Pillar</span>
              </button>
            </div>
            {pillars.map((pillar, idx) => (
              <div key={idx} className="editor-pillar-box">
                <div className="form-grid-2">
                  <input
                    type="text"
                    value={pillar.label}
                    onChange={(e) => updatePillar(idx, 'label', e.target.value)}
                    placeholder="Kicker label"
                  />
                  <div className="editor-inline-row" style={{ margin: 0 }}>
                    <input
                      type="text"
                      value={pillar.title}
                      onChange={(e) => updatePillar(idx, 'title', e.target.value)}
                      placeholder="Pillar title"
                    />
                    <button
                      type="button"
                      className="icon-btn icon-btn--xs icon-btn--danger"
                      onClick={() => setPillars((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label="Remove pillar"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={pillar.detail}
                  onChange={(e) => updatePillar(idx, 'detail', e.target.value)}
                  placeholder="Pillar description..."
                />
              </div>
            ))}
          </div>

          <div className="modal-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Save About Section
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
