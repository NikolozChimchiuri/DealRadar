"use client";
import { useState } from "react";

export function usePagination(initialPage = 1, pageSize = 12) {
  const [page, setPage] = useState(initialPage);
  return {
    page,
    pageSize,
    next: () => setPage((p) => p + 1),
    prev: () => setPage((p) => Math.max(1, p - 1)),
    setPage,
  };
}
