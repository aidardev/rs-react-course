import { createSelector } from '@reduxjs/toolkit';

import type { RootState } from '@/app/store';

import { selectProducts } from '../products/products-selectors';

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartTotalQuantity = (state: RootState) => {
  return state.cart.items.reduce((acc, item) => {
    return item.quantity + acc;
  }, 0);
};

export const selectCartTotalPrice = (state: RootState): number | null => {
  const items = selectCartItemsWithProducts(state);

  if (items.length !== selectCartItems(state).length) {
    return null;
  }

  const totalCents = items.reduce(
    (acc, item) => acc + Math.round(item.product.price * 100) * item.quantity,
    0,
  );

  return totalCents / 100;
};

export const selectCartItemsWithProducts = createSelector(
  [selectCartItems, selectProducts],
  (cartItems, products) => {
    return cartItems.flatMap((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return [];

      return {
        product,
        quantity: item.quantity,
      };
    });
  },
);
