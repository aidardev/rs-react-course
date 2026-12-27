import type { Product } from '@/types/product';

export function createProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 1,
    title: 'Test product',
    price: 10,
    description: 'Test description',
    category: 'test',
    image: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==',
    rating: { rate: 4.5, count: 10 },
    ...overrides,
  };
}
