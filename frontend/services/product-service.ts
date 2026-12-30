import { apiRequest } from "./api-client";
import type { PriceHistory, Product } from "@/types";

export const productService = {
  getAll(): Promise<Product[]> {
    return apiRequest<Product[]>("/products");
  },
  getById(id: number): Promise<Product> {
    return apiRequest<Product>(`/products/${id}`);
  },
  create(product: Partial<Product>): Promise<Product> {
    return apiRequest<Product>("/products", {
      method: "POST",
      body: JSON.stringify(product),
    });
  },
  updatePrice(id: number, newPrice: number, originalPrice?: number): Promise<Product> {
    const params = new URLSearchParams({ newPrice: String(newPrice) });
    if (originalPrice !== undefined) params.set("originalPrice", String(originalPrice));
    return apiRequest<Product>(`/products/${id}/price?${params.toString()}`, {
      method: "POST",
    });
  },
  getHistory(id: number): Promise<PriceHistory[]> {
    return apiRequest<PriceHistory[]>(`/products/${id}/history`);
  },
  scrape(id: number): Promise<Product> {
    return apiRequest<Product>(`/products/${id}/scrape`, { method: "POST" });
  },
};
