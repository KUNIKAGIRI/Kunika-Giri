import { useState, useEffect, useCallback, useRef } from 'react';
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
import { getOwnerSessionPasscode } from '../utils/ownerAuth';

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

function normalizePortfolioPayload(rawParsed) {
  let parsed = rawParsed;
  for (let i = 0; i < 3 && typeof parsed === 'string'; i += 1) {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      return DEFAULT_PORTFOLIO_DATA;
    }
  }
  if (!parsed || typeof parsed !== 'object') return DEFAULT_PORTFOLIO_DATA;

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
        if (
          proj.id === 'bank-management-system' &&
          proj.githubUrl === 'https://github.com/KUNIKAGIRI'
        ) {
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

/**
 * Centralized dynamic state for every portfolio section:
 * - Loads live cloud data from /api/portfolio on mount (for all visitors)
 * - Persists locally in localStorage + automatically syncs edits to /api/portfolio in Owner Mode
 */
export function usePortfolioData({ isOwner = false, onNotify } = {}) {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
      if (saved) {
        return normalizePortfolioPayload(JSON.parse(saved));
      }
    } catch {
      // Fallback to source defaults
    }
    return DEFAULT_PORTFOLIO_DATA;
  });

  const [syncStatus, setSyncStatus] = useState('checking'); // checking | synced | saving | local-only | error
  const [cloudConfigured, setCloudConfigured] = useState(false);
  const skipNextRemoteSaveRef = useRef(true);

  // Load shared live portfolio state from /api/portfolio (Vercel KV or local server)
  useEffect(() => {
    let cancelled = false;
    async function loadRemote() {
      try {
        const res = await fetch('/api/portfolio', { cache: 'no-store' });
        if (!res.ok) {
          if (!cancelled) {
            setCloudConfigured(false);
            setSyncStatus('local-only');
          }
          return;
        }
        const json = await res.json().catch(() => null);
        if (cancelled || !json) return;

        setCloudConfigured(Boolean(json.cloudConfigured));
        if (json.cloudConfigured && json.data) {
          skipNextRemoteSaveRef.current = true;
          const normalized = normalizePortfolioPayload(json.data);
          setData(normalized);
          try {
            localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(normalized));
          } catch {
            // Ignore local quota error when remote already has it
          }
          setSyncStatus('synced');
        } else {
          setSyncStatus(json.cloudConfigured ? 'synced' : 'local-only');
        }
      } catch {
        if (!cancelled) {
          setCloudConfigured(false);
          setSyncStatus('local-only');
        }
      }
    }

    loadRemote();
    return () => {
      cancelled = true;
    };
  }, []);

  const persistRemote = useCallback(
    async (nextData) => {
      try {
        setSyncStatus('saving');
        const res = await fetch('/api/portfolio', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-owner-passcode': getOwnerSessionPasscode(),
          },
          body: JSON.stringify(nextData),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) {
          setSyncStatus('error');
          if (onNotify) onNotify(json.message || 'Cloud save failed.');
          return;
        }
        if (json.savedRemotely) {
          setCloudConfigured(true);
          setSyncStatus('synced');
        } else {
          setCloudConfigured(false);
          setSyncStatus('local-only');
        }
      } catch {
        setSyncStatus('local-only');
      }
    },
    [onNotify]
  );

  // Save locally whenever data changes, and push to /api/portfolio when Owner edits
  useEffect(() => {
    try {
      localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(data));
    } catch {
      if (isOwner && onNotify) {
        onNotify(
          'Browser storage limit reached (large image/video). Use image/video URLs or smaller files.'
        );
      }
    }

    if (skipNextRemoteSaveRef.current) {
      skipNextRemoteSaveRef.current = false;
      return;
    }

    if (isOwner) {
      persistRemote(data);
    }
  }, [data, isOwner, onNotify, persistRemote]);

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
    setData(normalizePortfolioPayload(nextData));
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
    syncStatus,
    cloudConfigured,
    updateSection,
    replaceAllData,
    resetAllData,
    saveNowToCloud: () => persistRemote(data),
  };
}
