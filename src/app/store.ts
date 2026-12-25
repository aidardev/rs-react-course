import { configureStore } from '@reduxjs/toolkit';

import cartReducer from '@/features/cart/cart-slice';
import { loadCart, saveCart } from '@/features/cart/cart-storage';
import productsReducer from '@/features/products/products-slice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
  preloadedState: {
    cart: loadCart(),
  },
});

let previousCart = store.getState().cart;

store.subscribe(() => {
  const state = store.getState();
  const currentCart = state.cart;

  if (previousCart !== currentCart) {
    saveCart(currentCart);
    previousCart = currentCart;
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
