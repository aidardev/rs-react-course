import { describe, expect, it } from 'vitest';

import { formatPrice } from './format-price';

describe('formatPrice', () => {
  it.each([
    [0, '$0.00'],
    [5, '$5.00'],
    [127.92, '$127.92'],
    [22.3, '$22.30'],
  ])('formats %d as %s', (input, expected) => {
    expect(formatPrice(input)).toBe(expected);
  });
});
