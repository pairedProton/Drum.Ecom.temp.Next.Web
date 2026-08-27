import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

export const fetchAccount = createAsyncThunk('auth/fetchAccount', async () => {
  const response = await api.get('/auth/account');
  const user = response.data?.data?.user || response.data?.data || response.data?.user || response.data;
  return { user };
});

export const updateAccountAPI = createAsyncThunk('auth/updateAccountAPI', async (userData) => {
  const response = await api.put('/auth/account', userData);
  return response.data?.data?.user || response.data?.data || response.data?.user || response.data;
});

const initialState = {
  isAuthenticated: false,
  user: null,
  isAuthModalOpen: false,
  token: null,
  loading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    openAuthModal: (state) => {
      state.isAuthModalOpen = true;
    },
    closeAuthModal: (state) => {
      state.isAuthModalOpen = false;
    },
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      state.isAuthenticated = true;
      state.user = user;
      state.token = token;
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', token);
      }
    },
    hydrateToken: (state, action) => {
      state.token = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccount.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAccount.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        // Token is already stored from login/register — don't overwrite
      })
      .addCase(fetchAccount.rejected, (state) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token');
        }
      })
      .addCase(updateAccountAPI.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  }
});

export const { openAuthModal, closeAuthModal, setCredentials, hydrateToken, logout } = authSlice.actions;

export default authSlice.reducer;
