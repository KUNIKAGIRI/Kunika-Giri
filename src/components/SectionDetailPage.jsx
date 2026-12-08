import { ArrowLeft } from 'lucide-react';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import Experience from './Experience';
import Education from './Education';
import Certifications from './Certifications';

const PAGE_LABELS = {
  about: 'About Me',
  skills: 'Technical Skills',
  projects: 'Projects',
  experience: 'Work Experience',
  education: 'Education',
  certifications: 'Certifications',
};

export default function SectionDetailPage({
  page,
  data,
  isOwner,
  onBack,
  onNavigatePage,
  onEditAbout,
  onChangeSkills,
  onChangeProjects,
  onChangeExperience,
  onChangeEducation,
  onChangeCertifications,
  showToast,
}) {
  const otherPages = Object.keys(PAGE_LABELS).filter((key) => key !== page);

  return (
    <div className="detail-page">
      <div className="detail-page__topbar">
        <div className="container detail-page__topbar-inner">
          <button type="button" className="btn btn--outline btn--sm" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </button>

          <div className="detail-page__breadcrumb" aria-label="Breadcrumb">
            <span>Portfolio</span>
            <span>/</span>
            <strong>{PAGE_LABELS[page] || 'Details'}</strong>
          </div>
        </div>
      </div>

      {page === 'about' && (
        <About
          about={data.about}
          isOwner={isOwner}
          isDetailView
          onEditAbout={onEditAbout}
        />
      )}

      {page === 'skills' && (
        <Skills
          skills={data.skills}
          isOwner={isOwner}
          isDetailView
          onChangeSkills={onChangeSkills}
          showToast={showToast}
        />
      )}

      {page === 'projects' && (
        <Projects
          projects={data.projects}
          isOwner={isOwner}
          isDetailView
          onChangeProjects={onChangeProjects}
          showToast={showToast}
        />
      )}

      {page === 'experience' && (
        <Experience
          experience={data.experience}
          experienceAlign={data.layout?.experienceAlign || 'alternating'}
          isOwner={isOwner}
          isDetailView
          onChangeExperience={onChangeExperience}
          showToast={showToast}
        />
      )}

      {page === 'education' && (
        <Education
          education={data.education}
          isOwner={isOwner}
          isDetailView
          onChangeEducation={onChangeEducation}
          showToast={showToast}
        />
      )}

      {page === 'certifications' && (
        <Certifications
          certifications={data.certifications}
          isOwner={isOwner}
          isDetailView
          onChangeCertifications={onChangeCertifications}
          showToast={showToast}
        />
      )}

      <div className="detail-page__footer-nav">
        <div className="container detail-page__footer-inner">
          <span className="mono-label">Explore other sections:</span>
          <div className="detail-page__pills">
            {otherPages.map((key) => (
              <button
                key={key}
                type="button"
                className="filter-pill"
                onClick={() => onNavigatePage(key)}
              >
                {PAGE_LABELS[key]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
