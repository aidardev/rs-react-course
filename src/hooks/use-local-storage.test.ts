import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { readStorage, useLocalStorage } from './use-local-storage';

const KEY = 'test-storage';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('readStorage', () => {
  it('returns fallback when the key does not exist', () => {
    expect(readStorage(KEY, [])).toEqual([]);
  });

  it('returns parsed data from localStorage', () => {
    const data = ['Tokyo', 'Almaty'];

    localStorage.setItem(KEY, JSON.stringify(data));

    expect(readStorage(KEY, [])).toEqual(data);
  });

  it('returns fallback when stored JSON is invalid', () => {
    localStorage.setItem(KEY, 'invalid json');

    expect(readStorage(KEY, [])).toEqual([]);
  });

  it('returns fallback when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    expect(readStorage(KEY, [])).toEqual([]);
  });
});

describe('useLocalStorage', () => {
  it('saves the initial value to localStorage', () => {
    const value = ['Tokyo'];

    renderHook(() => useLocalStorage(KEY, value));

    expect(localStorage.getItem(KEY)).toBe(JSON.stringify(value));
  });

  it('updates localStorage when the value changes', () => {
    const { rerender } = renderHook(({ value }) => useLocalStorage(KEY, value), {
      initialProps: { value: ['Tokyo'] },
    });

    rerender({ value: ['Tokyo', 'Almaty'] });

    expect(localStorage.getItem(KEY)).toBe(JSON.stringify(['Tokyo', 'Almaty']));
  });

  it('saves the value under a new key when the key changes', () => {
    const { rerender } = renderHook(({ key }) => useLocalStorage(key, 'Tokyo'), {
      initialProps: { key: KEY },
    });

    rerender({ key: 'another-key' });

    expect(localStorage.getItem('another-key')).toBe('"Tokyo"');
  });

  it('does not throw when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    expect(() => {
      renderHook(() => useLocalStorage(KEY, ['Tokyo']));
    }).not.toThrow();
  });
});
