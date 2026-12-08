import {
  Terminal,
  Download,
  ArrowUpRight,
  MapPin,
  Mail,
  Linkedin,
  Github,
} from 'lucide-react';

export default function Footer({ profile, onNavigatePage }) {
  const year = new Date().getFullYear();

  const handlePageJump = (e, page) => {
    if (onNavigatePage) {
      e.preventDefault();
      onNavigatePage(page);
    }
  };

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__col--brand">
          <div className="footer__brand">
            <span className="navbar__logo">
              <Terminal size={16} aria-hidden="true" />
            </span>
            <div>
              <strong>{profile.name}</strong>
              <p>{profile.title}</p>
            </div>
          </div>
          <p className="footer__tagline">{profile.coreStatement}</p>
          <span className="footer__location">
            <MapPin size={14} aria-hidden="true" />
            <span>{profile.location}</span>
          </span>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Quick Highlights</h3>
          <ul className="footer__list">
            <li>
              <a href="#/page/projects" onClick={(e) => handlePageJump(e, 'projects')}>
                <span>All Projects &amp; Demos</span>
                <ArrowUpRight size={14} />
              </a>
            </li>
            <li>
              <a href="#/page/experience" onClick={(e) => handlePageJump(e, 'experience')}>
                <span>Full Work Experience</span>
                <ArrowUpRight size={14} />
              </a>
            </li>
            <li>
              <a href="#/page/skills" onClick={(e) => handlePageJump(e, 'skills')}>
                <span>Complete Tech Stack</span>
                <ArrowUpRight size={14} />
              </a>
            </li>
            <li>
              <a href={profile.resumeUrl} download={profile.resumeFileName}>
                <span>Download Resume (PDF)</span>
                <Download size={14} />
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Direct Channels</h3>
          <p className="footer__connect-note">
            Available for Python Full-Stack, Django, React.js &amp; Odoo ERP roles.
          </p>
          <div className="footer__channels">
            <a href={`mailto:${profile.email}`} className="footer__channel-pill">
              <Mail size={15} />
              <span>{profile.email}</span>
            </a>
            <div className="footer__social-row">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="footer__social-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="footer__social-btn"
                aria-label="GitHub"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container footer__bottom footer__bottom--clean">
        <span>
          &copy; {year} {profile.name} &middot; {profile.title}
        </span>
        <span className="footer__stack-note">Enterprise Odoo ERP &amp; Full-Stack Engineering</span>
      </div>
    </footer>
  );
}
