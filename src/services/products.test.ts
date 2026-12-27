import { expect, it, vi } from 'vitest';

import { createProduct } from '@/test/create-product';

import { fetchJson } from './api-client';
import { fetchAllProducts } from './products';

vi.mock('./api-client');

it('requests the full product catalog and returns the response', async () => {
  const products = [createProduct()];
  vi.mocked(fetchJson).mockResolvedValueOnce(products);

  await expect(fetchAllProducts()).resolves.toEqual(products);
  expect(fetchJson).toHaveBeenCalledWith('https://fakestoreapi.com/products');
});
