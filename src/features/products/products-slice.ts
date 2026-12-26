import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { RootState } from '@/app/store';
import { fetchAllProducts } from '@/services/products';
import type { Product } from '@/types/product';

export type RequestState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success' }
  | { status: 'error'; error: string };

interface ProductsState {
  items: Product[];
  request: RequestState;
}

const initialState: ProductsState = {
  items: [],
  request: {
    status: 'idle',
  },
};

export const fetchProducts = createAsyncThunk<Product[], void, { state: RootState }>(
  'products/fetchProducts',
  fetchAllProducts,
  {
    condition: (_, { getState }) => getState().products.request.status !== 'loading',
  },
);

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.request = {
          status: 'loading',
        };
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.request = {
          status: 'success',
        };
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.request = {
          status: 'error',
          error: action.error.message ?? 'Failed to load products',
        };
      });
  },
});

export default productsSlice.reducer;
