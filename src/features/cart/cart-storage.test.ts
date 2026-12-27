import { afterEach, describe, expect, it, vi } from 'vitest';

import { loadCart, saveCart, STORAGE_CART_KEY } from './cart-storage';

const cart = { items: [{ productId: 1, quantity: 3 }] };

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.removeItem(STORAGE_CART_KEY);
});

describe('loadCart', () => {
  it('returns an empty cart when nothing is stored', () => {
    expect(loadCart()).toEqual({ items: [] });
  });

  it.each(['{', 'null', '{}', '{"items":[{"productId":1,"quantity":0}]}'])(
    'falls back to an empty cart for %s',
    (stored) => {
      localStorage.setItem(STORAGE_CART_KEY, stored);
      expect(loadCart()).toEqual({ items: [] });
    },
  );

  it('restores only the items field', () => {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify({ ...cart, extra: true }));
    expect(loadCart()).toEqual(cart);
  });

  it('returns an empty cart when reading fails', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Access denied');
    });
    expect(loadCart()).toEqual({ items: [] });
  });
});

describe('saveCart', () => {
  it('writes JSON and replaces the previous cart when emptied', () => {
    saveCart(cart);
    expect(localStorage.getItem(STORAGE_CART_KEY)).toBe(JSON.stringify(cart));
    saveCart({ items: [] });
    expect(loadCart()).toEqual({ items: [] });
    expect(localStorage.getItem(STORAGE_CART_KEY)).toBe(JSON.stringify({ items: [] }));
  });

  it('does not throw when writing fails', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Quota exceeded');
    });
    expect(() => saveCart(cart)).not.toThrow();
  });
});
