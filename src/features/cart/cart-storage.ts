import { cartSlice, type CartState } from './cart-slice';
import { hasCartItems } from './cart-validation';

export const STORAGE_CART_KEY = 'minishop:cart';

export function loadCart(): CartState {
  const fallback = cartSlice.getInitialState();

  try {
    const stored = localStorage.getItem(STORAGE_CART_KEY);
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
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
  } catch {
    // Keep the app usable if storage is unavailable.
  }
}
