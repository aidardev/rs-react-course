import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { ThemeProvider } from './theme-provider';
import { STORAGE_THEME_KEY } from './theme-storage';
import { useTheme } from './use-theme';

afterEach(() => {
  cleanup();
  localStorage.removeItem(STORAGE_THEME_KEY);
  delete document.documentElement.dataset.theme;
});

describe('ThemeProvider and useTheme', () => {
  it('requires a provider', () => {
    expect(() => renderHook(() => useTheme())).toThrow(
      'useTheme must be used within ThemeProvider',
    );
  });

  it('applies the saved theme on mount', () => {
    localStorage.setItem(STORAGE_THEME_KEY, 'dark');
    const { result } = renderHook(() => useTheme(), { wrapper: ThemeProvider });

    expect(result.current.theme).toBe('dark');
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });

  it('keeps context, document and storage in sync after each toggle', () => {
    localStorage.removeItem(STORAGE_THEME_KEY);
    const { result } = renderHook(() => useTheme(), { wrapper: ThemeProvider });
    expect(result.current.theme).toBe('light');

    for (const theme of ['dark', 'light']) {
      act(() => result.current.toggleTheme());
      expect(result.current.theme).toBe(theme);
      expect(document.documentElement).toHaveAttribute('data-theme', theme);
      expect(localStorage.getItem(STORAGE_THEME_KEY)).toBe(theme);
    }
  });
});
