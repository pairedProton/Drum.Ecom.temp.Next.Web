import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

// Async Thunks
export const fetchCategories = createAsyncThunk(
  'public/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/categories');
      return response.data?.data || response.data?.categories || response.data || [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch categories');
    }
  }
);

export const fetchProducts = createAsyncThunk(
  'public/fetchProducts',
  async ({ page = 1, perPage = 20 } = {}, { rejectWithValue }) => {
    try {
      const response = await api.get(`/products?page=${page}&perPage=${perPage}`);
      return response.data?.data || response.data?.products || response.data || [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch products');
    }
  }
);

export const fetchCombos = createAsyncThunk(
  'public/fetchCombos',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/combos');
      return response.data?.data || response.data?.combos || response.data || [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch combos');
    }
  }
);

const initialState = {
  categories: [],
  products: [],
  combos: [],
  status: {
    categories: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    products: 'idle',
    combos: 'idle',
  },
  errors: {
    categories: null,
    products: null,
    combos: null,
  },
};

const publicSlice = createSlice({
  name: 'public',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Categories
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status.categories = 'loading';
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status.categories = 'succeeded';
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status.categories = 'failed';
        state.errors.categories = action.payload;
      });

    // Products
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status.products = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status.products = 'succeeded';
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status.products = 'failed';
        state.errors.products = action.payload;
      });

    // Combos
    builder
      .addCase(fetchCombos.pending, (state) => {
        state.status.combos = 'loading';
      })
      .addCase(fetchCombos.fulfilled, (state, action) => {
        state.status.combos = 'succeeded';
        state.combos = action.payload;
      })
      .addCase(fetchCombos.rejected, (state, action) => {
        state.status.combos = 'failed';
        state.errors.combos = action.payload;
      });
  },
});

export default publicSlice.reducer;
