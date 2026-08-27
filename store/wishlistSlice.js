import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

export const fetchWishlist = createAsyncThunk('wishlist/fetchWishlist', async () => {
  const response = await api.get('/wishlist');
  // API returns: { data: { items: [...], pagination: {...} } }
  return response.data?.data;
});

export const toggleWishlistAPI = createAsyncThunk('wishlist/toggleWishlistAPI', async (productId, { dispatch }) => {
  const response = await api.post('/wishlist', { product_id: productId });
  // After toggling, re-fetch the full wishlist
  dispatch(fetchWishlist());
  return response.data?.data;
});

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {
    clearWishlist: (state) => {
      state.items = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload?.items || [];
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const { clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
