import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import publicReducer from './publicSlice';
import cartReducer from './cartSlice';
import wishlistReducer from './wishlistSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    public: publicReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
});
