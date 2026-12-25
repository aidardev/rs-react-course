import { createContext } from 'react';

import type { Theme } from '@/types/theme';

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeState | null>(null);
