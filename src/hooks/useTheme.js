import { useState, useEffect, useCallback } from 'react';

const THEME_KEY = 'kunika_portfolio_theme_v2';

export const PORTFOLIO_THEMES = [
  {
    id: 'midnight',
    name: 'Midnight Cobalt',
    mode: 'dark',
    preview: ['#080d18', '#38bdf8', '#818cf8'],
  },
  {
    id: 'emerald',
    name: 'Emerald Matrix',
    mode: 'dark',
    preview: ['#061311', '#10b981', '#2dd4bf'],
  },
  {
    id: 'sunset',
    name: 'Amber Charcoal',
    mode: 'dark',
    preview: ['#120e0b', '#f59e0b', '#fb7185'],
  },
  {
    id: 'daylight',
    name: 'Daylight Crisp',
    mode: 'light',
    preview: ['#f8fafc', '#0284c7', '#4f46e5'],
  },
  {
    id: 'amethyst',
    name: 'Odoo Amethyst',
    mode: 'light',
    preview: ['#faf8ff', '#714b67', '#7c3aed'],
  },
  {
    id: 'rose',
    name: 'Blossom Ivory',
    mode: 'light',
    preview: ['#fffaf9', '#e11d48', '#9333ea'],
  },
];

const VALID_THEME_IDS = new Set(PORTFOLIO_THEMES.map((t) => t.id));

export function useTheme() {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved && VALID_THEME_IDS.has(saved)) {
        return saved;
      }
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'daylight';
      }
    } catch {
      // Ignore storage errors
    }
    return 'midnight';
  });

  useEffect(() => {
    const active = PORTFOLIO_THEMES.find((t) => t.id === theme) || PORTFOLIO_THEMES[0];
    document.documentElement.setAttribute('data-theme', active.id);
    document.documentElement.setAttribute('data-theme-mode', active.mode);
    try {
      localStorage.setItem(THEME_KEY, active.id);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const setTheme = useCallback((nextId) => {
    if (VALID_THEME_IDS.has(nextId)) {
      setThemeState(nextId);
    }
  }, []);

  const cycleTheme = useCallback(() => {
    setThemeState((prev) => {
      const idx = PORTFOLIO_THEMES.findIndex((t) => t.id === prev);
      return PORTFOLIO_THEMES[(idx + 1) % PORTFOLIO_THEMES.length].id;
    });
  }, []);

  return {
    theme,
    setTheme,
    cycleTheme,
    themes: PORTFOLIO_THEMES,
  };
}
