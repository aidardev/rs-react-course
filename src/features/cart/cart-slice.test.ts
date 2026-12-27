import { describe, expect, it } from 'vitest';

import { createProduct } from '@/test/create-product';
import type { Product } from '@/types/product';

import { fetchProducts } from '../products/products-slice';
import cartReducer, { addItem, cartSlice, removeItem, setQuantity } from './cart-slice';

const { getInitialState } = cartSlice;

const fulfilled = (products: Product[]) => fetchProducts.fulfilled(products, 'request-id');

describe('cartSlice', () => {
  describe('addItem', () => {
    it('adds new item to the cart', () => {
      const state = cartReducer(getInitialState(), addItem(1));

      expect(state.items).toEqual([{ productId: 1, quantity: 1 }]);
    });

    it('increases quantity when the item is already in the cart', () => {
      const start = { items: [{ productId: 1, quantity: 1 }] };

      const state = cartReducer(start, addItem(1));

      expect(state.items).toEqual([{ productId: 1, quantity: 2 }]);
    });

    it('adds a different item without changing existing ones', () => {
      const firstItem = { productId: 1, quantity: 3 };
      const start = { items: [firstItem] };

      const state = cartReducer(start, addItem(2));

      expect(state.items).toEqual([firstItem, { productId: 2, quantity: 1 }]);
    });
  });

  describe('removeItem', () => {
    const start = {
      items: [
        { productId: 1, quantity: 3 },
        { productId: 2, quantity: 1 },
      ],
    };

    it('removes only the selected item', () => {
      const state = cartReducer(start, removeItem(1));

      expect(state.items).toEqual([{ productId: 2, quantity: 1 }]);
    });

    it('keeps all items when the id is not in the cart', () => {
      const state = cartReducer(start, removeItem(99));

      expect(state.items).toEqual(start.items);
    });
  });

  describe('setQuantity', () => {
    const start = {
      items: [
        { productId: 1, quantity: 3 },
        { productId: 2, quantity: 1 },
      ],
    };

    it('changes quantity of the selected item only', () => {
      const state = cartReducer(start, setQuantity({ productId: 2, quantity: 5 }));

      expect(state.items).toEqual([
        { productId: 1, quantity: 3 },
        { productId: 2, quantity: 5 },
      ]);
    });

    it('ignores invalid quantity', () => {
      const state = cartReducer(start, setQuantity({ productId: 1, quantity: 0 }));

      expect(state).toBe(start);
    });

    it('does not add an item that is not in the cart', () => {
      const state = cartReducer(start, setQuantity({ productId: 99, quantity: 5 }));

      expect(state).toBe(start);
    });
  });

  describe('fetchProducts.fulfilled', () => {
    const start = {
      items: [
        { productId: 1, quantity: 3 },
        { productId: 2, quantity: 1 },
      ],
    };

    it('removes items that are no longer in the catalog', () => {
      const state = cartReducer(start, fulfilled([createProduct({ id: 2 })]));

      expect(state.items).toEqual([{ productId: 2, quantity: 1 }]);
    });

    it('keeps the same state when all items are available', () => {
      const state = cartReducer(
        start,
        fulfilled([createProduct({ id: 1 }), createProduct({ id: 2 })]),
      );

      expect(state).toBe(start);
    });

    it('keeps an empty cart empty', () => {
      const emptyCart = getInitialState();

      const state = cartReducer(emptyCart, fulfilled([createProduct({ id: 1 })]));

      expect(state).toBe(emptyCart);
    });
  });
});
