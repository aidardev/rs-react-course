import { useEffect, useState, type ReactNode } from 'react';

import type { Theme } from '@/types/theme';

import { ThemeContext } from './theme-context';
import { loadTheme, saveTheme } from './theme-storage';

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(loadTheme);

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    saveTheme(theme);
  }, [theme]);

  return (
    <ThemeContext
      value={{
        theme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext>
  );
}
