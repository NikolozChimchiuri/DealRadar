"use client";

import { useState, useCallback } from "react";

export function useProductSpecifications<T = Record<string, unknown>>(initialState: T | null = null) {
  const [data, setData] = useState<T | null>(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setData(initialState);
    setError(null);
    setLoading(false);
  }, [initialState]);

  return { data, setData, loading, setLoading, error, setError, reset };
}
