import { useState, useEffect } from 'react';
import { X, Plus, Trash2, RotateCcw, GripVertical } from 'lucide-react';
import { PRESET_FA_ICONS } from '../../utils/faIcons';
import { PROFILE } from '../../data/portfolioData';

const DEFAULT_SPOTS = [
  { x: 64, y: 1 },
  { x: 2, y: 2 },
  { x: 82, y: 38 },
  { x: -2, y: 66 },
  { x: 8, y: 93 },
  { x: 58, y: 93 },
  { x: 76, y: 14 },
  { x: -2, y: 34 },
];

export default function FloatingSkillsModal({ isOpen, skills, onClose, onSave }) {
  const [items, setItems] = useState([]);
  const [newLabel, setNewLabel] = useState('');
  const [newIcon, setNewIcon] = useState('fa-solid fa-bolt');
  const [dragIdx, setDragIdx] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    setItems((skills || []).map((item) => ({ ...item })));
    setNewLabel('');
    setNewIcon('fa-solid fa-bolt');
  }, [isOpen, skills]);

  if (!isOpen) return null;

  const handleAdd = (e) => {
    e.preventDefault();
    const label = newLabel.trim();
    if (!label) return;
    const spot = DEFAULT_SPOTS[items.length % DEFAULT_SPOTS.length];
    setItems((prev) => [
      ...prev,
      {
        id: `fs-${Date.now()}`,
        label,
        faIcon: newIcon.trim() || 'fa-solid fa-code',
        x: spot.x,
        y: spot.y,
      },
    ]);
    setNewLabel('');
  };

  const handleDropReorder = (targetIdx) => {
    if (dragIdx === null || dragIdx === targetIdx) return;
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(dragIdx, 1);
      next.splice(targetIdx, 0, moved);
      return next;
    });
    setDragIdx(null);
  };

  const handleResetPositions = () => {
    setItems((prev) =>
      prev.map((item, idx) => {
        const spot = DEFAULT_SPOTS[idx % DEFAULT_SPOTS.length];
        return { ...item, x: spot.x, y: spot.y };
      })
    );
  };

  const handleSave = () => {
    onSave(items);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="fs-modal-title">
      <div className="modal-card modal-card--lg">
        <div className="modal-card__header">
          <div>
            <h3 id="fs-modal-title" className="modal-card__title">
              Edit Floating Skills on Home Spotlight
            </h3>
            <p className="modal-card__subtitle">
              Add, edit, or drag to reorder pills. You can also drag any badge directly around the
              Home card!
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="editor-subblock" onSubmit={handleAdd}>
          <div className="editor-subblock__head">
            <span>Add New Floating Skill Pill</span>
          </div>

          <div className="form-grid-2">
            <label className="form-field">
              <span>Skill Label *</span>
              <input
                type="text"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder="e.g., Odoo 18, FastAPI, AI/RAG"
              />
            </label>

            <label className="form-field">
              <span>Font Awesome Icon Class</span>
              <div className="fa-input-preview">
                <span className="fa-preview-badge" aria-hidden="true">
                  <i className={newIcon || 'fa-solid fa-code'} />
                </span>
                <input
                  type="text"
                  value={newIcon}
                  onChange={(e) => setNewIcon(e.target.value)}
                  placeholder="fa-solid fa-bolt"
                />
              </div>
            </label>
          </div>

          <div className="fa-picker-grid" style={{ maxHeight: 132 }}>
            {PRESET_FA_ICONS.map((icon) => (
              <button
                key={icon.cls}
                type="button"
                className={`fa-picker-btn ${newIcon === icon.cls ? 'is-selected' : ''}`}
                onClick={() => setNewIcon(icon.cls)}
                title={`${icon.label} (${icon.cls})`}
              >
                <i className={icon.cls} aria-hidden="true" />
                <span>{icon.label}</span>
              </button>
            ))}
          </div>

          <button type="submit" className="btn btn--primary btn--sm" style={{ alignSelf: 'flex-start' }}>
            <Plus size={15} />
            <span>Add Floating Skill</span>
          </button>
        </form>

        <div className="editor-subblock" style={{ marginTop: 14 }}>
          <div className="editor-subblock__head">
            <span>Active Floating Skills ({items.length}) — Drag rows to reorder</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={handleResetPositions}
                title="Arrange badges neatly around card edges"
              >
                <RotateCcw size={14} />
                <span>Auto-Arrange</span>
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setItems(PROFILE.floatingSkills)}
              >
                <span>Defaults</span>
              </button>
            </div>
          </div>

          <div className="floating-list-editor">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="floating-list-row"
                draggable
                onDragStart={() => setDragIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDropReorder(idx)}
              >
                <span className="drag-handle" title="Drag to reorder">
                  <GripVertical size={16} />
                </span>
                <span className="fa-preview-badge fa-preview-badge--sm" aria-hidden="true">
                  <i className={item.faIcon} />
                </span>
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) =>
                    setItems((prev) =>
                      prev.map((row, i) => (i === idx ? { ...row, label: e.target.value } : row))
                    )
                  }
                  aria-label="Skill label"
                />
                <input
                  type="text"
                  value={item.faIcon}
                  onChange={(e) =>
                    setItems((prev) =>
                      prev.map((row, i) => (i === idx ? { ...row, faIcon: e.target.value } : row))
                    )
                  }
                  aria-label="Font Awesome class"
                  placeholder="fa-solid fa-code"
                />
                <button
                  type="button"
                  className="icon-btn icon-btn--xs icon-btn--danger"
                  onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
                  aria-label={`Delete ${item.label}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-form__actions" style={{ marginTop: 16 }}>
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn btn--primary" onClick={handleSave}>
            Save Floating Skills
          </button>
        </div>
      </div>
    </div>
  );
}
