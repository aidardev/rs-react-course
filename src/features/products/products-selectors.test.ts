import { describe, expect, it } from 'vitest';

import { createProduct } from '@/test/create-product';
import { createState } from '@/test/create-state';

import { selectProducts, selectProductsRequest } from './products-selectors';

describe('product selectors', () => {
  it('returns the original products array', () => {
    const state = createState([], [createProduct({ id: 1 })]);
    expect(selectProducts(state)).toBe(state.products.items);
  });

  it('returns the current request including the error message', () => {
    const state = createState();
    const request = { status: 'error', error: 'Offline' } as const;

    expect(selectProductsRequest({ ...state, products: { ...state.products, request } })).toBe(
      request,
    );
  });
});
