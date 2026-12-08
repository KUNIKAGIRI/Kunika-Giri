import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Layers,
  Database,
  Rocket,
  Pencil,
} from 'lucide-react';

const ROTATING_SPECIALTIES = [
  'Enterprise Odoo ERP Customization',
  'Scalable Python & Django Backends',
  'Modern React.js Web Applications',
  'PostgreSQL & Docker Architectures',
];

export default function Hero({ profile, isOwner, onEditProfile }) {
  const [specialtyIdx, setSpecialtyIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSpecialtyIdx((prev) => (prev + 1) % ROTATING_SPECIALTIES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const initials =
    profile.initials ||
    profile.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__glow hero__glow--one" />
        <div className="hero__glow hero__glow--two" />
        <div className="hero__glow hero__glow--three" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__layout">
        <div className="hero__content">
          <div className="hero__top-row reveal is-visible">
            <div className="status-pill">
              <span className="status-pill__dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>
            {isOwner && (
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={onEditProfile}
              >
                <Pencil size={14} />
                <span>Edit Home</span>
              </button>
            )}
          </div>

          <h1 className="hero__title reveal is-visible">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </h1>

          <p className="hero__role reveal is-visible">
            {profile.title} &middot;{' '}
            <span key={specialtyIdx} className="hero__specialty-rotator">
              {ROTATING_SPECIALTIES[specialtyIdx]}
            </span>
          </p>

          <blockquote className="hero__positioning reveal is-visible">
            &ldquo;{profile.coreStatement}&rdquo;
          </blockquote>

          <p className="hero__intro reveal is-visible">{profile.heroIntro}</p>

          <div className="hero__cta-row reveal is-visible">
            <a href="#projects" className="btn btn--primary btn--lg">
              <span>Explore Projects</span>
              <ArrowRight size={18} />
            </a>
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="btn btn--outline btn--lg"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>
            <a href="#contact" className="btn btn--ghost btn--lg">
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero__socials reveal is-visible">
            <a
              href={`mailto:${profile.email}`}
              className="social-chip"
              aria-label={`Email ${profile.name}`}
            >
              <Mail size={16} />
              <span>{profile.email}</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-chip"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="social-chip"
              aria-label="GitHub Profile"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
          </div>

          <div className="hero__pillars-strip reveal is-visible">
            <div className="spotlight-tile spotlight-tile--primary">
              <div className="spotlight-tile__icon">
                <Layers size={18} />
              </div>
              <div>
                <strong>Odoo ERP Specialist</strong>
                <span>Custom ORM, POS, eCommerce &amp; PayPal</span>
              </div>
            </div>

            <div className="spotlight-tile">
              <div className="spotlight-tile__icon">
                <Rocket size={18} />
              </div>
              <div>
                <strong>Full-Stack Web Apps</strong>
                <span>React.js + Python/Django + REST APIs</span>
              </div>
            </div>

            <div className="spotlight-tile">
              <div className="spotlight-tile__icon">
                <Database size={18} />
              </div>
              <div>
                <strong>PostgreSQL &amp; Docker</strong>
                <span>Optimized Schemas &amp; Containerized Delivery</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__visual hero__visual--portrait reveal is-visible">
          <div className="hero-portrait-frame">
            <div className="hero-portrait-ring" aria-hidden="true" />
            {profile.avatar ? (
              <img src={profile.avatar} alt={profile.name} className="hero-portrait-img" />
            ) : (
              <div className="hero-portrait-fallback" aria-label={profile.name}>
                <span>{initials}</span>
                <small>{profile.title}</small>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
