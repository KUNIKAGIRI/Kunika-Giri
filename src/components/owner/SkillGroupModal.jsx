import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { PRESET_FA_ICONS } from '../../utils/faIcons';

export default function SkillGroupModal({ isOpen, initialGroup, onClose, onSave }) {
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [skillsText, setSkillsText] = useState('');
  const [faIcon, setFaIcon] = useState('fa-solid fa-code');

  useEffect(() => {
    if (!isOpen) return;
    if (initialGroup) {
      setCategory(initialGroup.category || '');
      setDescription(initialGroup.description || '');
      setSkillsText((initialGroup.skills || []).join(', '));
      setFaIcon(initialGroup.faIcon || 'fa-solid fa-microchip');
    } else {
      setCategory('');
      setDescription('');
      setSkillsText('');
      setFaIcon('fa-solid fa-code');
    }
  }, [isOpen, initialGroup]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const skills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (!category.trim() || skills.length === 0) return;

    onSave({
      id: initialGroup?.id || `skill-group-${Date.now()}`,
      category: category.trim(),
      faIcon: faIcon.trim() || 'fa-solid fa-microchip',
      description: description.trim() || 'Technical capabilities and tools',
      skills,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="skill-modal-title">
      <div className="modal-card modal-card--lg">
        <div className="modal-card__header">
          <h3 id="skill-modal-title" className="modal-card__title">
            {initialGroup ? 'Edit Skill Category' : 'Add Skill Category'}
          </h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-grid-2">
            <label className="form-field">
              <span>Category Name *</span>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g., AI & Automation"
                required
              />
            </label>

            <label className="form-field">
              <span>Font Awesome Icon Class</span>
              <div className="fa-input-preview">
                <span className="fa-preview-badge" aria-hidden="true">
                  <i className={faIcon || 'fa-solid fa-microchip'} />
                </span>
                <input
                  type="text"
                  value={faIcon}
                  onChange={(e) => setFaIcon(e.target.value)}
                  placeholder="fa-solid fa-robot"
                />
              </div>
            </label>
          </div>

          <div className="form-field">
            <span>Pick a Font Awesome Icon (or enter any class above)</span>
            <div className="fa-picker-grid">
              {PRESET_FA_ICONS.map((item) => (
                <button
                  key={item.cls}
                  type="button"
                  className={`fa-picker-btn ${faIcon === item.cls ? 'is-selected' : ''}`}
                  onClick={() => setFaIcon(item.cls)}
                  title={`${item.label} (${item.cls})`}
                >
                  <i className={item.cls} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <label className="form-field">
            <span>Short Description</span>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Containerization, CI/CD, and deployment workflows"
            />
          </label>

          <label className="form-field">
            <span>Skills (comma separated) *</span>
            <textarea
              rows={3}
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              placeholder="Python, Odoo ORM, React.js, PostgreSQL, Docker"
              required
            />
          </label>

          <div className="modal-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              {initialGroup ? 'Save Category' : 'Add Category'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
