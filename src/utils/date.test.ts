import { describe, expect, it } from 'vitest';

import { formatTime } from './date';

describe('formatTime', () => {
  it('formats time in 24-hour format', () => {
    const timestamp = new Date(2026, 0, 15, 14, 30).getTime();

    expect(formatTime(timestamp)).toBe('14:30');
  });

  it('pads single-digit hours and minutes with zeros', () => {
    const timestamp = new Date(2026, 0, 15, 9, 5).getTime();

    expect(formatTime(timestamp)).toBe('09:05');
  });

  it('formats midnight correctly', () => {
    const timestamp = new Date(2026, 0, 15, 0, 0).getTime();

    expect(formatTime(timestamp)).toBe('00:00');
  });
});
