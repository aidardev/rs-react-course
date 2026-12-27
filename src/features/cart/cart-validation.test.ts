import { describe, expect, it } from 'vitest';

import { hasCartItems, isCartItem, isValidQuantity } from './cart-validation';

const item = { productId: 1, quantity: 2 };

describe('isValidQuantity', () => {
  it.each([1, 3, Number.MAX_SAFE_INTEGER])('accepts %s', (value) => {
    expect(isValidQuantity(value)).toBe(true);
  });

  it.each([0, -1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1, '2', null, undefined])(
    'rejects %s',
    (value) => {
      expect(isValidQuantity(value)).toBe(false);
    },
  );
});

describe('isCartItem', () => {
  it('accepts a numeric product id and positive integer quantity', () => {
    expect(isCartItem(item)).toBe(true);
  });

  it.each([
    null,
    'item',
    { quantity: 2 },
    { productId: '1', quantity: 2 },
    { productId: 1 },
    { productId: 1, quantity: 0 },
  ])('rejects malformed item %j', (value) => {
    expect(isCartItem(value)).toBe(false);
  });
});

describe('hasCartItems', () => {
  it('accepts both empty and populated carts', () => {
    expect(hasCartItems({ items: [] })).toBe(true);
    expect(hasCartItems({ items: [item] })).toBe(true);
  });

  it.each([null, 1, {}, { items: item }, { items: [item, null] }])(
    'rejects malformed cart %j',
    (value) => {
      expect(hasCartItems(value)).toBe(false);
    },
  );
});
