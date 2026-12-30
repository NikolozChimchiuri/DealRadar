"use client";
import { useState } from "react";

export function useActivityHistory() {
  const [loading] = useState(false);
  const [error] = useState<string | null>(null);
  return { loading, error };
}
