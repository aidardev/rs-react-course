import { configureStore } from '@reduxjs/toolkit';

import cartReducer from '@/features/cart/cart-slice';
import productsReducer from '@/features/products/products-slice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
