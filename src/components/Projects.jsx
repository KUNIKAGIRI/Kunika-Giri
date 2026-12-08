import { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Github,
  ExternalLink,
  Pencil,
  Trash2,
  Maximize2,
  Layers,
  ArrowRight,
  Image as ImageIcon,
  Video,
} from 'lucide-react';
import { getProjectMedia } from '../utils/fileHelpers';
import ProjectFormModal from './ProjectFormModal';
import ProjectDetailModal from './ProjectDetailModal';

export default function Projects({
  projects,
  isOwner,
  isDetailView = false,
  onChangeProjects,
  onSeeMore,
  showToast,
}) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const filterTags = useMemo(() => {
    const counts = new Map();
    projects.forEach((p) => {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
      (p.technologies || []).forEach((tech) => {
        counts.set(tech, (counts.get(tech) || 0) + 1);
      });
    });
    const topTags = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([tag]) => tag)
      .slice(0, 7);
    return ['All', ...topTags];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesFilter =
        activeFilter === 'All' ||
        project.category === activeFilter ||
        (project.technologies || []).some(
          (tech) => tech.toLowerCase() === activeFilter.toLowerCase()
        );

      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        (project.technologies || []).some((t) => t.toLowerCase().includes(q));

      return matchesFilter && matchesSearch;
    });
  }, [projects, activeFilter, searchQuery]);

  const displayedProjects = isDetailView ? filteredProjects : filteredProjects.slice(0, 3);

  const handleSaveProject = (projectData) => {
    if (editingProject) {
      onChangeProjects((prev) =>
        prev.map((p) => (p.id === editingProject.id ? { ...p, ...projectData } : p))
      );
      showToast('Project updated successfully.');
    } else {
      onChangeProjects((prev) => [projectData, ...prev]);
      showToast('New project added to your portfolio.');
    }
    setEditingProject(null);
  };

  const handleDeleteProject = (project) => {
    onChangeProjects((prev) => prev.filter((p) => p.id !== project.id));
    showToast(`Removed "${project.title}".`);
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header section-header--split reveal">
          <div>
            <span className="section-kicker">Featured Projects</span>
            <h2 className="section-title">Real-World ERP Modules &amp; Applications</h2>
            <p className="section-subtitle">
              Filter by technology or inspect screenshots and architecture highlights for each
              project.
            </p>
          </div>

          {isOwner && (
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => {
                setEditingProject(null);
                setFormOpen(true);
              }}
            >
              <Plus size={16} />
              <span>Add Project</span>
            </button>
          )}
        </div>

        <div className="projects-controls reveal">
          <div className="filter-bar" role="tablist" aria-label="Filter projects by technology">
            {filterTags.map((tag) => (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={activeFilter === tag}
                className={`filter-pill ${activeFilter === tag ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects"
            />
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state reveal is-visible">
            <p>No projects matched &ldquo;{searchQuery || activeFilter}&rdquo;.</p>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => {
                setActiveFilter('All');
                setSearchQuery('');
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {displayedProjects.map((project) => {
              const { images, videos } = getProjectMedia(project);
              const coverImage = images[0] || '';
              return (
              <article key={project.id} className="project-card reveal is-visible">
                <div
                  className="project-card__media"
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  aria-label={`Inspect ${project.title} details and media`}
                >
                  {coverImage ? (
                    <img
                      src={coverImage}
                      alt={`${project.title} preview`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="project-fallback-banner">
                      <Layers size={28} />
                      <span>{project.title}</span>
                    </div>
                  )}
                  <span className="project-card__category">{project.category}</span>
                  {(images.length > 1 || videos.length > 0) && (
                    <span className="project-card__media-count">
                      {images.length > 1 && (
                        <span>
                          <ImageIcon size={11} /> {images.length}
                        </span>
                      )}
                      {videos.length > 0 && (
                        <span>
                          <Video size={11} /> {videos.length}
                        </span>
                      )}
                    </span>
                  )}
                  <span className="project-card__zoom">
                    <Maximize2 size={14} />
                    <span>Preview</span>
                  </span>
                </div>

                <div className="project-card__body">
                  <div className="project-card__title-row">
                    <h3 className="project-card__title">{project.title}</h3>
                    {isOwner && (
                      <div className="card-crud-actions">
                        <button
                          type="button"
                          className="icon-btn icon-btn--xs"
                          onClick={() => {
                            setEditingProject(project);
                            setFormOpen(true);
                          }}
                          title="Edit project"
                          aria-label={`Edit ${project.title}`}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn icon-btn--xs icon-btn--danger"
                          onClick={() => handleDeleteProject(project)}
                          title="Delete project"
                          aria-label={`Delete ${project.title}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="project-card__tagline">{project.tagline}</p>
                  <p className="project-card__desc">{project.description}</p>

                  <div className="tech-pills">
                    {(project.technologies || []).map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-card__footer">
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    View Architecture
                  </button>

                  <div className="project-card__links">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="icon-link"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} live preview`}
                        className="icon-link"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
              );
            })}

            {isOwner && (
              <button
                type="button"
                className="add-placeholder-card reveal is-visible"
                onClick={() => {
                  setEditingProject(null);
                  setFormOpen(true);
                }}
              >
                <span className="add-placeholder-card__icon">
                  <Plus size={24} />
                </span>
                <strong>Upload New Project</strong>
                <span>Add screenshots, tech stack, and links dynamically.</span>
              </button>
            )}
          </div>
        )}

        {!isDetailView && onSeeMore && (
          <div className="section-more-row">
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => onSeeMore('projects')}
            >
              <span>See All {projects.length} Projects</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {isOwner && (
        <ProjectFormModal
          isOpen={formOpen}
          initialProject={editingProject}
          onClose={() => {
            setFormOpen(false);
            setEditingProject(null);
          }}
          onSave={handleSaveProject}
        />
      )}

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
