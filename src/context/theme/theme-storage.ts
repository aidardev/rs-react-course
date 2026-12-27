import type { Theme } from '@/types/theme';

export const STORAGE_THEME_KEY = 'minishop:theme';

export function loadTheme(): Theme {
  try {
    const theme = localStorage.getItem(STORAGE_THEME_KEY);

    if (theme === 'light' || theme === 'dark') return theme;
  } catch {
    // Keep the app usable if storage is unavailable.
  }

  return 'light';
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_THEME_KEY, theme);
  } catch {
    // Keep the app usable if storage is unavailable.
  }
}
