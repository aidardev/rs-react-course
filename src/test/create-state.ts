import type { RootState } from '@/app/store';
import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

export function createState(items: CartItem[] = [], products: Product[] = []): RootState {
  return {
    cart: { items },
    products: { items: products, request: { status: 'success' } },
  };
}
