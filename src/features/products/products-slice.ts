import { createSlice } from '@reduxjs/toolkit';

import { products } from '@/mocks/products';
import type { Product } from '@/types/product';

interface ProductsState {
  items: Product[];
}

const initialState: ProductsState = {
  items: products,
};

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
});

export default productsSlice.reducer;
