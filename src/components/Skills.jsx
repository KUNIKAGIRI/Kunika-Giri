import { useState } from 'react';
import { Plus, Pencil, Trash2, ArrowRight } from 'lucide-react';
import SkillGroupModal from './owner/SkillGroupModal';

const FALLBACK_FA_ICONS = {
  backend: 'fa-solid fa-server',
  frontend: 'fa-solid fa-code',
  databases: 'fa-solid fa-database',
  tools: 'fa-solid fa-wrench',
  core: 'fa-solid fa-microchip',
};

export default function Skills({
  skills,
  isOwner,
  isDetailView = false,
  onChangeSkills,
  onSeeMore,
  showToast,
}) {
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);

  const filteredGroups =
    selectedGroup === 'all' ? skills : skills.filter((group) => group.id === selectedGroup);

  const visibleGroups =
    !isDetailView && selectedGroup === 'all' ? filteredGroups.slice(0, 3) : filteredGroups;

  const handleSaveGroup = (groupData) => {
    if (editingGroup) {
      onChangeSkills((prev) => prev.map((g) => (g.id === editingGroup.id ? groupData : g)));
      showToast('Skill category updated.');
    } else {
      onChangeSkills((prev) => [groupData, ...prev]);
      showToast('Added new skill category.');
    }
    setEditingGroup(null);
  };

  const handleDeleteGroup = (group) => {
    onChangeSkills((prev) => prev.filter((g) => g.id !== group.id));
    if (selectedGroup === group.id) setSelectedGroup('all');
    showToast(`Removed "${group.category}".`);
  };

  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <div className="section-header section-header--split reveal is-visible">
          <div>
            <span className="section-kicker">Technical Skills</span>
            <h2 className="section-title">Full-Stack &amp; ERP Engineering Toolkit</h2>
            <p className="section-subtitle">
              Technologies I use daily to craft responsive React interfaces, Python/Django &amp;
              Odoo backends, optimized PostgreSQL schemas, and containerized deployments.
            </p>
          </div>

          {isOwner && (
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => {
                setEditingGroup(null);
                setModalOpen(true);
              }}
            >
              <Plus size={16} />
              <span>Add Skill Category</span>
            </button>
          )}
        </div>

        <div className="filter-bar reveal is-visible" role="tablist" aria-label="Skill category filter">
          <button
            type="button"
            role="tab"
            aria-selected={selectedGroup === 'all'}
            className={`filter-pill ${selectedGroup === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelectedGroup('all')}
          >
            All Skills
          </button>
          {skills.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selectedGroup === group.id}
              className={`filter-pill ${selectedGroup === group.id ? 'is-active' : ''}`}
              onClick={() => setSelectedGroup(group.id)}
            >
              {group.category}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group) => {
            const iconClass =
              group.faIcon || FALLBACK_FA_ICONS[group.id] || 'fa-solid fa-microchip';
            return (
              <article key={group.id} className="skill-card reveal is-visible">
                <div className="skill-card__header">
                  <div className="skill-card__icon" aria-hidden="true">
                    <i className={iconClass} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="project-card__title-row">
                      <h3 className="skill-card__title">{group.category}</h3>
                      {isOwner && (
                        <div className="card-crud-actions">
                          <button
                            type="button"
                            className="icon-btn icon-btn--xs"
                            onClick={() => {
                              setEditingGroup(group);
                              setModalOpen(true);
                            }}
                            title="Edit skill category"
                            aria-label={`Edit ${group.category}`}
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            className="icon-btn icon-btn--xs icon-btn--danger"
                            onClick={() => handleDeleteGroup(group)}
                            title="Delete skill category"
                            aria-label={`Delete ${group.category}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      )}
                    </div>
                    <p className="skill-card__desc">{group.description}</p>
                  </div>
                </div>
                <div className="skill-tags">
                  {(isDetailView ? group.skills : group.skills.slice(0, 5)).map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                  {!isDetailView && group.skills.length > 5 && (
                    <span className="skill-tag skill-tag--more">
                      +{group.skills.length - 5} more
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {!isDetailView && onSeeMore && (
          <div className="section-more-row">
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => onSeeMore('skills')}
            >
              <span>See All {skills.length} Skill Categories</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {isOwner && (
        <SkillGroupModal
          isOpen={modalOpen}
          initialGroup={editingGroup}
          onClose={() => {
            setModalOpen(false);
            setEditingGroup(null);
          }}
          onSave={handleSaveGroup}
        />
      )}
    </section>
  );
}
