import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

// Async thunks for API calls
export const fetchCart = createAsyncThunk('cart/fetchCart', async () => {
  const response = await api.get('/cart');
  // API returns: { data: { items: [...], totals: {...} } }
  return response.data?.data;
});

export const addToCartAPI = createAsyncThunk('cart/addToCartAPI', async (payload, { dispatch }) => {
  const response = await api.post('/cart/items', payload);
  // After adding, re-fetch the full cart to get updated items and totals
  dispatch(fetchCart());
  return response.data?.data;
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    totals: null,
    loading: false,
    error: null
  },
  reducers: {
    clearCart: (state) => {
      state.items = [];
      state.totals = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload?.items || [];
        state.totals = action.payload?.totals || null;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;

