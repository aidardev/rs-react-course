import { afterEach, describe, expect, it, vi } from 'vitest';

import { loadTheme, saveTheme, STORAGE_THEME_KEY } from './theme-storage';

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.removeItem(STORAGE_THEME_KEY);
});

describe('loadTheme', () => {
  it.each(['light', 'dark'])('restores %s', (theme) => {
    localStorage.setItem(STORAGE_THEME_KEY, theme);
    expect(loadTheme()).toBe(theme);
  });

  it('defaults to light for a missing or unknown theme', () => {
    localStorage.removeItem(STORAGE_THEME_KEY);
    expect(loadTheme()).toBe('light');
    localStorage.setItem(STORAGE_THEME_KEY, 'blue');
    expect(loadTheme()).toBe('light');
  });

  it('defaults to light when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementationOnce(() => {
      throw new Error('Access denied');
    });
    expect(loadTheme()).toBe('light');
  });
});

describe('saveTheme', () => {
  it('overwrites the previous theme', () => {
    localStorage.setItem(STORAGE_THEME_KEY, 'light');
    saveTheme('dark');
    expect(localStorage.getItem(STORAGE_THEME_KEY)).toBe('dark');
  });

  it('handles write failures', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => {
      throw new Error('Storage full');
    });
    expect(() => saveTheme('dark')).not.toThrow();
  });
});
