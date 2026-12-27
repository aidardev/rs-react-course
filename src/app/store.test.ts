import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { addItem, removeItem } from '@/features/cart/cart-slice';
import { fetchProducts } from '@/features/products/products-slice';
import { createProduct } from '@/test/create-product';

const key = 'minishop:cart';
const cart = { items: [{ productId: 1, quantity: 2 }] };

beforeEach(() => {
  vi.resetModules();
  localStorage.removeItem(key);
});

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.removeItem(key);
});

describe('store persistence', () => {
  it('restores the cart at startup and persists subsequent changes', async () => {
    localStorage.setItem(key, JSON.stringify(cart));
    const { store } = await import('./store');
    expect(store.getState().cart).toEqual(cart);

    store.dispatch(addItem(1));
    expect(localStorage.getItem(key)).toBe(
      JSON.stringify({ items: [{ productId: 1, quantity: 3 }] }),
    );

    store.dispatch(removeItem(1));
    expect(localStorage.getItem(key)).toBe(JSON.stringify({ items: [] }));
  });

  it('only writes when a catalog update changes the cart', async () => {
    localStorage.setItem(key, JSON.stringify(cart));
    const { store } = await import('./store');
    const write = vi.spyOn(Storage.prototype, 'setItem');

    store.dispatch(fetchProducts.pending('first'));
    store.dispatch(fetchProducts.fulfilled([createProduct({ id: 1 })], 'first'));
    expect(write).not.toHaveBeenCalled();

    store.dispatch(fetchProducts.fulfilled([], 'refresh'));
    expect(write).toHaveBeenCalledTimes(1);
    expect(write).toHaveBeenCalledWith(key, JSON.stringify({ items: [] }));
  });
});
