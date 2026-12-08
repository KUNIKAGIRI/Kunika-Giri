import { useState, useEffect, useCallback } from 'react';
import {
  LAYOUT_SETTINGS,
  PROFILE,
  ABOUT_DATA,
  SKILL_GROUPS,
  INITIAL_PROJECTS,
  EXPERIENCE_LIST,
  EDUCATION_LIST,
  INITIAL_CERTIFICATIONS,
} from '../data/portfolioData';

const PORTFOLIO_STORAGE_KEY = 'kunika_portfolio_state_v2';

export const DEFAULT_PORTFOLIO_DATA = {
  layout: LAYOUT_SETTINGS,
  profile: PROFILE,
  about: ABOUT_DATA,
  skills: SKILL_GROUPS,
  projects: INITIAL_PROJECTS,
  experience: EXPERIENCE_LIST,
  education: EDUCATION_LIST,
  certifications: INITIAL_CERTIFICATIONS,
};

/**
 * Centralized dynamic state for every portfolio section, persisted in localStorage
 * for the owner while keeping the public view strictly read-only.
 */
export function usePortfolioData() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          const mergedExperience = Array.isArray(parsed.experience)
            ? parsed.experience.map((exp) => {
                if (exp.image !== undefined) return exp;
                const fallback = EXPERIENCE_LIST.find((d) => d.id === exp.id);
                return fallback?.image ? { ...exp, image: fallback.image } : exp;
              })
            : EXPERIENCE_LIST;

          const mergedProfile = {
            ...PROFILE,
            ...(parsed.profile || {}),
            floatingSkills: Array.isArray(parsed.profile?.floatingSkills)
              ? parsed.profile.floatingSkills
              : PROFILE.floatingSkills,
          };

          const existingCerts = Array.isArray(parsed.certifications)
            ? parsed.certifications.map((cert) => {
                if (cert.image) return cert;
                const def = INITIAL_CERTIFICATIONS.find((d) => d.id === cert.id);
                return def ? { ...cert, ...def } : cert;
              })
            : INITIAL_CERTIFICATIONS;

          const existingCertIds = new Set(existingCerts.map((c) => c.id));
          const mergedCertifications = [
            ...existingCerts,
            ...INITIAL_CERTIFICATIONS.filter((c) => !existingCertIds.has(c.id)),
          ];

          const existingProjects = Array.isArray(parsed.projects)
            ? parsed.projects.map((proj) => {
                if (proj.id === 'bank-management-system' && proj.githubUrl === 'https://github.com/KUNIKAGIRI') {
                  return {
                    ...proj,
                    githubUrl: 'https://github.com/KUNIKAGIRI/bank-management-system',
                  };
                }
                return proj;
              })
            : INITIAL_PROJECTS;

          const existingProjIds = new Set(existingProjects.map((p) => p.id));
          const mergedProjects = [
            ...existingProjects,
            ...INITIAL_PROJECTS.filter((p) => !existingProjIds.has(p.id)),
          ];

          return {
            layout: { ...LAYOUT_SETTINGS, ...(parsed.layout || {}) },
            profile: mergedProfile,
            about: { ...ABOUT_DATA, ...(parsed.about || {}) },
            skills: Array.isArray(parsed.skills) ? parsed.skills : SKILL_GROUPS,
            projects: mergedProjects,
            experience: mergedExperience,
            education: Array.isArray(parsed.education) ? parsed.education : EDUCATION_LIST,
            certifications: mergedCertifications,
          };
        }
      }
    } catch {
      // Fallback to source defaults
    }
    return DEFAULT_PORTFOLIO_DATA;
  });

  useEffect(() => {
    try {
      localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const updateSection = useCallback((sectionKey, valueOrUpdater) => {
    setData((prev) => ({
      ...prev,
      [sectionKey]:
        typeof valueOrUpdater === 'function'
          ? valueOrUpdater(prev[sectionKey])
          : valueOrUpdater,
    }));
  }, []);

  const replaceAllData = useCallback((nextData) => {
    setData({
      layout: { ...LAYOUT_SETTINGS, ...(nextData.layout || {}) },
      profile: { ...PROFILE, ...(nextData.profile || {}) },
      about: { ...ABOUT_DATA, ...(nextData.about || {}) },
      skills: Array.isArray(nextData.skills) ? nextData.skills : SKILL_GROUPS,
      projects: Array.isArray(nextData.projects) ? nextData.projects : INITIAL_PROJECTS,
      experience: Array.isArray(nextData.experience) ? nextData.experience : EXPERIENCE_LIST,
      education: Array.isArray(nextData.education) ? nextData.education : EDUCATION_LIST,
      certifications: Array.isArray(nextData.certifications)
        ? nextData.certifications
        : INITIAL_CERTIFICATIONS,
    });
  }, []);

  const resetAllData = useCallback(() => {
    setData(DEFAULT_PORTFOLIO_DATA);
    try {
      localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    data,
    updateSection,
    replaceAllData,
    resetAllData,
  };
}
