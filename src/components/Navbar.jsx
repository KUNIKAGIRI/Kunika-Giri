import { useState, useEffect, useRef } from 'react';
import {
  Palette,
  Check,
  Download,
  Menu,
  X,
  Terminal,
  Lock,
  Unlock,
} from 'lucide-react';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  profile,
  theme,
  themes,
  onSelectTheme,
  isOwner,
  activePage,
  onNavigateSection,
  onOpenOwnerLogin,
  onLockOwner,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (activePage) return;
      const offset = 130;
      let current = 'home';
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activePage]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const currentHighlight = activePage || activeSection;

  const handleLinkClick = (e, id) => {
    setMobileOpen(false);
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(id);
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="navbar__brand"
          aria-label={`${profile.name} Home`}
        >
          <span className="navbar__logo">
            <Terminal size={16} aria-hidden="true" />
          </span>
          <span className="navbar__brand-text">
            {profile.name.split(' ')[0]}<span className="accent-dot">.</span>dev
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`navbar__link ${currentHighlight === link.id ? 'is-active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <div className="theme-switcher" ref={themeMenuRef}>
            <button
              type="button"
              className={`icon-btn ${themeMenuOpen ? 'is-active' : ''}`}
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              title="Switch Portfolio Theme"
              aria-label="Choose portfolio theme"
              aria-expanded={themeMenuOpen}
            >
              <Palette size={17} />
            </button>

            {themeMenuOpen && (
              <div className="theme-popover" role="menu" aria-label="Theme presets">
                <div className="theme-popover__heading">Choose Theme</div>
                <div className="theme-popover__list">
                  {themes.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={theme === item.id}
                      className={`theme-option ${theme === item.id ? 'is-active' : ''}`}
                      onClick={() => {
                        onSelectTheme(item.id);
                        setThemeMenuOpen(false);
                      }}
                    >
                      <span className="theme-option__left">
                        <span className="theme-option__swatches" aria-hidden="true">
                          {item.preview.map((color, idx) => (
                            <span key={idx} style={{ backgroundColor: color }} />
                          ))}
                        </span>
                        <span className="theme-option__name">{item.name}</span>
                      </span>

                      <span className="theme-option__mode">
                        {theme === item.id ? <Check size={14} /> : item.mode}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            className={`icon-btn ${isOwner ? 'is-active' : ''}`}
            onClick={isOwner ? onLockOwner : onOpenOwnerLogin}
            title={isOwner ? 'Lock Owner Mode' : 'Owner Edit Mode (Passcode Required)'}
            aria-label={isOwner ? 'Lock Owner Mode' : 'Unlock Owner Edit Mode'}
          >
            {isOwner ? <Unlock size={16} /> : <Lock size={16} />}
          </button>

          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="btn btn--sm btn--primary navbar__resume-btn"
          >
            <Download size={15} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <nav className="mobile-drawer__nav">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`mobile-drawer__link ${currentHighlight === link.id ? 'is-active' : ''}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              onClick={() => setMobileOpen(false)}
              className="btn btn--primary mobile-drawer__cta"
            >
              <Download size={16} />
              <span>Download Resume PDF</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
