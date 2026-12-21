import { describe, expect, it } from 'vitest';
import { getPaginationItems } from './get-pagination-items';

describe('getPaginationItems', () => {
  it('returns all pages when total pages is seven or less', () => {
    const result = getPaginationItems(2, 5);

    expect(result).toEqual([1, 2, 3, 4, 5]);
  });

  it('returns the initial page range', () => {
    const result = getPaginationItems(1, 42);

    expect(result).toEqual([1, 2, 3, 4, '…', 42]);
  });

  it('returns the end page range', () => {
    const result = getPaginationItems(40, 42);

    expect(result).toEqual([1, '…', 39, 40, 41, 42]);
  });

  it('returns the middle page range', () => {
    const result = getPaginationItems(39, 42);

    expect(result).toEqual([1, '…', 38, 39, 40, '…', 42]);
  });
});
