import type { Product } from '@/types/product';

import { fetchJson } from './api-client';

const API_URL = 'https://fakestoreapi.com';

export function fetchAllProducts() {
  return fetchJson<Product[]>(API_URL + '/products');
}
