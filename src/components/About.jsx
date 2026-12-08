import { GraduationCap, Briefcase, Target, Pencil, ArrowRight } from 'lucide-react';

const PILLAR_ICONS = [GraduationCap, Briefcase, Target];

export default function About({ about, isOwner, isDetailView = false, onEditAbout, onSeeMore }) {
  const highlights = isDetailView
    ? about.highlights || []
    : (about.highlights || []).slice(0, 3);
  const pillars = isDetailView ? about.pillars || [] : (about.pillars || []).slice(0, 2);

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header section-header--split reveal is-visible">
          <div>
            <span className="section-kicker">About Me</span>
            <h2 className="section-title">
              Bridging Full-Stack Web Engineering with Enterprise Odoo ERP
            </h2>
            <p className={`section-subtitle ${!isDetailView ? 'line-clamp-3' : ''}`}>
              {about.summary}
            </p>
          </div>
          {isOwner && (
            <button type="button" className="btn btn--outline btn--sm" onClick={onEditAbout}>
              <Pencil size={14} />
              <span>Edit About</span>
            </button>
          )}
        </div>

        <div className="about-highlights reveal is-visible">
          {highlights.map((item) => (
            <div key={item.label} className="metric-card">
              <div className="metric-card__value">{item.value}</div>
              <div className="metric-card__label">{item.label}</div>
            </div>
          ))}
        </div>

        <div className={`pillars-grid ${!isDetailView ? 'pillars-grid--compact' : ''}`}>
          {pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] || Target;
            return (
              <article key={pillar.label} className="pillar-card reveal is-visible">
                <div className="pillar-card__icon">
                  <Icon size={22} />
                </div>
                <span className="pillar-card__label">{pillar.label}</span>
                <h3 className="pillar-card__title">{pillar.title}</h3>
                <p className="pillar-card__detail">{pillar.detail}</p>
              </article>
            );
          })}
        </div>

        {isDetailView && (
          <div className="detail-extra-panel">
            <h3>Core Engineering Philosophy</h3>
            <p>
              I focus on writing clean, maintainable Python and JavaScript code backed by
              well-normalized PostgreSQL databases. Whether customizing Odoo ORM models for sales,
              POS, and eCommerce workflows or building responsive React.js interfaces connected via
              REST APIs, my goal is to ship reliable enterprise software containerized with Docker.
            </p>
          </div>
        )}

        {!isDetailView && onSeeMore && (
          <div className="section-more-row">
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => onSeeMore('about')}
            >
              <span>See More About Me</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
