export type Locale = "en" | "ka";

export interface User {
  id: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: "USER" | "ADMIN";
  createdAt?: string;
}

export interface Product {
  id: number;
  name: string;
  url: string;
  storeName: string;
  currentPrice: number;
  originalPrice: number;
  isFakeDiscount: boolean;
  imageUrl?: string;
  category?: string;
  description?: string;
  lastCheckedAt?: string;
  createdAt?: string;
}

export interface PriceHistory {
  id: number;
  price: number;
  recordedAt: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  emailOrUsername: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
