import { useEffect } from 'react';

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);

    return stored === null ? fallback : JSON.parse(stored);
  } catch {
    return fallback;
  }
}

export function useLocalStorage<T>(key: string, value: T): void {
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Keep the app usable if storage is unavailable.
    }
  }, [key, value]);
}
