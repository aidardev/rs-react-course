import { describe, expect, it } from 'vitest';

import { createProduct } from '@/test/create-product';
import { createState } from '@/test/create-state';

import {
  selectCartItems,
  selectCartItemsWithProducts,
  selectCartTotalPrice,
  selectCartTotalQuantity,
} from './cart-selectors';

describe('cart selectors', () => {
  describe('selectCartItems', () => {
    it('returns items from the cart', () => {
      const item = { productId: 1, quantity: 3 };

      const state = createState([item]);

      const result = selectCartItems(state);

      expect(result).toEqual([item]);
    });
  });

  describe('selectCartTotalQuantity', () => {
    it('returns 0 when cart is empty', () => {
      const total = selectCartTotalQuantity(createState());

      expect(total).toBe(0);
    });

    it('sums quantities of all items', () => {
      const total = selectCartTotalQuantity(
        createState([
          {
            productId: 1,
            quantity: 3,
          },
          {
            productId: 2,
            quantity: 1,
          },
        ]),
      );

      expect(total).toBe(4);
    });
  });

  describe('selectCartItemsWithProducts', () => {
    it('joins cart items with products by id in cart order', () => {
      const first = createProduct({ id: 1 });
      const second = createProduct({ id: 2 });
      const state = createState(
        [
          { productId: 2, quantity: 1 },
          { productId: 1, quantity: 3 },
        ],
        [first, second],
      );

      const result = selectCartItemsWithProducts(state);

      expect(result).toEqual([
        { product: second, quantity: 1 },
        { product: first, quantity: 3 },
      ]);
    });

    it('skips items that are missing from the catalog', () => {
      const product = createProduct({ id: 1 });
      const state = createState(
        [
          { productId: 1, quantity: 3 },
          { productId: 99, quantity: 1 },
        ],
        [product],
      );

      const result = selectCartItemsWithProducts(state);

      expect(result).toEqual([{ product, quantity: 3 }]);
    });

    it('returns the same result when items and products do not change', () => {
      const items = [{ productId: 1, quantity: 3 }];
      const products = [createProduct({ id: 1 })];

      const first = selectCartItemsWithProducts(createState(items, products));
      const second = selectCartItemsWithProducts(createState(items, products));

      expect(second).toBe(first);
    });
  });

  describe('selectCartTotalPrice', () => {
    it('returns 0 when cart is empty', () => {
      const total = selectCartTotalPrice(createState());

      expect(total).toBe(0);
    });

    it('sums price multiplied by quantity', () => {
      const state = createState(
        [
          { productId: 1, quantity: 3 },
          { productId: 2, quantity: 2 },
        ],
        [createProduct({ id: 1, price: 10 }), createProduct({ id: 2, price: 5 })],
      );

      const total = selectCartTotalPrice(state);

      expect(total).toBe(40);
    });

    it('avoids floating point errors', () => {
      const state = createState(
        [{ productId: 1, quantity: 3 }],
        [createProduct({ id: 1, price: 0.1 })],
      );

      const total = selectCartTotalPrice(state);

      expect(total).toBe(0.3);
    });

    it('returns null when a product is missing from the catalog', () => {
      const state = createState(
        [
          { productId: 1, quantity: 3 },
          { productId: 99, quantity: 1 },
        ],
        [createProduct({ id: 1 })],
      );

      const total = selectCartTotalPrice(state);

      expect(total).toBeNull();
    });
  });
});
