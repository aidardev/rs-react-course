import type { CartItem } from '@/types/cart';

import type { CartState } from './cart-slice';

export function isValidQuantity(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
}

export function isCartItem(item: unknown): item is CartItem {
  return (
    typeof item === 'object' &&
    item !== null &&
    'productId' in item &&
    typeof item.productId === 'number' &&
    'quantity' in item &&
    isValidQuantity(item.quantity)
  );
}

export function hasCartItems(data: unknown): data is CartState {
  return (
    typeof data === 'object' &&
    data !== null &&
    'items' in data &&
    Array.isArray(data.items) &&
    data.items.every(isCartItem)
  );
}
