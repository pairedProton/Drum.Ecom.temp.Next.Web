"use client";
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories, fetchProducts, fetchCombos } from "../store/publicSlice";

export default function DataLoader() {
  const dispatch = useDispatch();
  const { status } = useSelector((state) => state.public);
  const fetchedRef = useRef(false);

  useEffect(() => {
    // Ensure we only fetch once on mount
    if (!fetchedRef.current) {
      if (status.categories === 'idle') dispatch(fetchCategories());
      if (status.products === 'idle') dispatch(fetchProducts({ page: 1, perPage: 20 }));
      if (status.combos === 'idle') dispatch(fetchCombos());
      fetchedRef.current = true;
    }
  }, [dispatch, status]);

  return null; // This component does not render anything
}
