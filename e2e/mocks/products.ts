import type { Page } from '@playwright/test';

import { createProduct } from '../../src/test/create-product';

const products = [
  createProduct({ id: 7, title: 'Plate', price: 5 }),
  createProduct({ id: 42, title: 'Mug', price: 12.5 }),
];

export async function mockProductsApi(page: Page) {
  await page.route('https://fakestoreapi.com/products', async (route) => {
    await route.fulfill({ json: products });
  });
}
