"use client";
import { useState } from "react";

export function useRecommendations() {
  const [loading] = useState(false);
  const [error] = useState<string | null>(null);
  return { loading, error };
}
