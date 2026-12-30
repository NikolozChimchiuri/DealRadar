"use client";
import { useState } from "react";

export function useImportExport() {
  const [loading] = useState(false);
  const [error] = useState<string | null>(null);
  return { loading, error };
}
