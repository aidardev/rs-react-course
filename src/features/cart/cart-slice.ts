import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { CartItem } from '@/types/cart';
import type { ProductId } from '@/types/product';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<ProductId>) => {
      const existingItem = state.items.find((item) => item.productId === action.payload);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.items.push({
          productId: action.payload,
          quantity: 1,
        });
      }
    },
    removeItem: (state, action: PayloadAction<ProductId>) => {
      state.items = state.items.filter((item) => item.productId !== action.payload);
    },
    setQuantity: (state, action: PayloadAction<CartItem>) => {
      const { productId, quantity } = action.payload;

      if (!Number.isSafeInteger(quantity) || quantity < 1) return;

      const existingItem = state.items.find((item) => item.productId === productId);
      if (!existingItem) return;

      existingItem.quantity = quantity;
    },
  },
});

export const { addItem, removeItem, setQuantity } = cartSlice.actions;

export default cartSlice.reducer;
