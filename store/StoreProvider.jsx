"use client";

import { Provider, useDispatch } from "react-redux";
import { useEffect } from "react";
import { store } from "./store";
import { fetchAccount, hydrateToken } from "./authSlice";
import { fetchCart } from "./cartSlice";
import { fetchWishlist } from "./wishlistSlice";

function StoreInitializer({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    // If a token exists in localStorage, hydrate it into Redux state first
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      dispatch(hydrateToken(token));
    }
    
    // Try to fetch account — this works with both token-based and cookie-based auth
    // The api instance sends both the Bearer token (from interceptor) and cookies (withCredentials)
    dispatch(fetchAccount()).then((action) => {
      if (action.payload) {
        dispatch(fetchCart());
        dispatch(fetchWishlist());
      }
    });
  }, [dispatch]);

  return children;
}

export default function StoreProvider({ children }) {
  return (
    <Provider store={store}>
      <StoreInitializer>{children}</StoreInitializer>
    </Provider>
  );
}
