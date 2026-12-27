import { configureStore } from '@reduxjs/toolkit';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import cartReducer from '@/features/cart/cart-slice';
import { fetchAllProducts } from '@/services/products';
import { createProduct } from '@/test/create-product';

import productsReducer, { fetchProducts } from './products-slice';

vi.mock('@/services/products');

function createStore() {
  return configureStore({ reducer: { products: productsReducer, cart: cartReducer } });
}

const products = [createProduct({ id: 1 })];
const fetchMock = vi.mocked(fetchAllProducts);

beforeEach(() => {
  fetchMock.mockReset();
});

describe('productsSlice', () => {
  it('starts with an empty idle catalog', () => {
    expect(productsReducer(undefined, { type: 'init' })).toEqual({
      items: [],
      request: { status: 'idle' },
    });
  });

  it('keeps previous items and clears the error on retry', () => {
    const state = productsReducer(
      { items: products, request: { status: 'error', error: 'Offline' } },
      fetchProducts.pending('retry'),
    );
    expect(state).toEqual({ items: products, request: { status: 'loading' } });
  });

  it('replaces previous results even when the new catalog is empty', () => {
    const state = productsReducer(
      { items: products, request: { status: 'loading' } },
      fetchProducts.fulfilled([], 'refresh'),
    );
    expect(state).toEqual({ items: [], request: { status: 'success' } });
  });

  it('uses the fallback message when the error has no message', () => {
    const action = { type: fetchProducts.rejected.type, error: {} };
    expect(productsReducer(undefined, action).request).toEqual({
      status: 'error',
      error: 'Failed to load products',
    });
  });
});

describe('fetchProducts', () => {
  it('skips concurrent requests and stores the first result', async () => {
    const store = createStore();
    fetchMock.mockResolvedValue(products);

    const first = store.dispatch(fetchProducts());
    expect(store.getState().products.request.status).toBe('loading');
    const second = store.dispatch(fetchProducts());
    await Promise.all([first, second]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(store.getState().products).toEqual({ items: products, request: { status: 'success' } });
  });

  it('keeps the catalog after a failed refresh and allows retrying', async () => {
    const store = createStore();
    fetchMock.mockResolvedValueOnce(products).mockRejectedValueOnce(new Error('Offline'));
    await store.dispatch(fetchProducts());
    await store.dispatch(fetchProducts());

    expect(store.getState().products).toEqual({
      items: products,
      request: { status: 'error', error: 'Offline' },
    });

    fetchMock.mockResolvedValueOnce([]);
    await store.dispatch(fetchProducts());
    expect(store.getState().products).toEqual({ items: [], request: { status: 'success' } });
  });
});
