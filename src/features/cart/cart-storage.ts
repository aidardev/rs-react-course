import type { CartItem } from '@/types/cart';

import { cartSlice, type CartState } from './cart-slice';
import { isValidQuantity } from './cart-validation';

const STORAGE_KEY = 'minishop:cart';

function isCartItem(item: unknown): item is CartItem {
  return (
    typeof item === 'object' &&
    item !== null &&
    'productId' in item &&
    typeof item.productId === 'number' &&
    'quantity' in item &&
    isValidQuantity(item.quantity)
  );
}

function hasCartItems(data: unknown): data is CartState {
  return (
    typeof data === 'object' &&
    data !== null &&
    'items' in data &&
    Array.isArray(data.items) &&
    data.items.every(isCartItem)
  );
}

export function loadCart(): CartState {
  const fallback = cartSlice.getInitialState();

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return fallback;

    const parsed: unknown = JSON.parse(stored);
    if (hasCartItems(parsed)) {
      return { items: parsed.items };
    }
  } catch {
    // Keep the app usable if storage is unavailable.
  }

  return fallback;
}

export function saveCart(cart: CartState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Keep the app usable if storage is unavailable.
  }
}
