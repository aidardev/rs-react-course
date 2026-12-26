import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { CartItem } from '@/types/cart';
import type { ProductId } from '@/types/product';

import { fetchProducts } from '../products/products-slice';
import { isValidQuantity } from './cart-validation';

export interface CartState {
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

      if (!isValidQuantity(quantity)) return;

      const existingItem = state.items.find((item) => item.productId === productId);
      if (!existingItem) return;

      existingItem.quantity = quantity;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      if (state.items.length === 0) return;

      const productIds = new Set(action.payload.map((product) => product.id));

      const available = state.items.filter((item) => productIds.has(item.productId));

      if (available.length !== state.items.length) {
        state.items = available;
      }
    });
  },
});

export const { addItem, removeItem, setQuantity } = cartSlice.actions;

export default cartSlice.reducer;
